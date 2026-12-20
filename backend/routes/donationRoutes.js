const express = require("express");
const router = express.Router();

const {
    createDonation,
    getAllDonations,
    getMyDonations
} = require("../controllers/donationController");

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post(
    "/",
    protect,
    allowRoles("donor"),
    upload.single("image"),
    createDonation
);

router.get("/", protect, getAllDonations);

router.get("/my", protect, allowRoles("donor"), getMyDonations);

module.exports = router;