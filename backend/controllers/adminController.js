
const User = require("../models/User");
const Student = require("../models/Student");
const Job = require("../models/Job");
// Get admin dashboard statistics
const getDashboardStats = async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({
            role: "student"
        });

        const completedProfiles = await Student.countDocuments({
            userId: {
                $in: await User.distinct("_id", {
                    role: "student"
                })
            }
        });

        const pendingProfiles =
            totalStudents - completedProfiles;
           const totalJobs = await Job.countDocuments();

               const activeJobs = await Job.countDocuments({
             status: "Open",
              deadline: { $gt: new Date() }
                      });
       res.status(200).json({
    totalStudents,
    completedProfiles,
    pendingProfiles,
    totalJobs,
    activeJobs
});

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to fetch dashboard statistics"
        });
    }
};

// Get all registered students
const getAllStudents = async (req, res) => {
    try {
        // Fetch registered student accounts
        const users = await User.find({
            role: "student"
        })
            .select("name email createdAt")
            .sort({ createdAt: -1 })
            .lean();

        // Fetch academic profiles
        const profiles = await Student.find({
            userId: {
                $in: users.map(user => user._id)
            }
        }).lean();

        // Create profile lookup map
        const profileMap = new Map(
            profiles.map(profile => [
                profile.userId.toString(),
                profile
            ])
        );

        // Combine user and academic information
        const students = users.map(user => ({
            ...user,
            profile: profileMap.get(
                user._id.toString()
            ) || null
        }));

        res.status(200).json({
            students
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Unable to fetch students"
        });
    }
};

module.exports = {
    getDashboardStats,
    getAllStudents
};
