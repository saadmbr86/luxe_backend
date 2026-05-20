import { Document } from "mongoose";
export declare namespace IAdmin {
    interface Doc extends Document {
        email: string;
        password: string;
        token: string;
        comparePassword(password: string): Promise<boolean>;
    }
}
//# sourceMappingURL=IAdmin.d.ts.map