
const mongoose = require("mongoose");
const Job = require("../models/Job");
const Application = require("../models/Application");

// ========================================
// EXTRACT ALLOWED JOB FIELDS
// ========================================

const getJobData = (body) => {

    const {
        companyName,
        jobRole,
        description,
        package: salaryPackage,
        location,
        deadline,
        minCGPA,
        minTenthPercentage,
        minTwelfthPercentage,
        maxBacklogs,
        allowedBranches,
        graduationYear,
        requiredSkills,
        status
    } = body;

    return {
        companyName,
        jobRole,
        description,
        package: salaryPackage,
        location,
        deadline,
        minCGPA,
        minTenthPercentage,
        minTwelfthPercentage,
        maxBacklogs,
        allowedBranches,
        graduationYear,
        requiredSkills,
        status
    };
};

// ========================================
// VALIDATE JOB DETAILS
// ========================================

const validateJob = (data) => {

    const textFields = [
        data.companyName,
        data.jobRole,
        data.description,
        data.location
    ];

    if (textFields.some(
        value => typeof value !== "string" || !value.trim()
    )) {
        return "All job details are required";
    }

    const numbers = [
        data.package,
        data.minCGPA,
        data.minTenthPercentage,
        data.minTwelfthPercentage,
        data.maxBacklogs,
        data.graduationYear
    ];

    if (!numbers.every(Number.isFinite)) {
        return "Enter valid numeric values";
    }

    if (
        !Array.isArray(data.allowedBranches) ||
        data.allowedBranches.length === 0
    ) {
        return "Select at least one eligible branch";
    }

    if (
        !Array.isArray(data.requiredSkills) ||
        !data.requiredSkills.every(
            skill => typeof skill === "string"
        )
    ) {
        return "Invalid skills";
    }

    if (
        !data.deadline ||
        Number.isNaN(new Date(data.deadline).getTime())
    ) {
        return "Enter a valid deadline";
    }

    if (!["Open", "Closed"].includes(data.status)) {
        return "Invalid job status";
    }

    if (
        data.status === "Open" &&
        new Date(data.deadline) <= new Date()
    ) {
        return "Open drives must have a future deadline";
    }

    return null;
};

// ========================================
// COMMON ERROR HANDLER
// ========================================

const handleError = (res, error) => {

    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            message: error.message
        });
    }

    console.error(error.message);

    return res.status(500).json({
        message: "Server error"
    });
};

// ========================================
// 1. CREATE PLACEMENT DRIVE
// ========================================

const createJob = async (req, res) => {
    try {

        const data = getJobData(req.body || {});
        const error = validateJob(data);

        if (error) {
            return res.status(400).json({
                message: error
            });
        }

        const job = await Job.create({
            ...data,
            createdBy: req.user._id
        });

        return res.status(201).json({
            message: "Placement drive created successfully",
            job
        });

    } catch (error) {

        return handleError(res, error);

    }
};

// ========================================
// 2. GET ALL PLACEMENT DRIVES
// ========================================

const getAllJobs = async (req, res) => {
    try {

        const filter = req.user.role === "admin"
            ? {}
            : {
                status: "Open",
                deadline: { $gt: new Date() }
            };

        const jobs = await Job.find(filter)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            jobs
        });

    } catch (error) {

        return handleError(res, error);

    }
};

// ========================================
// 3. GET SINGLE PLACEMENT DRIVE
// ========================================

const getJobById = async (req, res) => {
    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const filter = {
            _id: req.params.id
        };

        if (req.user.role === "student") {

            filter.status = "Open";
            filter.deadline = { $gt: new Date() };

        }

        const job = await Job.findOne(filter);

        if (!job) {
            return res.status(404).json({
                message: "Placement drive not found"
            });
        }

        return res.status(200).json({
            job
        });

    } catch (error) {

        return handleError(res, error);

    }
};

// ========================================
// 4. UPDATE PLACEMENT DRIVE
// ========================================

const updateJob = async (req, res) => {
    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        const data = getJobData(req.body || {});
        const error = validateJob(data);

        if (error) {
            return res.status(400).json({
                message: error
            });
        }

        const job = await Job.findByIdAndUpdate(
            req.params.id,
            { $set: data },
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                message: "Placement drive not found"
            });
        }

        return res.status(200).json({
            message: "Placement drive updated successfully",
            job
        });

    } catch (error) {

        return handleError(res, error);

    }
};

// ========================================
// 5. DELETE PLACEMENT DRIVE
// ========================================

const deleteJob = async (req, res) => {
    try {

        // Validate job ID
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        // Check whether placement drive exists
        const existingJob = await Job.findById(
            req.params.id
        );

        if (!existingJob) {
            return res.status(404).json({
                message: "Placement drive not found"
            });
        }

        // Check whether students have applied
        const hasApplications = await Application.exists({
            jobId: req.params.id
        });

        // Prevent deletion if applications exist
        if (hasApplications) {

            return res.status(409).json({
                message:
                    "Cannot delete a placement drive with existing applications. Close the drive instead."
            });

        }

        // Delete placement drive
        const job = await Job.findByIdAndDelete(
            req.params.id
        );

        if (!job) {
            return res.status(404).json({
                message: "Placement drive not found"
            });
        }

        return res.status(200).json({
            message: "Placement drive deleted successfully"
        });

    } catch (error) {

        return handleError(res, error);

    }
};

// ========================================
// EXPORT CONTROLLER FUNCTIONS
// ========================================

module.exports = {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob
};
