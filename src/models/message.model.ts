import mongoose from "mongoose"
import { IMessage } from "../interfaces/IMessage"

const messageSchema = new mongoose.Schema<IMessage.Doc>(
  {
    sender: {
      type: String,
      enum: ["user", "admin", "ai"],
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    senderName: {
      type: String,
      default: "Visitor",
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.model<IMessage.Doc>("Message", messageSchema)
