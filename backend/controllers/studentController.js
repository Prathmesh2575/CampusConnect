
const Student = require("../models/Student");

const {
    isValidNumber,
    isValidInteger,
    isNonEmptyString
} = require("../utils/validators");

// ========================================
// 1. GET STUDENT PROFILE
// ========================================

const getProfile = async (req, res) => {
    try {

        const student = await Student.findOne({
            userId: req.user._id
        });

        return res.status(200).json({
            student
        });

    } catch (error) {

        console.error("Profile fetch error:", error);

        return res.status(500).json({
            message: "Unable to fetch profile"
        });

    }
};

// ========================================
// 2. CREATE OR UPDATE STUDENT PROFILE
// ========================================

const updateProfile = async (req, res) => {
    try {

        // Extract profile details
        const {
            branch,
            graduationYear,
            cgpa,
            tenthPercentage,
            twelfthPercentage,
            backlogs,
            skills
        } = req.body || {};

        // Allowed engineering branches
        const allowedBranches = [
            "IT",
            "Computer",
            "ENTC",
            "Mechanical",
            "Civil",
            "Other"
        ];

        // Store validation errors
        const errors = [];

        // Validate branch
        if (!allowedBranches.includes(branch)) {
            errors.push("Invalid branch");
        }

        // Validate graduation year
        if (!isValidInteger(graduationYear, 2000, 2100)) {
            errors.push("Invalid graduation year");
        }

        // Validate CGPA
        if (!isValidNumber(cgpa, 0, 10)) {
            errors.push("CGPA must be between 0 and 10");
        }

        // Validate 10th percentage
        if (!isValidNumber(tenthPercentage, 0, 100)) {
            errors.push(
                "10th percentage must be between 0 and 100"
            );
        }

        // Validate 12th percentage
        if (!isValidNumber(twelfthPercentage, 0, 100)) {
            errors.push(
                "12th percentage must be between 0 and 100"
            );
        }

        // Validate backlogs
        if (!isValidInteger(backlogs, 0, 100)) {
            errors.push(
                "Backlogs must be an integer between 0 and 100"
            );
        }

        // Validate skills
        if (
            !Array.isArray(skills) ||
            skills.length > 30 ||
            !skills.every(
                skill => isNonEmptyString(skill, 50)
            )
        ) {
            errors.push("Invalid skills list");
        }

        // Return all validation errors
        if (errors.length > 0) {

            return res.status(400).json({
                message: "Profile validation failed",
                errors
            });

        }

        // ========================================
        // PREPARE CLEAN PROFILE DATA
        // ========================================

        const profileData = {
            branch,
            graduationYear: Number(graduationYear),
            cgpa: Number(cgpa),
            tenthPercentage: Number(tenthPercentage),
            twelfthPercentage: Number(twelfthPercentage),
            backlogs: Number(backlogs),

            // Remove extra spaces and duplicate skills
            skills: [
                ...new Set(
                    skills.map(skill => skill.trim())
                )
            ]
        };

        // ========================================
        // SAVE PROFILE IN MONGODB
        // ========================================

        const student = await Student.findOneAndUpdate(

            // Find profile belonging to logged-in user
            {
                userId: req.user._id
            },

            // Update profile details
            {
                $set: profileData
            },

            // Mongoose options
            {
                new: true,
                upsert: true,
                runValidators: true
            }

        );

        // Success response
        return res.status(200).json({
            message: "Profile saved successfully",
            student
        });

    } catch (error) {

        console.error("Profile save error:", error);

        // Handle Mongoose validation errors
        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                message: "Invalid profile details"
            });
        }

        // Handle duplicate profile error
        if (error.code === 11000) {

            return res.status(409).json({
                message:
                    "Profile already exists. Please try again."
            });

        }

        // Handle server errors
        return res.status(500).json({
            message: "Unable to save profile"
        });

    }
};

// ========================================
// EXPORT CONTROLLER FUNCTIONS
// ========================================

module.exports = {
    getProfile,
    updateProfile
};
