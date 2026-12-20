const express = require("express");
const router = express.Router();

const {
    assignVolunteer,
    getNGOFulfillments,
    getDonorFulfillments,
    getVolunteerTasks,
    updateVolunteerStatus,
    confirmDelivery
} = require("../controllers/fulfillmentController");

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

// NGO views fulfillment records
router.get(
    "/ngo",
    protect,
    allowRoles("ngo"),
    getNGOFulfillments
);

// Donor views fulfillment records
router.get(
    "/donor",
    protect,
    allowRoles("donor"),
    getDonorFulfillments
);

// NGO assigns a volunteer
router.put(
    "/:id/assign",
    protect,
    allowRoles("ngo"),
    assignVolunteer
);

// Volunteer views assigned tasks
router.get(
    "/volunteer",
    protect,
    allowRoles("volunteer"),
    getVolunteerTasks
);

// Volunteer updates collection and delivery status
router.put(
    "/:id/status",
    protect,
    allowRoles("volunteer"),
    updateVolunteerStatus
);

// NGO confirms delivery
router.put(
    "/:id/confirm",
    protect,
    allowRoles("ngo"),
    confirmDelivery
);

module.exports = router;