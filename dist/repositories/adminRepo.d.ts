declare class adminRepo {
    register({ email, password, }: {
        email: string;
        password: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("../interfaces/IAdmin").IAdmin.Doc, {}, import("mongoose").DefaultSchemaOptions> & import("../interfaces/IAdmin").IAdmin.Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    login({ email, password }: {
        email: string;
        password: string;
    }): Promise<{
        token: string;
    }>;
    logout(token: string): Promise<boolean>;
}
declare const _default: adminRepo;
export default _default;
//# sourceMappingURL=adminRepo.d.ts.map