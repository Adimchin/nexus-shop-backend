import type { Request, Response } from "express";
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategoryByName,
} from "../db/queries/categoryQueries.js";

const getCategoriesHandler = async (req: Request, res: Response) => {
  const { offset, limit } = req.query;

  const { categories, error } = await getCategories(String(offset ?? 0), String(limit ?? 5));

  if (error) {
    res.status(500).json({
      error: error,
    });
    return;
  }

  res.json({
    status: "success",
    data: categories,
    count: categories?.[0]?.total_categories ?? 0,
    message: "successfully fetched categories",
  });
};

const deleteCategoryHandler = async (req: Request, res: Response) => {
  const { category } = req.params;

  const { error } = await deleteCategory(String(category));

  if (error) {
    res.status(500).json({
      error: error,
    });
    return;
  }

  res.json({
    status: "success",
    message: "successfully deleted category",
  });
};

const createCategoryHandler = async (req: Request, res: Response) => {
  const body = req.body;
  // check if category exists
  const { error, category } = await getCategoryByName(body.name);
  if (error) {
    res.status(500).json({
      error: error,
    });
    return;
  }

  if (category) {
    res.status(400).json({
      error: {message: 'category already exists'},
    });
    return;
  }
  // create new category
  const { category: newCategory, error: newCategoryError } =
    await createCategory(body);

  if (newCategoryError) {
    res.status(500).json({
      error: newCategoryError,
    });
    return;
  }

  res.json({
    status: 'success',
    data: newCategory,
    message: 'successfully created category'
  })
};
export { getCategoriesHandler, deleteCategoryHandler, createCategoryHandler };
