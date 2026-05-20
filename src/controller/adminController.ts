import { NextFunction, Request, Response } from "express"

import adminRepo from "../repositories/adminRepo"
const adminController = {
  
  login: async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log("hit")
      const { email, password } = req.body
      if (!email || !password) {
        return res.status(400).json({ message: "all fields are required" })
      }
      const { token } = await adminRepo.login({ email, password })
      res.status(200).json({ message: "admin login successfully", token })
    } catch (error) {
      next(error)
    }
  },
  logout: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.split(" ")[1]
      await adminRepo.logout(token as string)
      res.status(200).json({ message: "admin logout successfully" })
    } catch (error) {
      next(error)
    }
  },
}

export default adminController
