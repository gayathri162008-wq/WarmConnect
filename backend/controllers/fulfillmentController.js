const Fulfillment = require("../models/Fulfillment");
const User = require("../models/User");

// NGO assigns a volunteer
const assignVolunteer = async (req, res) => {
    try {
        const { volunteerId } = req.body;

        const fulfillment = await Fulfillment.findOne({
            _id: req.params.id,
            ngo: req.user.userId
        });

        if (!fulfillment) {
            return res.status(404).json({
                success: false,
                message: "Fulfillment record not found"
            });
        }

        if (fulfillment.status !== "pending") {
            return res.status(400).json({
                success: false,
                message: "Volunteer can only be assigned to pending fulfillments"
            });
        }

        const volunteer = await User.findOne({
            _id: volunteerId,
            role: "volunteer"
        });

        if (!volunteer) {
            return res.status(404).json({
                success: false,
                message: "Registered volunteer not found"
            });
        }

        fulfillment.volunteer = volunteer._id;
        fulfillment.status = "assigned";

        await fulfillment.save();

        res.status(200).json({
            success: true,
            message: "Volunteer assigned successfully",
            data: fulfillment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// NGO views its fulfillments
const getNGOFulfillments = async (req, res) => {
    try {
        const fulfillments = await Fulfillment.find({
            ngo: req.user.userId
        })
            .populate("donor", "name phone location")
            .populate("volunteer", "name phone location")
            .populate("donation", "item quantity")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: fulfillments.length,
            data: fulfillments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Donor views their fulfillment records
const getDonorFulfillments = async (req, res) => {
    try {
        const fulfillments = await Fulfillment.find({
            donor: req.user.userId
        })
            .populate("ngo", "name location")
            .populate("donation", "item quantity")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: fulfillments.length,
            data: fulfillments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Volunteer views assigned tasks
const getVolunteerTasks = async (req, res) => {
    try {
        const tasks = await Fulfillment.find({
            volunteer: req.user.userId
        })
            .populate("donor", "name phone location")
            .populate("ngo", "name phone location")
            .populate("donation", "item quantity")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Volunteer accepts, collects and delivers tasks
const updateVolunteerStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["accepted", "collected", "delivered"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        const fulfillment = await Fulfillment.findOne({
            _id: req.params.id,
            volunteer: req.user.userId
        });

        if (!fulfillment) {
            return res.status(404).json({
                success: false,
                message: "Assigned task not found"
            });
        }

        // Accept task
        if (status === "accepted") {
            if (fulfillment.status !== "assigned") {
                return res.status(400).json({
                    success: false,
                    message: "Only assigned tasks can be accepted"
                });
            }
        }

        // Mark as collected
        if (status === "collected") {
            if (fulfillment.status !== "accepted") {
                return res.status(400).json({
                    success: false,
                    message: "Accept the task before collecting"
                });
            }

            fulfillment.collectedAt = new Date();
        }

        // Mark as delivered
        if (status === "delivered") {
            if (fulfillment.status !== "collected") {
                return res.status(400).json({
                    success: false,
                    message: "Donation must be collected before delivery"
                });
            }

            fulfillment.deliveredAt = new Date();
        }

        fulfillment.status = status;

        await fulfillment.save();

        res.status(200).json({
            success: true,
            message: `Task marked as ${status} successfully`,
            data: fulfillment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// NGO confirms delivery
const confirmDelivery = async (req, res) => {
    try {
        const fulfillment = await Fulfillment.findOne({
            _id: req.params.id,
            ngo: req.user.userId
        });

        if (!fulfillment) {
            return res.status(404).json({
                success: false,
                message: "Fulfillment record not found"
            });
        }

        if (fulfillment.status !== "delivered") {
            return res.status(400).json({
                success: false,
                message: "Only delivered donations can be confirmed"
            });
        }

        fulfillment.status = "confirmed";
        fulfillment.confirmedAt = new Date();

        await fulfillment.save();

        res.status(200).json({
            success: true,
            message: "Delivery confirmed successfully",
            data: fulfillment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    assignVolunteer,
    getNGOFulfillments,
    getDonorFulfillments,
    getVolunteerTasks,
    updateVolunteerStatus,
    confirmDelivery
};