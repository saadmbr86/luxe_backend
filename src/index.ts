import "dotenv/config"
import express, { Response, Request } from "express"
import routes from "./router/routes"
import connection from "./config/mongodb"
import cors from "cors"
import { initSocket } from "./services/socket.service"
import adminRepo from "./repositories/adminRepo"
import adminModel from "./models/admin.model"
const dns = require("dns")

// try {
//   dns.setServers(['8.8.8.8', '8.8.4.4'])
// } catch (e) {
//   console.log("DNS setServers not supported or failed:", e)
// }
const app = express()
app.use(cors())

app.use(express.json({limit:"50mb"}))
app.use(express.urlencoded({ extended: true }))
app.get("/", async (req: Request, res: Response) => {
  const existingAdmin = await adminModel.findOneAndDelete({ email: "sk8613013@gmail.com" })

    await adminRepo.register({
      email: "sk8613013@gmail.com",
      password: "12345678",
    })
  res.json({ message: "running", success: true })
})
app.use("/api/v1", routes)

connection()
  .then(() => {
    const server = app.listen(process.env.PORT || 3001, () => {
      console.log(`server is running on port ${process.env.PORT || 3001}`)
    })
    initSocket(server)
  })
  .catch((err: any) => {
    console.log(err)
    process.exit(1)
  })
