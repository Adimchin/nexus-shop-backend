import { db } from "../db.js";

const getCategories = async () => {
   const sql = `
   SELECT category, COUNT(category)
   FROM products
   GROUP BY category
   `;

    try {
  const result = await db.query(sql);

  return { categories: result.rows };

  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return {
        error: {
          message: err.message,
        },
      };
    }

    console.log("An error occured in the database");
    return {
      error: {
        message: "An error occured in the database",
      },
    };
  }
}
const deleteCategory = async (category: string) => {
   const sql = `
   DELETE FROM products 
   WHERE category = $1
   `;

    try {
  const result = await db.query(sql, [category]);
  return {status: 'success'}
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return {
        error: {
          message: err.message,
        },
      };
    }

    console.log("An error occured in the database");
    return {
      error: {
        message: "An error occured in the database",
      },
    };
  }
}

export {getCategories, deleteCategory}