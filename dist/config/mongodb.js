"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connection = async () => {
    return await mongoose_1.default
        .connect(process.env.MONGODB_URL)
        .then(() => {
        console.log(`connected to MongoDB at ${process.env.MONGODB_URL}`);
    })
        .catch((err) => {
        console.log(err);
        process.exit(1);
    });
};
exports.default = connection;
//# sourceMappingURL=mongodb.js.map