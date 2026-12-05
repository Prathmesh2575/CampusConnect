
const express = require("express");

const {
    getProfile,
    updateProfile
} = require("../controllers/studentController");

const {
    protect,
    studentOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get student profile
router.get(
    "/profile",
    protect,
    studentOnly,
    getProfile
);

// Create or update student profile
router.put(
    "/profile",
    protect,
    studentOnly,
    updateProfile
);

module.exports = router;
