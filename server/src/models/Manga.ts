import { Schema, model, Document, Types } from "mongoose";

export interface IManga extends Document {
  title: string;
  author: string;
  price: number;
  stock: number;
  category: Types.ObjectId;
  description: string;
  coverImageUrl: string;
  isDeleted: boolean;
}

const mangaSchema = new Schema<IManga>(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    description: { type: String, required: true },
    coverImageUrl: { type: String, required: true },
    isDeleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const MangaModel = model<IManga>("Manga", mangaSchema);
