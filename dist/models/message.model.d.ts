import mongoose from "mongoose";
import { IMessage } from "../interfaces/IMessage";
declare const _default: mongoose.Model<IMessage.Doc, {}, {}, {}, mongoose.Document<unknown, {}, IMessage.Doc, {}, mongoose.DefaultSchemaOptions> & IMessage.Doc & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IMessage.Doc>;
export default _default;
//# sourceMappingURL=message.model.d.ts.map