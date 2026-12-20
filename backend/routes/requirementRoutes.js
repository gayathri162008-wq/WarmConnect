const express = require("express");
const router = express.Router();

const {
    createRequirement,
    getAllRequirements,
    getMyRequirements
} = require("../controllers/requirementController");

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

router.post("/", protect, allowRoles("ngo"), createRequirement);

router.get("/", protect, getAllRequirements);

router.get("/my", protect, allowRoles("ngo"), getMyRequirements);

module.exports = router;