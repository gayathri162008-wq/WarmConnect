const Requirement = require("../models/Requirement");

// Create NGO requirement
const createRequirement = async (req, res) => {
    try {
        const {
            item,
            quantityNeeded,
            description,
            location,
            urgency
        } = req.body;

        if (!item || !quantityNeeded || !location) {
            return res.status(400).json({
                success: false,
                message: "Item, quantity and location are required"
            });
        }

        if (!Number.isInteger(Number(quantityNeeded)) || Number(quantityNeeded) < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive integer"
            });
        }

        const requirement = await Requirement.create({
            ngo: req.user.userId,
            item,
            quantityNeeded,
            description,
            location,
            urgency: urgency || "medium"
        });

        res.status(201).json({
            success: true,
            message: "NGO requirement created successfully",
            data: requirement
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get open requirements
const getAllRequirements = async (req, res) => {
    try {
        const requirements = await Requirement.find({
            status: { $in: ["open", "partially_fulfilled"] }
        })
            .populate("ngo", "name location")
            .sort({ createdAt: -1 });

        const urgencyOrder = {
            critical: 1,
            high: 2,
            medium: 3,
            low: 4
        };

        requirements.sort(
            (a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency]
        );

        res.status(200).json({
            success: true,
            count: requirements.length,
            data: requirements
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// NGO views its requirement history
const getMyRequirements = async (req, res) => {
    try {
        const requirements = await Requirement.find({
            ngo: req.user.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: requirements.length,
            data: requirements
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createRequirement,
    getAllRequirements,
    getMyRequirements
};