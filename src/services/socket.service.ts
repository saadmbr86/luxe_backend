import { Server as HttpServer } from "http"
import { Server, Socket } from "socket.io"
import Message from "../models/message.model"

let io: Server | null = null
const adminControlledChats = new Set<string>()

export const initSocket = (server: HttpServer) => {
  io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  })

  console.log("Socket.io service initialized")

  io.on("connection", (socket: Socket) => {
    console.log(`Socket connected: ${socket.id}`)

    socket.on(
      "joinRoom",
      ({ email, role }: { email: string; role: "user" | "admin" }) => {
        socket.join(email)
        console.log(`Socket ${socket.id} (${role}) joined room: ${email}`)
        if (role === "admin") {
          socket.join("admin")
          console.log(`Socket ${socket.id} joined admin room`)
        }
      },
    )
    socket.on(
      "sendMessage",
      async ({
        email,
        sender,
        message,
        senderName,
        chatTarget,
      }: {
        email: string
        sender: "user" | "admin"
        message: string
        senderName?: string
        chatTarget?: "ai" | "admin"
      }) => {
        try {
          if (!email || !sender || !message) {
            console.error("Invalid message data received:", {
              email,
              sender,
              message,
            })
            return
          }

          const defaultName = sender === "admin" ? "Admin" : "Visitor"
          const chatMessage = new Message({
            email,
            sender,
            message,
            senderName: senderName || defaultName,
          })

          const savedMessage = await chatMessage.save()

          if (sender === "admin" && !email.startsWith("visitor_")) {
            adminControlledChats.add(email)
          }

          // Emit to the specific user's chat room and admin room
          io?.to(email).emit("receiveMessage", savedMessage)
          io?.to("admin").emit("receiveMessage", savedMessage)

          // Notify admin list of new updates
          io?.to("admin").emit("chatUpdate", {
            email,
            senderName: chatMessage.senderName,
            latestMessage: message,
            timestamp: savedMessage.timestamp,
          })

          // If from user, handle AI
          if (sender === "user") {

            // Generate AI response if chatTarget is "ai"
            if (chatTarget === "ai" && !adminControlledChats.has(email)) {
              // Send typing indicator representing AI Concierge
              io?.to(email).emit("typingStatus", {
                sender: "admin",
                isTyping: true,
              })

              const { getAIResponse } = require("./ai.service")
              const aiReply = await getAIResponse(email, message)

              const aiMessage = new Message({
                email,
                sender: "ai",
                message: aiReply,
                senderName: "Luxe Maison AI Concierge",
              })

              const savedAiMessage = await aiMessage.save()

              // Stop typing status
              io?.to(email).emit("typingStatus", {
                sender: "admin",
                isTyping: false,
              })

              // Emit AI message to the room and admin room
              io?.to(email).emit("receiveMessage", savedAiMessage)
              io?.to("admin").emit("receiveMessage", savedAiMessage)

              // Notify admin list about AI message update
              io?.to("admin").emit("chatUpdate", {
                email,
                senderName: "Luxe Maison AI Concierge",
                latestMessage: aiReply,
                timestamp: savedAiMessage.timestamp,
              })
            }
          }
        } catch (error) {
          console.error("Failed to save and send message:", error)
          socket.emit("error", { message: "Could not send message" })
        }
      },
    )

    // Typing indicator
    socket.on(
      "typing",
      ({
        email,
        sender,
        isTyping,
      }: {
        email: string
        sender: "user" | "admin"
        isTyping: boolean
      }) => {
        socket.to(email).emit("typingStatus", { sender, isTyping })
      },
    )

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.id}`)
    })
  })

  return io
}

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized!")
  }
  return io
}
