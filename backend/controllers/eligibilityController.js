
const mongoose = require("mongoose");

const Student = require("../models/Student");
const Job = require("../models/Job");

const checkEligibility = require("../utils/checkEligibility");

// Get all available jobs with eligibility results
const getJobsWithEligibility = async (req, res) => {
    try {

        // Fetch logged-in student's academic profile
        const student = await Student.findOne({
            userId: req.user._id
        });

        // Fetch all active placement drives
        const jobs = await Job.find({
            status: "Open",
            deadline: { $gt: new Date() }
        })
            .sort({ createdAt: -1 })
            .lean();

        // Calculate eligibility for each job
        const jobsWithEligibility = jobs.map(job => ({
            ...job,
            eligibility: checkEligibility(student, job)
        }));

        // Count eligible placement drives
        const eligibleJobs = jobsWithEligibility.filter(
            job => job.eligibility.eligible
        ).length;

        res.status(200).json({
            profileCompleted: Boolean(student),
            totalJobs: jobs.length,
            eligibleJobs,
            notEligibleJobs: jobs.length - eligibleJobs,
            jobs: jobsWithEligibility
        });

    } catch (error) {

        console.error(error.message);

        res.status(500).json({
            message: "Unable to check placement eligibility"
        });
    }
};

// Check eligibility for a single job
const checkJobEligibility = async (req, res) => {
    try {

        const { id } = req.params;

        // Validate MongoDB job ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid job ID"
            });
        }

        // Find job
        const job = await Job.findById(id);

        if (!job) {
            return res.status(404).json({
                message: "Placement drive not found"
            });
        }

        // Find logged-in student's profile
        const student = await Student.findOne({
            userId: req.user._id
        });

        // Check eligibility
        const result = checkEligibility(student, job);

        res.status(200).json({
            jobId: job._id,
            companyName: job.companyName,
            jobRole: job.jobRole,
            ...result
        });

    } catch (error) {

        console.error(error.message);

        res.status(500).json({
            message: "Unable to check job eligibility"
        });
    }
};

module.exports = {
    getJobsWithEligibility,
    checkJobEligibility
};
