import { Document } from "mongoose";
export declare namespace IMessage {
    interface Create {
        sender: "user" | "admin" | "ai";
        email: string;
        message: string;
        senderName?: string;
        timestamp?: Date;
    }
    interface Doc extends Create, Document {
    }
}
//# sourceMappingURL=IMessage.d.ts.map