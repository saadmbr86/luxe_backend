"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const adminRepo_1 = __importDefault(require("../repositories/adminRepo"));
const adminController = {
    login: async (req, res, next) => {
        try {
            console.log("hit");
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ message: "all fields are required" });
            }
            const { token } = await adminRepo_1.default.login({ email, password });
            res.status(200).json({ message: "admin login successfully", token });
        }
        catch (error) {
            next(error);
        }
    },
    logout: async (req, res, next) => {
        try {
            const token = req.headers.authorization?.split(" ")[1];
            await adminRepo_1.default.logout(token);
            res.status(200).json({ message: "admin logout successfully" });
        }
        catch (error) {
            next(error);
        }
    },
};
exports.default = adminController;
//# sourceMappingURL=adminController.js.map