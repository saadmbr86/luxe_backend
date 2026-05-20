import express from "express"
import authorization from "../middlewares/authorization"
import productController from "../controller/productController"
const productRouter = express.Router()

productRouter.get("/", productController.query)
productRouter.post("/", authorization.admin, productController.create)
productRouter.put("/:id", authorization.admin, productController.update)
productRouter.delete("/:id", authorization.admin, productController.delete)
export default productRouter
