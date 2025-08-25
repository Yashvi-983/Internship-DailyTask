import mongoose, { Schema, model } from "mongoose";

const orderSchema = new Schema(
  {
    c_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
    },
    
    products: [
      {
        p_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        order_qty: { type: Number, required: true },
        price: { type: String, required: true },
      },
    ],
    order_date: {
      type: Date,
      default: Date.now()
    },
    status: {
      type: String,
      enum: ["Pending", "Completed", "Cancelled"],
      default: "Pending",
    },
    total_amount: {
      type: Number,
      required: true,
    },
  }, { strict: false } ,
  { timestamps: true }
);

export default model("Order", orderSchema);
