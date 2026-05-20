import { Request, Response, NextFunction } from "express"
import productRepo from "../repositories/productRepo"
import { IProduct } from "../interfaces/IProduct"

const productController = {
  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await productRepo.create(req.body as IProduct.Create)
      res.status(201).json({
        success: true,
        message: "Product created successfully",
        product,
      })
    } catch (error) {
      next(error)
    }
  },
  update: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await productRepo.update(
        req.params.id as string,
        req.body as IProduct.Update,
      )
      res.status(201).json({
        success: true,
        message: "Product updated successfully",
        data: product,
      })
    } catch (error) {
      next(error)
    }
  },
  query: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data: IProduct.Query = req.query
      const { count, products } = await productRepo.query(data)
      res.status(200).json({
        success: true,
        message: "products fetched successfully",
        count,
        products,
      })
    } catch (error) {
      next(error)
    }
  },
  delete: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params
      await productRepo.delete(id as string)
      res.status(200).json({ success: true, message: "Product deleted" })
    } catch (error) {
      next(error)
    }
  },
}
export default productController
