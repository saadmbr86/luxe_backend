import { NextFunction, Request, Response } from "express";
declare const adminController: {
    login: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    logout: (req: Request, res: Response, next: NextFunction) => Promise<void>;
};
export default adminController;
//# sourceMappingURL=adminController.d.ts.map