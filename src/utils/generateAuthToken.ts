import jwt from "jsonwebtoken";
import "dotenv/config";

// The backend only issues the token. Next.js stores it in an httpOnly
// cookie and sends it back as a Bearer token, so there is no cookie
// for the backend to set or clear.
export const generateAuthToken = (userId: string, remember: boolean) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET!, {
    expiresIn: remember ? "30d" : "1d",
  });
};
