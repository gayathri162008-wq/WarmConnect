const Donation = require("../models/Donation");
const Requirement = require("../models/Requirement");
const Fulfillment = require("../models/Fulfillment");

// Get matching donations for an NGO requirement
const getMatchingDonations = async (req, res) => {
    try {
        const requirementId = req.params.id;

        const requirement = await Requirement.findOne({
            _id: requirementId,
            ngo: req.user.userId
        });

        if (!requirement) {
            return res.status(404).json({
                success: false,
                message: "Requirement not found"
            });
        }

        const donations = await Donation.find({
            status: "available",
            item: { $regex: `^${requirement.item}$`, $options: "i" },
            location: { $regex: `^${requirement.location}$`, $options: "i" }
        })
        .populate("donor", "name location")
        .sort({ createdAt: -1 });

        const remainingRequirement =
            requirement.quantityNeeded - requirement.quantityFulfilled;

        const matches = donations
            .map((donation) => ({
                donationId: donation._id,
                donor: donation.donor,
                item: donation.item,
                availableQuantity:
                    donation.quantityRemaining ?? donation.quantity,
                requiredQuantity: remainingRequirement,
                location: donation.location,
                matchReason: "Item and location match the NGO requirement"
            }))
            .filter((donation) => donation.availableQuantity > 0);

        res.status(200).json({
            success: true,
            message: "Matching donations retrieved successfully",
            requirement: {
                item: requirement.item,
                quantityNeeded: requirement.quantityNeeded,
                quantityFulfilled: requirement.quantityFulfilled,
                remainingQuantity: remainingRequirement
            },
            matchCount: matches.length,
            matches
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Accept a donation and create a fulfillment record
const acceptDonation = async (req, res) => {
    try {
        const { donationId, quantity } = req.body;
        const requirementId = req.params.id;

        if (
            !donationId ||
            !Number.isInteger(Number(quantity)) ||
            Number(quantity) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid donation ID and positive quantity are required"
            });
        }

        const acceptedQuantity = Number(quantity);

        const requirement = await Requirement.findOne({
            _id: requirementId,
            ngo: req.user.userId
        });

        if (!requirement) {
            return res.status(404).json({
                success: false,
                message: "Requirement not found"
            });
        }

        const remainingRequirement =
            requirement.quantityNeeded - requirement.quantityFulfilled;

        if (remainingRequirement <= 0) {
            return res.status(400).json({
                success: false,
                message: "This requirement is already fulfilled"
            });
        }

        const donation = await Donation.findById(donationId);

        if (!donation || donation.status !== "available") {
            return res.status(404).json({
                success: false,
                message: "Donation not found or no longer available"
            });
        }

        if (
            donation.item.toLowerCase() !== requirement.item.toLowerCase() ||
            donation.location.toLowerCase() !== requirement.location.toLowerCase()
        ) {
            return res.status(400).json({
                success: false,
                message: "Donation does not match this requirement"
            });
        }

        const availableDonation =
            donation.quantityRemaining ?? donation.quantity;

        if (acceptedQuantity > availableDonation) {
            return res.status(400).json({
                success: false,
                message: `Only ${availableDonation} items are available`
            });
        }

        if (acceptedQuantity > remainingRequirement) {
            return res.status(400).json({
                success: false,
                message: `Only ${remainingRequirement} items are needed`
            });
        }

        // Update donation
        donation.quantityRemaining = availableDonation - acceptedQuantity;

        if (donation.quantityRemaining === 0) {
            donation.status = "matched";
        }

        // Update requirement
        requirement.quantityFulfilled += acceptedQuantity;

        if (requirement.quantityFulfilled >= requirement.quantityNeeded) {
            requirement.status = "fulfilled";
        } else {
            requirement.status = "partially_fulfilled";
        }

        // Create fulfillment record
        const fulfillment = await Fulfillment.create({
            donation: donation._id,
            requirement: requirement._id,
            donor: donation.donor,
            ngo: requirement.ngo,
            quantity: acceptedQuantity,
            status: "pending"
        });

        await donation.save();
        await requirement.save();

        res.status(200).json({
            success: true,
            message: "Donation accepted and fulfillment record created successfully",
            data: {
                fulfillmentId: fulfillment._id,
                acceptedQuantity,
                donationRemaining: donation.quantityRemaining,
                requirementFulfilled: requirement.quantityFulfilled,
                requirementRemaining:
                    requirement.quantityNeeded - requirement.quantityFulfilled,
                requirementStatus: requirement.status,
                fulfillmentStatus: fulfillment.status
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getMatchingDonations,
    acceptDonation
};