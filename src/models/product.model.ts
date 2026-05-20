import mongoose from "mongoose"
import { IProduct } from "../interfaces/IProduct"
const productSchema = new mongoose.Schema<IProduct.Doc>(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
    },
    category: {
      type: String,
      required: true,
    },
    badge: {
      type: String,
      required: true,
    },
    shortDesc: {
      type: String,
      required: true,
    },
    longDesc: {
      type: String,
      required: true,
    },
    image: {
      id: {
        type: String,
      },
      url: {
        type: String,
      },
    },
    features: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
)
export default mongoose.model<IProduct.Doc>("Product", productSchema)
