
const express = require("express");

const {
    applyForJob,
    getMyApplications,
    getAllApplications,
    updateApplicationStatus
} = require("../controllers/applicationController");

const {
    protect,
    studentOnly,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

// Student applies for a job
router.post(
    "/apply",
    protect,
    studentOnly,
    applyForJob
);

// Student views own applications
router.get(
    "/my",
    protect,
    studentOnly,
    getMyApplications
);

// Admin views all applications
router.get(
    "/",
    protect,
    adminOnly,
    getAllApplications
);

// Admin updates application status
router.patch(
    "/:id/status",
    protect,
    adminOnly,
    updateApplicationStatus
);

module.exports = router;
