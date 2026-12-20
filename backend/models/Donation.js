const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
    {
        donor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        item: {
            type: String,
            required: true,
            trim: true
        },

        quantity: {
            type: Number,
            required: true,
            min: 1
        },

        quantityRemaining: {
            type: Number,
            default: null,
            min: 0
        },

        description: {
            type: String,
            default: ""
        },

        location: {
            type: String,
            required: true
        },

        imageKey: {
            type: String,
            default: null
        },

        status: {
            type: String,
            enum: ["available", "matched", "collected", "delivered"],
            default: "available"
        }
    },
    { timestamps: true }
);

const Donation = mongoose.model("Donation", donationSchema);

module.exports = Donation;