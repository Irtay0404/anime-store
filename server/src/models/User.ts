import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  name: string;
  role: "USER" | "ADMIN";
  isDeleted: boolean;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["USER", "ADMIN"], default: "USER" },
    isDeleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const UserModel = model<IUser>("User", userSchema);
