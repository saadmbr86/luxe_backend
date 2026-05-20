import adminModel from "../models/admin.model"
import CustomError from "../utils/customError"
import jwt from "jsonwebtoken"
class adminRepo {
  public async register({
    email,
    password,
  }: {
    email: string
    password: string
  }) {
    const admin = await adminModel.create({ email, password })
    return admin
  }
  public async login({ email, password }: { email: string; password: string }) {
    const admin = await adminModel.findOne({ email })
    if (!admin) {
      throw new CustomError("admin not found", 404)
    }
    const isPasswordMatched = await admin.comparePassword(password)
    if (!isPasswordMatched) {
      throw new CustomError("invalid password", 401)
    }
    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" },
    )
    admin.token = token
    await admin.save()
    return { token }
  }
  public async logout(token: string) {
    const admin = await adminModel.findOne({ token })
    if (!admin) {
      throw new CustomError("admin not found", 404)
    }
    admin.token = ""
    await admin.save()
    return true
  }
}
export default new adminRepo()
