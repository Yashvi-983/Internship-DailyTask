import { Schema, model } from "mongoose";

const productSchema = new Schema(
  {
    p_name: {
      type: String,
      required: true,
    },
    p_category: {
      type: String,
      required: true,
    },
    p_desc: {
      type: String,
      required: true,
    },
    p_price: {
      type: String,
      required: true,
    },
    p_stock: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

export default model("Product", productSchema);
