"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const admin_model_1 = __importDefault(require("../models/admin.model"));
const authorization = {
    admin: async (req, res, next) => {
        try {
            if (req.headers.authorization &&
                req.headers.authorization.startsWith("Bearer")) {
                const token = req.headers.authorization.split(" ")[1];
                if (!token)
                    return res.status(401).json({ message: "No token provided" });
                const secretKey = process.env.JWT_SECRET;
                const decodedToken = jsonwebtoken_1.default.verify(token, secretKey);
                const admin = await admin_model_1.default.findById(decodedToken.id);
                if (!admin)
                    return res.status(401).json({ message: "Admin not found" });
                // req.admin = admin
                next();
            }
            else {
                res.status(401).json({ message: "Unauthorized" });
            }
        }
        catch (error) {
            next(error);
        }
    },
};
exports.default = authorization;
//# sourceMappingURL=authorization.js.map