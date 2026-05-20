import { Request, Response } from "express";
declare const authorization: {
    admin: (req: Request, res: Response, next: Function) => Promise<Response<any, Record<string, any>> | undefined>;
};
export default authorization;
//# sourceMappingURL=authorization.d.ts.map