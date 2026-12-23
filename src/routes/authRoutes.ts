import {Router} from "express";
import { signupHandler, resendEmailHandler, verifyEmailCode, login, getUserHandler, getAdminUserHandler } from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { authorizationMiddleware } from "../middlewares/authorizationMiddleware.js";

const authRouter = Router();

authRouter.post('/signup', signupHandler)
authRouter.post('/resend', resendEmailHandler)
authRouter.post('/verify', verifyEmailCode)
authRouter.post('/login', login)
// No logout route here on purpose: the jwt cookie is set and cleared by
// Next.js (lib/authActions.ts), so the backend has no cookie to clear.
authRouter.get('/user', authMiddleware, getUserHandler);
authRouter.get('/user/admin', authMiddleware, authorizationMiddleware, getAdminUserHandler)

export default authRouter;