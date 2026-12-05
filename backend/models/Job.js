
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: true,
            trim: true
        },

        jobRole: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        package: {
            type: Number,
            required: true,
            min: 0
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        deadline: {
            type: Date,
            required: true
        },

        minCGPA: {
            type: Number,
            required: true,
            min: 0,
            max: 10
        },

        minTenthPercentage: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },

        minTwelfthPercentage: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },

        maxBacklogs: {
            type: Number,
            default: 0,
            min: 0,
            validate: Number.isInteger
        },

        allowedBranches: {
            type: [{
                type: String,
                enum: [
                    "IT",
                    "Computer",
                    "ENTC",
                    "Mechanical",
                    "Civil",
                    "Other"
                ]
            }],
            validate: {
                validator: branches => branches.length > 0,
                message: "Select at least one branch"
            }
        },

        graduationYear: {
            type: Number,
            required: true,
            min: 2000,
            max: 2100,
            validate: Number.isInteger
        },

        requiredSkills: {
            type: [String],
            default: []
        },

        status: {
            type: String,
            enum: ["Open", "Closed"],
            default: "Open"
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Job", jobSchema);
