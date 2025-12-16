import { Schema, model, Document, Types } from "mongoose";
import { orderItemSchema, IOrderItem } from "./OrderItem";

export interface IOrder extends Document {
  user: Types.ObjectId;
  items: IOrderItem[];
  totalPrice: number;
  status: "NEW" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentStatus: "PENDING" | "PAID" | "FAILED";
  isDeleted: boolean;
}

const orderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: { type: [orderItemSchema], required: true },
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ["NEW", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"],
      default: "NEW"
    },
    paymentStatus: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED"],
      default: "PENDING"
    },
    isDeleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const OrderModel = model<IOrder>("Order", orderSchema);
