"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const productSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: [true, "Product name is required"],
    },
    price: {
        type: Number,
        required: [true, "Product price is required"],
    },
    category: {
        type: String,
        required: true,
    },
    badge: {
        type: String,
        required: true,
    },
    shortDesc: {
        type: String,
        required: true,
    },
    longDesc: {
        type: String,
        required: true,
    },
    image: {
        id: {
            type: String,
        },
        url: {
            type: String,
        },
    },
    features: {
        type: String,
        required: true,
    },
}, { timestamps: true });
exports.default = mongoose_1.default.model("Product", productSchema);
//# sourceMappingURL=product.model.js.map