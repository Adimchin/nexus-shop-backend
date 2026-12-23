import type { Request, Response, NextFunction } from "express";

export const authorizationMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const user = req.user;

  if(!user){
   return res.status(401).json({
      error: {
        message: 'user does not exist or is not authorized'
      }
    })
  };

  if (user?.role != 'admin' ){
    return res.status(403).json({
      error: {
        message: 'user does not exist or is not authorized'
      }
    })
  };

  next();
}