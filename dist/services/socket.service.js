"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIO = exports.initSocket = void 0;
const socket_io_1 = require("socket.io");
const message_model_1 = __importDefault(require("../models/message.model"));
let io = null;
const adminControlledChats = new Set();
const initSocket = (server) => {
    io = new socket_io_1.Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
        },
    });
    console.log("Socket.io service initialized");
    io.on("connection", (socket) => {
        console.log(`Socket connected: ${socket.id}`);
        socket.on("joinRoom", ({ email, role }) => {
            socket.join(email);
            console.log(`Socket ${socket.id} (${role}) joined room: ${email}`);
            if (role === "admin") {
                socket.join("admin");
                console.log(`Socket ${socket.id} joined admin room`);
            }
        });
        socket.on("sendMessage", async ({ email, sender, message, senderName, chatTarget, }) => {
            try {
                if (!email || !sender || !message) {
                    console.error("Invalid message data received:", {
                        email,
                        sender,
                        message,
                    });
                    return;
                }
                const defaultName = sender === "admin" ? "Admin" : "Visitor";
                const chatMessage = new message_model_1.default({
                    email,
                    sender,
                    message,
                    senderName: senderName || defaultName,
                });
                const savedMessage = await chatMessage.save();
                if (sender === "admin" && !email.startsWith("visitor_")) {
                    adminControlledChats.add(email);
                }
                // Emit to the specific user's chat room and admin room
                io?.to(email).emit("receiveMessage", savedMessage);
                io?.to("admin").emit("receiveMessage", savedMessage);
                // Notify admin list of new updates
                io?.to("admin").emit("chatUpdate", {
                    email,
                    senderName: chatMessage.senderName,
                    latestMessage: message,
                    timestamp: savedMessage.timestamp,
                });
                // If from user, handle AI
                if (sender === "user") {
                    // Generate AI response if chatTarget is "ai"
                    if (chatTarget === "ai" && !adminControlledChats.has(email)) {
                        // Send typing indicator representing AI Concierge
                        io?.to(email).emit("typingStatus", {
                            sender: "admin",
                            isTyping: true,
                        });
                        const { getAIResponse } = require("./ai.service");
                        const aiReply = await getAIResponse(email, message);
                        const aiMessage = new message_model_1.default({
                            email,
                            sender: "ai",
                            message: aiReply,
                            senderName: "Luxe Maison AI Concierge",
                        });
                        const savedAiMessage = await aiMessage.save();
                        // Stop typing status
                        io?.to(email).emit("typingStatus", {
                            sender: "admin",
                            isTyping: false,
                        });
                        // Emit AI message to the room and admin room
                        io?.to(email).emit("receiveMessage", savedAiMessage);
                        io?.to("admin").emit("receiveMessage", savedAiMessage);
                        // Notify admin list about AI message update
                        io?.to("admin").emit("chatUpdate", {
                            email,
                            senderName: "Luxe Maison AI Concierge",
                            latestMessage: aiReply,
                            timestamp: savedAiMessage.timestamp,
                        });
                    }
                }
            }
            catch (error) {
                console.error("Failed to save and send message:", error);
                socket.emit("error", { message: "Could not send message" });
            }
        });
        // Typing indicator
        socket.on("typing", ({ email, sender, isTyping, }) => {
            socket.to(email).emit("typingStatus", { sender, isTyping });
        });
        socket.on("disconnect", () => {
            console.log(`Socket disconnected: ${socket.id}`);
        });
    });
    return io;
};
exports.initSocket = initSocket;
const getIO = () => {
    if (!io) {
        throw new Error("Socket.io not initialized!");
    }
    return io;
};
exports.getIO = getIO;
//# sourceMappingURL=socket.service.js.map