
const express = require("express");

const {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

// Create placement drive - Admin only
router.post("/", protect, adminOnly, createJob);

// Get all placement drives
router.get("/", protect, getAllJobs);

// Get single placement drive
router.get("/:id", protect, getJobById);

// Update placement drive - Admin only
router.put("/:id", protect, adminOnly, updateJob);

// Delete placement drive - Admin only
router.delete("/:id", protect, adminOnly, deleteJob);

module.exports = router;
