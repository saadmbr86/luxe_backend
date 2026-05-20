"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const adminController_1 = __importDefault(require("../controller/adminController"));
const authorization_1 = __importDefault(require("../middlewares/authorization"));
const adminRouter = (0, express_1.Router)();
adminRouter.post("/login", adminController_1.default.login);
adminRouter.use("/logout", authorization_1.default.admin, adminController_1.default.logout);
exports.default = adminRouter;
//# sourceMappingURL=adminRouter.js.map