const Donation = require("../models/Donation");

// Create donation
const createDonation = async (req, res) => {
    try {
        const { item, quantity, description, location } = req.body;

        if (!item || !quantity || !location) {
            return res.status(400).json({
                success: false,
                message: "Item, quantity and location are required"
            });
        }

        const donation = await Donation.create({
            donor: req.user.userId,
            item,
            quantity,
            quantityRemaining: quantity,
            description,
            location
        });

        res.status(201).json({
            success: true,
            message: "Donation created successfully",
            data: donation
        });

    } catch (error) {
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