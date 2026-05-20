"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const admin_model_1 = __importDefault(require("../models/admin.model"));
const customError_1 = __importDefault(require("../utils/customError"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class adminRepo {
    async register({ email, password, }) {
        const admin = await admin_model_1.default.create({ email, password });
        return admin;
    }
    async login({ email, password }) {
        const admin = await admin_model_1.default.findOne({ email });
        if (!admin) {
            throw new customError_1.default("admin not found", 404);
        }
        const isPasswordMatched = await admin.comparePassword(password);
        if (!isPasswordMatched) {
            throw new customError_1.default("invalid password", 401);
        }
        const token = jsonwebtoken_1.default.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
        admin.token = token;
        await admin.save();
        return { token };
    }
    async logout(token) {
        const admin = await admin_model_1.default.findOne({ token });
        if (!admin) {
            throw new customError_1.default("admin not found", 404);
        }
        admin.token = "";
        await admin.save();
        return true;
    }
}
exports.default = new adminRepo();
//# sourceMappingURL=adminRepo.js.map