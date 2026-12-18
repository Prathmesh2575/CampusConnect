const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const User = require("../models/User");

dotenv.config();

const createAdmin = async () => {
    try {
        const name = process.env.ADMIN_NAME;
        const email = process.env.ADMIN_EMAIL
            ?.trim().toLowerCase();
        const password = process.env.ADMIN_PASSWORD;

        // Validate admin credentials
        if (!name || !email || !password) {
            throw new Error(
                "Admin credentials are missing: ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required"
            );
        }

        if (
            password.length < 12 ||
            Buffer.byteLength(password, "utf8") > 72 ||
            password === "REPLACE_WITH_YOUR_STRONG_PASSWORD"
        ) {
            throw new Error("Choose a strong admin password");
        }

        await connectDB();

        // Check whether account already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log(
                "An account with this email already exists"
            );
            return;
        }

        // Hash admin password
        const hashedPassword = await bcrypt.hash(
            password,
            12
        );

        // Create admin account
        await User.create({
            name,
            email,
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin account created successfully");

    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();