// Backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized: No token" });
    }
    const token = authHeader.split(" ")[1];
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        // Attach user (optional: fetch from DB)
        req.user = { id: payload.id, email: payload.email, role: payload.role };
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid/Expired token" });
    }
};

module.exports = authMiddleware;
