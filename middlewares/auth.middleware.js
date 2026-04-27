import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.ACCESS_JWT_SECRET);

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        req.user = user;
        next();

    } catch (err) {
        console.error("Auth middleware error:", err);
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        });
    }
}

export const adminMiddleware = async (req, res, next) => {
    try {
        const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
        const isAdminUser = req.user?.role === "admin" || (adminEmail && req.user?.email?.toLowerCase() === adminEmail);

        if (!isAdminUser) {
            return res.status(403).json({
                success: false,
                message: "Forbidden"
            });
        }

        next();
    } catch (err) {
        console.error("Admin middleware error:", err);
        return res.status(403).json({
            success: false,
            message: "Forbidden"
        });
    }
}