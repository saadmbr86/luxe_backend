"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const message_model_1 = __importDefault(require("../models/message.model"));
const chatController = {
    getChatHistory: async (req, res, next) => {
        try {
            const { email } = req.params;
            if (!email) {
                return res.status(400).json({
                    success: false,
                    message: "email parameter is required",
                });
            }
            const messages = await message_model_1.default.find({ email }).sort({ timestamp: 1 });
            res.status(200).json({
                success: true,
                message: "Chat history fetched successfully",
                messages,
            });
        }
        catch (error) {
            next(error);
        }
    },
    getConversations: async (req, res, next) => {
        try {
            const conversations = await message_model_1.default.aggregate([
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
            ]);
            res.status(200).json({
                success: true,
                message: "Conversations fetched successfully",
                conversations,
            });
        }
        catch (error) {
            next(error);
        }
    },
};
exports.default = chatController;
//# sourceMappingURL=chatController.js.map