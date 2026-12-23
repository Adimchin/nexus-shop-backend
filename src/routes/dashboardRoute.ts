import express from "express";
import { getDashboardStatsHandler } from "../controllers/dashBoardController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { authorizationMiddleware } from "../middlewares/authorizationMiddleware.js";

const dashBoardRouter = express.Router();

dashBoardRouter.use(authMiddleware, authorizationMiddleware)

dashBoardRouter.get('/stats', getDashboardStatsHandler);

export default dashBoardRouter;