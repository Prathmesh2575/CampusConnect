const express = require("express");
const { rateLimit } = require("express-rate-limit");

const {
    generateInterviewPrep
} = require("../controllers/aiController");

const {
    protect,
    studentOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "AI request limit reached. Try again after 15 minutes."
    }
});

router.post(
    "/interview-prep/:jobId",
    aiLimiter,
    protect,
    studentOnly,
    generateInterviewPrep
);

module.exports = router;