import { Router } from "express"
import chatController from "../controller/chatController"
import authorization from "../middlewares/authorization"

const chatRouter = Router()

chatRouter.get("/history/:email", chatController.getChatHistory)
chatRouter.get("/conversations", authorization.admin, chatController.getConversations)

export default chatRouter

