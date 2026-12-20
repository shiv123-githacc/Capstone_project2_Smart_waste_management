
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Verify user token
const verifyToken = async (req, res, next) => {
    try {
        // Get token from request header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. No token provided"
            });
        }

        const token = authHeader.split(" ")[1];

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Find user in database
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        // Attach user details to request
        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};


// Allow only Admin
const adminOnly = (req, res, next) => {

    if (req.user.role !== "Admin") {
        return res.status(403).json({
            message: "Access denied. Admin only"
        });
    }

    next();
};

module.exports = {
    verifyToken,
    adminOnly
};
