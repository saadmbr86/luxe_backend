import { IAdmin } from "../interfaces/IAdmin"

declare global {
  namespace Express {
    interface Request {
      admin?: IAdmin.Doc
    }
  }
}
