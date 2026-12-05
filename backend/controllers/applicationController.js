
const mongoose = require("mongoose");
const Application = require("../models/Application");
const Job = require("../models/Job");
const Student = require("../models/Student");

// ========================================
// 1. STUDENT APPLIES FOR A JOB
// ========================================

const applyForJob = async (req, res) => {
    try {
        const { jobId } = req.body || {};
        const studentId = req.user._id;

        // Validate job ID
        if (!jobId || !mongoose.isValidObjectId(jobId)) {
            return res.status(400).json({
                message: "Valid job ID is required"
            });
        }

        // Check student profile
        const student = await Student.findOne({
            userId: studentId
        });

        if (!student) {
            return res.status(400).json({
                message: "Complete your student profile first"
            });
        }

        // Check placement drive
        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Placement drive not found"
            });
        }

        // Check drive status
        if (job.status !== "Open") {
            return res.status(400).json({
                message: "This placement drive is closed"
            });
        }

        // Check deadline
        if (new Date(job.deadline) < new Date()) {
            return res.status(400).json({
                message: "Application deadline has passed"
            });
        }

        // Check duplicate application
        const existingApplication = await Application.findOne({
            studentId,
            jobId
        });

        if (existingApplication) {
            return res.status(409).json({
                message: "You have already applied for this drive"
            });
        }

        // Check eligibility
        const reasons = [];

        if (student.cgpa < job.minCGPA) {
            reasons.push("Minimum CGPA requirement not met");
        }

        if (
            student.tenthPercentage <
            job.minTenthPercentage
        ) {
            reasons.push("10th percentage requirement not met");
        }

        if (
            student.twelfthPercentage <
            job.minTwelfthPercentage
        ) {
            reasons.push("12th percentage requirement not met");
        }

        if (student.backlogs > job.maxBacklogs) {
            reasons.push("Maximum backlogs limit exceeded");
        }

        if (!job.allowedBranches.includes(student.branch)) {
            reasons.push("Your branch is not eligible");
        }

        if (student.graduationYear !== job.graduationYear) {
            reasons.push("Graduation year does not match");
        }

        // Check required skills
        const studentSkills = student.skills.map(
            skill => skill.trim().toLowerCase()
        );

        const missingSkills = job.requiredSkills.filter(
            skill =>
                !studentSkills.includes(
                    skill.trim().toLowerCase()
                )
        );

        if (missingSkills.length > 0) {
            reasons.push(
                `Missing skills: ${missingSkills.join(", ")}`
            );
        }

        if (reasons.length > 0) {
            return res.status(403).json({
                message: "You are not eligible for this drive",
                reasons
            });
        }

        // Create application
        const application = await Application.create({
            studentId,
            jobId,
            status: "Applied"
        });

        return res.status(201).json({
            message: "Application submitted successfully",
            application
        });

    } catch (error) {

        console.error("Apply for job error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "You have already applied for this drive"
            });
        }

        return res.status(500).json({
            message: "Unable to submit application"
        });
    }
};

// ========================================
// 2. STUDENT VIEWS OWN APPLICATIONS
// ========================================

const getMyApplications = async (req, res) => {
    try {

        const applications = await Application.find({
            studentId: req.user._id
        })
            .populate("jobId")
            .sort({ createdAt: -1 });

        return res.status(200).json(applications);

    } catch (error) {

        console.error("Get my applications error:", error);

        return res.status(500).json({
            message: "Unable to fetch your applications"
        });
    }
};

// ========================================
// 3. ADMIN VIEWS ALL APPLICATIONS
// ========================================

const getAllApplications = async (req, res) => {
    try {

        const applications = await Application.find()
            .populate("studentId", "name email")
            .populate("jobId")
            .sort({ createdAt: -1 });

        return res.status(200).json(applications);

    } catch (error) {

        console.error("Get all applications error:", error);

        return res.status(500).json({
            message: "Unable to fetch applications"
        });
    }
};

// ========================================
// 4. ADMIN UPDATES APPLICATION STATUS
// ========================================

const updateApplicationStatus = async (req, res) => {
    try {

        const { id } = req.params;
        const { status } = req.body || {};

        // Validate application ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        // Allowed status values
        const allowedStatuses = [
            "Applied",
            "Shortlisted",
            "Rejected",
            "Selected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        const application = await Application.findByIdAndUpdate(
            id,
            { status },
            {
                new: true,
                runValidators: true
            }
        )
            .populate("studentId", "name email")
            .populate("jobId");

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        return res.status(200).json({
            message: "Application status updated successfully",
            application
        });

    } catch (error) {

        console.error("Update application status error:", error);

        return res.status(500).json({
            message: "Unable to update application status"
        });
    }
};

// Export all controller functions
module.exports = {
    applyForJob,
    getMyApplications,
    getAllApplications,
    updateApplicationStatus
};
