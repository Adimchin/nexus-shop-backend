import express from "express"
import { deleteCategoryHandler, getCategoriesHandler } from "../controllers/categoryController.js";

const categoryRouter = express.Router();

categoryRouter.get('/', getCategoriesHandler);
categoryRouter.delete('/:category', deleteCategoryHandler);

export default categoryRouter;