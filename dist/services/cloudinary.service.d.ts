declare const uploadImage: (image: string) => Promise<{
    url: string;
    id: string;
} | null>;
declare const deleteImage: (publicId: string) => Promise<any>;
export { uploadImage, deleteImage };
//# sourceMappingURL=cloudinary.service.d.ts.map