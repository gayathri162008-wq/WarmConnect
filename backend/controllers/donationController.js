const Donation = require("../models/Donation");
const s3 = require("../config/s3");
const dynamoDB = require("../config/dynamodb");
const lambda = require("../config/lambda");

const {
    PutObjectCommand,
    DeleteObjectCommand
} = require("@aws-sdk/client-s3");

const { PutCommand } = require("@aws-sdk/lib-dynamodb");
const { InvokeCommand } = require("@aws-sdk/client-lambda");

const { randomUUID } = require("crypto");

const bucketName = process.env.AWS_S3_BUCKET;
const tableName = "WarmConnectDonations";
const lambdaFunctionName = "WarmConnectLambda";


// Create donation
const createDonation = async (req, res) => {
    let uploadedImageKey = null;

    try {
        const { item, quantity, description, location } = req.body;

        if (!item || !quantity || !location) {
            return res.status(400).json({
                success: false,
                message: "Item, quantity and location are required"
            });
        }

        let imageKey = null;

        // Upload image to AWS S3
        if (req.file) {
            if (!bucketName) {
                return res.status(500).json({
                    success: false,
                    message: "S3 bucket configuration is missing"
                });
            }

            imageKey = `donations/${randomUUID()}-${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

            await s3.send(
                new PutObjectCommand({
                    Bucket: bucketName,
                    Key: imageKey,
                    Body: req.file.buffer,
                    ContentType: req.file.mimetype
                })
            );

            uploadedImageKey = imageKey;
        }

        // Save donation in MongoDB
        const donation = await Donation.create({
            donor: req.user.userId,
            item,
            quantity,
            quantityRemaining: quantity,
            description,
            location,
            imageKey
        });

        // Save donation in DynamoDB
        let dynamoDBSynced = false;

        try {
            await dynamoDB.send(
                new PutCommand({
                    TableName: tableName,
                    Item: {
                        donationId: donation._id.toString(),
                        item: donation.item,
                        quantity: Number(donation.quantity),
                        location: donation.location,
                        status: donation.status,
                        donorId: req.user.userId.toString(),
                        imageKey: donation.imageKey || null,
                        createdAt: donation.createdAt.toISOString()
                    }
                })
            );

            dynamoDBSynced = true;
            console.log("Donation saved in DynamoDB successfully!");

        } catch (dynamoError) {
            console.error("DynamoDB save failed:", dynamoError.message);
        }

        // Trigger AWS Lambda asynchronously
        let lambdaTriggered = false;

        try {
            await lambda.send(
                new InvokeCommand({
                    FunctionName: lambdaFunctionName,
                    InvocationType: "Event",
                    Payload: Buffer.from(
                        JSON.stringify({
                            donation: {
                                donationId: donation._id.toString(),
                                item: donation.item,
                                quantity: Number(donation.quantity),
                                location: donation.location,
                                status: donation.status
                            }
                        })
                    )
                })
            );

            lambdaTriggered = true;
            console.log("WarmConnect Lambda triggered successfully!");

        } catch (lambdaError) {
            console.error("Lambda invocation failed:", lambdaError.message);
        }

        res.status(201).json({
            success: true,
            message: "Donation created successfully",
            dynamoDBSynced,
            lambdaTriggered,
            data: donation
        });

    } catch (error) {

        // Clean up uploaded image if donation creation fails
        if (uploadedImageKey) {
            try {
                await s3.send(
                    new DeleteObjectCommand({
                        Bucket: bucketName,
                        Key: uploadedImageKey
                    })
                );
            } catch (deleteError) {
                console.error("S3 cleanup failed:", deleteError.message);
            }
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get available donations
const getAllDonations = async (req, res) => {
    try {
        const donations = await Donation.find({
            status: "available"
        })
            .populate("donor", "name location")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: donations.length,
            data: donations
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Donor views their donation history
const getMyDonations = async (req, res) => {
    try {
        const donations = await Donation.find({
            donor: req.user.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: donations.length,
            data: donations
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createDonation,
    getAllDonations,
    getMyDonations
};