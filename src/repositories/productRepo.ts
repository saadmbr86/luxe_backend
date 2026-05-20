import { Types } from "mongoose"
import { IProduct } from "../interfaces/IProduct"
import productModel from "../models/product.model"
import ValidatorUtils from "../utils/validatorUtils"
import { deleteImage } from "../services/cloudinary.service"

class productRepo {
  public async create(data: IProduct.Create) {
    if (data.image) {
      const image = await ValidatorUtils.convertToUrl(data.image)
      if (image) data.image = { url: image.url, id: image.id }
    }
    const product = await productModel.create(data)
    return product
  }
  public async update(id: string, data: IProduct.Update) {
    const product = await productModel.findById(id)
    if (!product) throw new Error("Product not found")

    if (data.name) product.name = data.name
    if (data.price) product.price = data.price
    if (data.category) product.category = data.category
    if (data.badge) product.badge = data.badge
    if (data.shortDesc) product.shortDesc = data.shortDesc
    if (data.longDesc) product.longDesc = data.longDesc
    if (data.image) {
      const image = await ValidatorUtils.convertToUrl(data.image)
      if (image) product.image = { url: image.url, id: image.id }
    }
    if (data.features) product.features = data.features

    return await product.save()
  }
  public async delete(id: string) {
    const product = await productModel.findByIdAndDelete(id)
    if (product && product.image.id)
      await deleteImage(product.image.id as string)
    return product
  }
  public async query(data: IProduct.Query) {
    let _query: Record<string, any> = {}
    if (data.category) _query.category = data.category
    if (data.id) _query._id = data.id
    const count = await productModel.countDocuments(_query)
    return {
      count,
      products: await productModel
        .find(_query)
        .sort({ createdAt: -1 })
        .lean()
        .exec(),
    }
  }
}

export default new productRepo()
