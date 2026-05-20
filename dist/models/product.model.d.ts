import mongoose from "mongoose";
import { IProduct } from "../interfaces/IProduct";
declare const _default: mongoose.Model<IProduct.Doc, {}, {}, {}, mongoose.Document<unknown, {}, IProduct.Doc, {}, mongoose.DefaultSchemaOptions> & IProduct.Doc & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IProduct.Doc>;
export default _default;
//# sourceMappingURL=product.model.d.ts.map