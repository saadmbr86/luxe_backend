const cloudinary = require("cloudinary").v2

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const uploadImage = async (image: string) => {
  try {
    const result = await cloudinary.uploader.upload(image)
    return {
      url: result.secure_url as string,
      id: result.public_id as string,
    }
  } catch (error) {
    console.log(error)
    return null
  }
}

const deleteImage = async (publicId: string) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId)
    return result
  } catch (error) {
    console.log(error)
    return null
  }
}

export { uploadImage, deleteImage }
