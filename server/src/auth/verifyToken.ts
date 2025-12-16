import jwt from "jsonwebtoken";

const SECRET = "SUPER_SECRET_KEY";

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET) as { userId: string };
  } catch {
    return null;
  }
}
