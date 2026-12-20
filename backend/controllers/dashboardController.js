const Donation = require("../models/Donation");
const Requirement = require("../models/Requirement");
const Fulfillment = require("../models/Fulfillment");

const getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.userId;
        const role = req.user.role;

        let data = {};

        // DONOR DASHBOARD
        if (role === "donor") {
            const donations = await Donation.find({ donor: userId });

            data = {
                totalDonations: donations.length,

                totalBlanketsDonated: donations.reduce(
                    (sum, d) => sum + d.quantity, 0
                ),

                availableBlankets: donations.reduce(
                    (sum, d) => sum + (d.quantityRemaining ?? d.quantity), 0
                ),

                allocatedBlankets: donations.reduce(
                    (sum, d) => sum + (d.quantity - (d.quantityRemaining ?? d.quantity)), 0
                )
            };
        }

        // NGO DASHBOARD
        else if (role === "ngo") {
            const requirements = await Requirement.find({ ngo: userId });

            const fulfillments = await Fulfillment.find({ ngo: userId });

            data = {
                totalRequirements: requirements.length,

                totalBlanketsNeeded: requirements.reduce(
                    (sum, r) => sum + r.quantityNeeded, 0
                ),

                totalBlanketsFulfilled: requirements.reduce(
                    (sum, r) => sum + r.quantityFulfilled, 0
                ),

                pendingDeliveries: fulfillments.filter(
                    f => ["pending", "assigned", "collected"].includes(f.status)
                ).length,

                completedDeliveries: fulfillments.filter(
                    f => f.status === "confirmed"
                ).length
            };
        }

        // VOLUNTEER DASHBOARD
        else if (role === "volunteer") {
            const tasks = await Fulfillment.find({
                volunteer: userId
            });

            data = {
                totalAssignedTasks: tasks.length,

                pendingTasks: tasks.filter(
                    f => ["assigned", "collected"].includes(f.status)
                ).length,

                deliveredTasks: tasks.filter(
                    f => f.status === "delivered"
                ).length,

                completedTasks: tasks.filter(
                    f => f.status === "confirmed"
                ).length
            };
        }

        res.status(200).json({
            success: true,
            role,
            data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getDashboardStats };