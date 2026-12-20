const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getVolunteers
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

router.post("/register", registerUser);

router.post("/login", loginUser);

// Only NGOs can view registered volunteers
router.get(
    "/volunteers",
    protect,
    allowRoles("ngo"),
    getVolunteers
);

module.exports = router;