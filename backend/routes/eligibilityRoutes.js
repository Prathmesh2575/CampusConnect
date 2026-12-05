
const express = require("express");

const {
    getJobsWithEligibility,
    checkJobEligibility
} = require("../controllers/eligibilityController");

const {
    protect,
    studentOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get all jobs with eligibility results
router.get(
    "/jobs",
    protect,
    studentOnly,
    getJobsWithEligibility
);

// Check eligibility for a specific job
router.get(
    "/jobs/:id",
    protect,
    studentOnly,
    checkJobEligibility
);

module.exports = router;
