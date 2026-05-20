import mongoose from "mongoose"
import bcrypt from "bcrypt"
import { IAdmin } from "../interfaces/IAdmin"
const adminSchema = new mongoose.Schema<IAdmin.Doc>({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  token: {
    type: String,
    default: null,
  },
})
adminSchema.pre("save", async function () {
  if (!this.isModified("password")) return
  this.password = await bcrypt.hash(this.password, 12)
})
adminSchema.methods.comparePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password)
}
export default mongoose.model<IAdmin.Doc>("Admin", adminSchema)
