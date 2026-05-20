"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const productRepo_1 = __importDefault(require("../repositories/productRepo"));
const productController = {
    create: async (req, res, next) => {
        try {
            const product = await productRepo_1.default.create(req.body);
            res.status(201).json({
                success: true,
                message: "Product created successfully",
                product,
            });
        }
        catch (error) {
            next(error);
        }
    },
    update: async (req, res, next) => {
        try {
            const product = await productRepo_1.default.update(req.params.id, req.body);
            res.status(201).json({
                success: true,
                message: "Product updated successfully",
                data: product,
            });
        }
        catch (error) {
            next(error);
        }
    },
    query: async (req, res, next) => {
        try {
            const data = req.query;
            const { count, products } = await productRepo_1.default.query(data);
            res.status(200).json({
                success: true,
                message: "products fetched successfully",
                count,
                products,
            });
        }
        catch (error) {
            next(error);
        }
    },
    delete: async (req, res, next) => {
        try {
            const { id } = req.params;
            await productRepo_1.default.delete(id);
            res.status(200).json({ success: true, message: "Product deleted" });
        }
        catch (error) {
            next(error);
        }
    },
};
exports.default = productController;
//# sourceMappingURL=productController.js.map