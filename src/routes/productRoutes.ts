import express from "express";
import { getProductsHandler, addProductHandler, deleteProductHandler, updateProductHandler, getProductHandler, getRecentProductsHandler } from "../controllers/productController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { authorizationMiddleware } from "../middlewares/authorizationMiddleware.js";

const productRouter = express.Router();

// public routes
productRouter.get('/' , getProductsHandler);
productRouter.get('/recent' , getRecentProductsHandler);

// protected routes
productRouter.use(authMiddleware, authorizationMiddleware);

productRouter.get('/:id' , getProductHandler);
productRouter.post('/add' , addProductHandler);
productRouter.delete('/:id' , deleteProductHandler);
productRouter.put('/:id' , updateProductHandler);

export default productRouter;  