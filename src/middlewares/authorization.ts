import { Request, Response } from "express"
import jwt from "jsonwebtoken"
import adminModel from "../models/admin.model"

const authorization = {
  admin: async (req: Request, res: Response, next: Function) => {
    try {
      if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
      ) {
        const token = req.headers.authorization.split(" ")[1]
        if (!token)
          return res.status(401).json({ message: "No token provided" })
        const secretKey = process.env.JWT_SECRET! as string
        const decodedToken = jwt.verify(token, secretKey) as { id: string }
        const admin = await adminModel.findById(decodedToken.id)
        if (!admin) return res.status(401).json({ message: "Admin not found" })
        // req.admin = admin
        next()
      } else {
        res.status(401).json({ message: "Unauthorized" })
      }
    } catch (error) {
      next(error)
    }
  },
}
export default authorization
