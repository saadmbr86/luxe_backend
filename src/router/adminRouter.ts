import { Router } from "express"
import adminController from "../controller/adminController"
import authorization from "../middlewares/authorization"
const adminRouter = Router()

adminRouter.post("/login", adminController.login)
adminRouter.use("/logout", authorization.admin, adminController.logout)
export default adminRouter
