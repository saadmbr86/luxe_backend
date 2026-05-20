import { uploadImage } from "../services/cloudinary.service"
import { IProduct } from "../interfaces/IProduct"

const ValidatorUtils = {
  isValidUrl: (url: string) => {
    try {
      new URL(url)
      return true
    } catch (error) {
      return false
    }
  },
  isValidBase64: (base64: string) => {
    try {
      Buffer.from(base64, "base64").toString("utf-8")
      return true
    } catch (error) {
      return false
    }
  },
  convertToUrl: async (image: any): Promise<IProduct.Image | null> => {
    if (typeof image === "object" && image !== null && "url" in image) {
      return {
        url: image.url,
        id: image.id || "",
      }
    }
    if (typeof image === "string") {
      if (ValidatorUtils.isValidUrl(image)) {
        return { url: image, id: "" }
      }
      if (ValidatorUtils.isValidBase64(image)) {
        return await uploadImage(image)
      }
    }
    return null
  },
}
export default ValidatorUtils
