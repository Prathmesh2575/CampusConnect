
const express = require("express");

const {
    getDashboardStats,
    getAllStudents
} = require("../controllers/adminController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

// Admin dashboard statistics
router.get(
    "/stats",
    protect,
    adminOnly,
    getDashboardStats
);

// Get all registered students
router.get(
    "/students",
    protect,
    adminOnly,
    getAllStudents
);

module.exports = router;
