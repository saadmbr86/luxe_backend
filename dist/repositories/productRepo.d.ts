import { Types } from "mongoose";
import { IProduct } from "../interfaces/IProduct";
declare class productRepo {
    create(data: IProduct.Create): Promise<import("mongoose").Document<unknown, {}, IProduct.Doc, {}, import("mongoose").DefaultSchemaOptions> & IProduct.Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, data: IProduct.Update): Promise<import("mongoose").Document<unknown, {}, IProduct.Doc, {}, import("mongoose").DefaultSchemaOptions> & IProduct.Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    delete(id: string): Promise<(import("mongoose").Document<unknown, {}, IProduct.Doc, {}, import("mongoose").DefaultSchemaOptions> & IProduct.Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    query(data: IProduct.Query): Promise<{
        count: number;
        products: (IProduct.Doc & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
}
declare const _default: productRepo;
export default _default;
//# sourceMappingURL=productRepo.d.ts.map