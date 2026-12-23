import express from "express";
import "dotenv/config";
import cookieParser from "cookie-parser";
import productRouter from "./routes/productRoutes.js";
import dashBoardRouter from "./routes/dashboardRoute.js";
import categoryRouter from "./routes/categoryRoute.js";
import authRouter from "./routes/authRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import cors from "cors";

const app = express();

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

//routes
app.use('/api/v1/products', productRouter);
app.use('/api/v1/dashboard', dashBoardRouter);
app.use('/api/v1/categories', categoryRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/cart', cartRouter);

const server = app.listen(5001, () => {
  console.log('listening on port 5001')
});