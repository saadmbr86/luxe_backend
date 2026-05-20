import express from "express"
import productRouter from "./productRouter"
import adminRouter from "./adminRouter"
import chatRouter from "./chatRouter"

const routes = express.Router()
routes.use("/admin", adminRouter)
routes.use("/products", productRouter)
routes.use("/chat", chatRouter)
export default routes

