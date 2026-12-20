const mongoose = require("mongoose");

const fulfillmentSchema = new mongoose.Schema(
    {
        donation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Donation",
            required: true
        },

        requirement: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Requirement",
            required: true
        },

        donor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        ngo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        volunteer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        quantity: {
            type: Number,
            required: true,
            min: 1
        },

        status: {
            type: String,
            enum: [
                "pending",
                "assigned",
                "accepted",
                "collected",
                "delivered",
                "confirmed"
            ],
            default: "pending"
        },

        collectedAt: {
            type: Date,
            default: null
        },

        deliveredAt: {
            type: Date,
            default: null
        },

        confirmedAt: {
            type: Date,
            default: null
        }
    },
    { timestamps: true }
);

const Fulfillment = mongoose.model("Fulfillment", fulfillmentSchema);

module.exports = Fulfillment;