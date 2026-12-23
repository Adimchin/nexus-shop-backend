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
// CLIENT_URL is the deployed frontend origin; defaults to local Next.js dev.
app.use(cors({
  origin: process.env.CLIENT_URL ?? "http://localhost:3000",
  credentials: true,
}));

//routes
app.use('/api/v1/products', productRouter);
app.use('/api/v1/dashboard', dashBoardRouter);
app.use('/api/v1/categories', categoryRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/cart', cartRouter);

app.get("/", (_req, res) => {
  res.json({ status: "success", message: "Nexus Shop API is running" });
});

// Hosts (Render/Railway/etc.) inject PORT; 5001 is the local default.
const port = Number(process.env.PORT) || 5001;
app.listen(port, () => {
  console.log(`listening on port ${port}`);
});