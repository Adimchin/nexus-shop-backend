import jwt from "jsonwebtoken";
import "dotenv/config"
import { Response} from "express";

export const generateAuthTokenAndCookie = (userId: string, res: Response, remember: boolean) => {
  const payload = {
    userId,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET! , {
    expiresIn: remember ? "30d" : "1d"
  });

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: remember ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000
  });

  return token;
};

