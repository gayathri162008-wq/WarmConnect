const Donation = require("../models/Donation");
const s3 = require("../config/s3");

const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const getDonationImageUrl = async (req, res) => {
    try {
        const donation = await Donation.findById(req.params.id);

        if (!donation || !donation.imageKey) {
            return res.status(404).json({
                success: false,
                message: "Donation image not found"
            });
        }

        const command = new GetObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET,
            Key: donation.imageKey
        });

        const imageUrl = await getSignedUrl(s3, command, {
            expiresIn: 300
        });

        res.status(200).json({
            success: true,
            imageUrl
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getDonationImageUrl };