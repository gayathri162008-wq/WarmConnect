const express = require("express");
const router = express.Router();

const { getDonationImageUrl } = require("../controllers/imageController");
const { protect } = require("../middleware/authMiddleware");

router.get("/:id", protect, getDonationImageUrl);

module.exports = router;