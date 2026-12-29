const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

dotenv.config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const adminRoutes = require("./routes/adminRoutes");
const jobRoutes = require("./routes/jobRoutes");
const eligibilityRoutes = require("./routes/eligibilityRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const aiRoutes = require("./routes/aiRoutes");

const Application = require("./models/Application");

const {
    notFound,
    errorHandler
} = require("./middleware/errorMiddleware");

const missing = [];

if (!process.env.MONGO_URI) missing.push("MONGO_URI");
if (!process.env.JWT_SECRET) missing.push("JWT_SECRET");

if (missing.length > 0) {
    console.error(`Required environment variables are missing: ${missing.join(", ")}`);
    process.exit(1);
}

const app = express();

// Security middleware

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "100kb" }));

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

// Rate limiting

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many requests. Please try again later."
    }
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many authentication attempts. Try again later."
    }
});

app.use("/api", apiLimiter);
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

// API routes

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/eligibility", eligibilityRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/ai", aiRoutes);

// Health check

app.get("/", (req, res) => {
    res.send("CampusConnect API is running");
});

app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "CampusConnect backend is working"
    });
});

// Error handling

app.use(notFound);
app.use(errorHandler);

// Start server

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        await Application.createIndexes();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();