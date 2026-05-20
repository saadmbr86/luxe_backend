"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_service_1 = require("../services/cloudinary.service");
const ValidatorUtils = {
    isValidUrl: (url) => {
        try {
            new URL(url);
            return true;
        }
        catch (error) {
            return false;
        }
    },
    isValidBase64: (base64) => {
        try {
            Buffer.from(base64, "base64").toString("utf-8");
            return true;
        }
        catch (error) {
            return false;
        }
    },
    convertToUrl: async (image) => {
        if (typeof image === "object" && image !== null && "url" in image) {
            return {
                url: image.url,
                id: image.id || "",
            };
        }
        if (typeof image === "string") {
            if (ValidatorUtils.isValidUrl(image)) {
                return { url: image, id: "" };
            }
            if (ValidatorUtils.isValidBase64(image)) {
                return await (0, cloudinary_service_1.uploadImage)(image);
            }
        }
        return null;
    },
};
exports.default = ValidatorUtils;
//# sourceMappingURL=validatorUtils.js.map