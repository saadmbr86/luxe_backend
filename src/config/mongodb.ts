import mongoose from "mongoose"
const connection = async () => {
  return await mongoose
    .connect(process.env.MONGODB_URL!)
    .then(() => {
      console.log(`connected to MongoDB at ${process.env.MONGODB_URL}`)
    })
    .catch((err) => {
      console.log(err)
      process.exit(1)
    })
}
export default connection
