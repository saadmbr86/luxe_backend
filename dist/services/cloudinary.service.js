"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteImage = exports.uploadImage = void 0;
const cloudinary = require("cloudinary").v2;
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});
const uploadImage = async (image) => {
    try {
        const result = await cloudinary.uploader.upload(image);
        return {
            url: result.secure_url,
            id: result.public_id,
        };
    }
    catch (error) {
        console.log(error);
        return null;
    }
};
exports.uploadImage = uploadImage;
const deleteImage = async (publicId) => {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        return result;
    }
    catch (error) {
        console.log(error);
        return null;
    }
};
exports.deleteImage = deleteImage;
//# sourceMappingURL=cloudinary.service.js.map