const mongoose = require("mongoose");

const requirementSchema = new mongoose.Schema(
    {
        ngo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        item: {
            type: String,
            required: true,
            trim: true
        },

        quantityNeeded: {
            type: Number,
            required: true,
            min: 1
        },

        quantityFulfilled: {
            type: Number,
            default: 0,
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

        urgency: {
            type: String,
            enum: ["low", "medium", "high", "critical"],
            default: "medium"
        },

        status: {
            type: String,
            enum: ["open", "partially_fulfilled", "fulfilled"],
            default: "open"
        }
    },
    {
        timestamps: true
    }
);

const Requirement = mongoose.model("Requirement", requirementSchema);

module.exports = Requirement;