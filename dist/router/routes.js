"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const productRouter_1 = __importDefault(require("./productRouter"));
const adminRouter_1 = __importDefault(require("./adminRouter"));
const chatRouter_1 = __importDefault(require("./chatRouter"));
const routes = express_1.default.Router();
routes.use("/admin", adminRouter_1.default);
routes.use("/products", productRouter_1.default);
routes.use("/chat", chatRouter_1.default);
exports.default = routes;
//# sourceMappingURL=routes.js.map