import type { Request, Response } from "express";
import { deleteCategory, getCategories } from "../db/queries/categoryQueries.js";

const getCategoriesHandler = async (req: Request, res: Response) => {
  const {categories, error} = await getCategories();

  if(error){
    res.status(500).json({
      error: error
    });
    return
  }

  res.json({
    status: 'success',
    data: categories,
    message: 'successfully fetched categories'
  })
}

const deleteCategoryHandler = async (req: Request, res: Response) => {
  const {category} = req.params;

  const {error} = await deleteCategory(String(category));

  if(error){
    res.status(500).json({
      error: error
    });
    return
  }

  res.json({
    status: 'success',
    message: 'successfully deleted category'
  })
}
export {getCategoriesHandler, deleteCategoryHandler}