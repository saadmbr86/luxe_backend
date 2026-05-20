import { IProduct } from "../interfaces/IProduct";
declare const ValidatorUtils: {
    isValidUrl: (url: string) => boolean;
    isValidBase64: (base64: string) => boolean;
    convertToUrl: (image: any) => Promise<IProduct.Image | null>;
};
export default ValidatorUtils;
//# sourceMappingURL=validatorUtils.d.ts.map