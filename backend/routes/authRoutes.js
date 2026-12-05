
const express = require("express");

const {
    register,
    login
} = require("../controllers/authController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected user route
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        user: req.user
    });
});

// Admin-only test route
router.get("/admin", protect, adminOnly, (req, res) => {
    res.status(200).json({
        message: "Welcome Admin"
    });
});

module.exports = router;
