import express from "express";
import { getProductsHandler, addProductHandler, deleteProductHandler, updateProductHandler, getProductHandler, getRecentProductsHandler } from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.get('/' , getProductsHandler);
productRouter.get('/recent' , getRecentProductsHandler);
productRouter.get('/:id' , getProductHandler);
productRouter.post('/add' , addProductHandler);
productRouter.delete('/:id' , deleteProductHandler);
productRouter.put('/:id' , updateProductHandler);

export default productRouter;  