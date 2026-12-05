
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        branch: {
            type: String,
            required: true,
            enum: ["IT", "Computer", "ENTC", "Mechanical", "Civil", "Other"]
        },

        graduationYear: {
            type: Number,
            required: true
        },

        cgpa: {
            type: Number,
            required: true,
            min: 0,
            max: 10
        },

        tenthPercentage: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },

        twelfthPercentage: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },

        backlogs: {
            type: Number,
            default: 0,
            min: 0,
            validate: Number.isInteger
        },

        skills: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Student", studentSchema);
