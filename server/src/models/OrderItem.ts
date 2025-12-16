import { Schema, Document, Types } from "mongoose";

export interface IOrderItem extends Document {
  manga: Types.ObjectId;
  quantity: number;
  price: number;
  titleSnapshot: string;
  coverSnapshot: string;
}

export const orderItemSchema = new Schema<IOrderItem>(
  {
    manga: { type: Schema.Types.ObjectId, ref: "Manga", required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    titleSnapshot: { type: String, required: true },
    coverSnapshot: { type: String, required: true }
  },
  { _id: false }
);
