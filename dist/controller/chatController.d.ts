import { Request, Response, NextFunction } from "express";
declare const chatController: {
    getChatHistory: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    getConversations: (req: Request, res: Response, next: NextFunction) => Promise<void>;
};
export default chatController;
//# sourceMappingURL=chatController.d.ts.map