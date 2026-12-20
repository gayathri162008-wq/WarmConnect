const express = require("express");
const router = express.Router();

const {
    getMatchingDonations,
    acceptDonation
} = require("../controllers/matchController");

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

router.get("/:id", protect, allowRoles("ngo"), getMatchingDonations);

router.post("/:id/accept", protect, allowRoles("ngo"), acceptDonation);

module.exports = router;