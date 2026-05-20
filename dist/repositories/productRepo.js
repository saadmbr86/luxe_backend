"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_model_1 = __importDefault(require("../models/product.model"));
const validatorUtils_1 = __importDefault(require("../utils/validatorUtils"));
const cloudinary_service_1 = require("../services/cloudinary.service");
class productRepo {
    async create(data) {
        if (data.image) {
            const image = await validatorUtils_1.default.convertToUrl(data.image);
            if (image)
                data.image = { url: image.url, id: image.id };
        }
        const product = await product_model_1.default.create(data);
        return product;
    }
    async update(id, data) {
        const product = await product_model_1.default.findById(id);
        if (!product)
            throw new Error("Product not found");
        if (data.name)
            product.name = data.name;
        if (data.price)
            product.price = data.price;
        if (data.category)
            product.category = data.category;
        if (data.badge)
            product.badge = data.badge;
        if (data.shortDesc)
            product.shortDesc = data.shortDesc;
        if (data.longDesc)
            product.longDesc = data.longDesc;
        if (data.image) {
            const image = await validatorUtils_1.default.convertToUrl(data.image);
            if (image)
                product.image = { url: image.url, id: image.id };
        }
        if (data.features)
            product.features = data.features;
        return await product.save();
    }
    async delete(id) {
        const product = await product_model_1.default.findByIdAndDelete(id);
        if (product && product.image.id)
            await (0, cloudinary_service_1.deleteImage)(product.image.id);
        return product;
    }
    async query(data) {
        let _query = {};
        if (data.category)
            _query.category = data.category;
        if (data.id)
            _query._id = data.id;
        const count = await product_model_1.default.countDocuments(_query);
        return {
            count,
            products: await product_model_1.default
                .find(_query)
                .sort({ createdAt: -1 })
                .lean()
                .exec(),
        };
    }
}
exports.default = new productRepo();
//# sourceMappingURL=productRepo.js.map