import { Request, Response, NextFunction } from "express";
declare const productController: {
    create: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    update: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    query: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    delete: (req: Request, res: Response, next: NextFunction) => Promise<void>;
};
export default productController;
//# sourceMappingURL=productController.d.ts.map