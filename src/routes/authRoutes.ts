import {Router} from "express";
import { signupHandler, resendEmailHandler, verifyEmailCode, login, logout, getUserHandler, getAdminUserHandler } from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { authorizationMiddleware } from "../middlewares/authorizationMiddleware.js";

const authRouter = Router();

authRouter.post('/signup', signupHandler)
authRouter.post('/resend', resendEmailHandler)
authRouter.post('/verify', verifyEmailCode)
authRouter.post('/login', login)
authRouter.post('/logout', logout)
authRouter.get('/user', authMiddleware, getUserHandler);
authRouter.get('/user/admin', authMiddleware, authorizationMiddleware, getAdminUserHandler)

export default authRouter;