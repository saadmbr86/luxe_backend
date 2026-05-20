import { Request, Response, NextFunction } from "express"
import Message from "../models/message.model"

const chatController = {
  getChatHistory: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email } = req.params
      if (!email) {
        return res.status(400).json({
          success: false,
          message: "email parameter is required",
        })
      }
      const messages = await Message.find({ email }).sort({ timestamp: 1 })
      res.status(200).json({
        success: true,
        message: "Chat history fetched successfully",
        messages,
      })
    } catch (error) {
      next(error)
    }
  },

  getConversations: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const conversations = await Message.aggregate([
        {
          $sort: { timestamp: -1 },
        },
        {
          $group: {
            _id: "$email",
            latestMessage: { $first: "$message" },
            senderName: { $first: "$senderName" },
            sender: { $first: "$sender" },
            timestamp: { $first: "$timestamp" },
          },
        },
        {
          $sort: { timestamp: -1 },
        },
      ])
      res.status(200).json({
        success: true,
        message: "Conversations fetched successfully",
        conversations,
      })
    } catch (error) {
      next(error)
    }
  },
}

export default chatController

