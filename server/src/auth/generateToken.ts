import jwt from "jsonwebtoken";

const SECRET = "SUPER_SECRET_KEY"; // позже вынесем в env

export function generateToken(userId: string) {
  return jwt.sign({ userId }, SECRET, { expiresIn: "7d" });
}
