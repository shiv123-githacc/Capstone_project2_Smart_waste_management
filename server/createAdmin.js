
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingAdmin = await User.findOne({
            email: "admin@gmail.com"
        });

        if (existingAdmin) {
            console.log("Admin already exists!");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            "Admin123",
            10
        );

        const admin = new User({
            name: "Administrator",
            email: "admin@gmail.com",
            password: hashedPassword,
            role: "Admin"
        });

        await admin.save();

        console.log("Admin created successfully!");

    } catch (error) {
        console.log(error);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
