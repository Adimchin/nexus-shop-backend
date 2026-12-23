import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import { getVerifiedUserById } from "../db/queries/usersQueries.js";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {

  // extract jwt token
  const jwtToken = req.headers.authorization?.split(" ")[1];

  if (!jwtToken || jwtToken === "") {
    return res.status(401).json({
      error: {
        message: "user is unauthorized or not logged in",
      },
    });
  }

  // verify jwt token

  const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET!);

  if (typeof decoded === "string" || !decoded.userId) {
    return res.status(401).json({
      error: {
        message: "user is unauthorized or not logged in",
      },
    });
  }

  //check that user still exists and is verified
  const { error, user } = await getVerifiedUserById(decoded.userId);

  if (error) {
    return res.json({
      error: {
        message: "An unexpexted error occured",
      },
    });
  }

  if (!user) {
    return res.json({
      error: {
        message: "user does not exist",
      },
    });
  }

  req.user = user;
  next();
};
