import express from "express"
import { createCategoryHandler, deleteCategoryHandler, getCategoriesHandler, getCategoryHandler, updateCategoryHandler } from "../controllers/categoryController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { authorizationMiddleware } from "../middlewares/authorizationMiddleware.js";

const categoryRouter = express.Router();

//public routes
categoryRouter.get('/', getCategoriesHandler);

// protected routes
categoryRouter.use(authMiddleware, authorizationMiddleware)

categoryRouter.post('/',createCategoryHandler);
categoryRouter.get('/:id', getCategoryHandler);
categoryRouter.put('/:id', updateCategoryHandler);
categoryRouter.delete('/:id', deleteCategoryHandler);

export default categoryRouter;