import { db } from "../db.js";

const getCategories = async (offset: string, limit: string) => {
   const sql = `
   SELECT *, COUNT(name) OVER() AS total_categories
   FROM (SELECT c.name , c.img_url, c.id, c.description, COUNT(c.name) AS category_total
   FROM categories AS c
   LEFT JOIN products 
   ON products.category_id = c.id
   GROUP BY c.name, c.img_url, c.id)
   LIMIT $1 OFFSET $2
   `;

    try {
  const result = await db.query(sql, [limit, offset]);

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
const deleteCategory = async (category_id: string) => {
   const sql = `
   DELETE FROM categories 
   WHERE id = $1
   `;

    try {
  const result = await db.query(sql, [category_id]);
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
const createCategory = async (body: {name: string, img_url: string, description: string}) => {
   const sql = `
  INSERT INTO categories(name, img_url, description)
  VALUES($1, $2, $3)
  RETURNING *
   `;

    try {
  const result = await db.query(sql, [body.name, body.img_url, body.description]);
  return {category: result.rows[0]}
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

const getCategoryByName = async (name: string) => {
   const sql = `
 SELECT *
 FROM categories
 WHERE name = $1
   `;

    try {
  const result = await db.query(sql, [name]);
  return {category: result.rows[0]}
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
const getCategoryById = async (id: string) => {
   const sql = `
 SELECT *
 FROM categories
 WHERE id = $1
   `;

    try {
  const result = await db.query(sql, [id]);
  return {category: result.rows[0]}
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

const updateCategory = async (id: string, body: {name: string, img_url: string, description: string}) => {
   const sql = `
  UPDATE categories
  SET name = $1, img_url = $2, description = $3
  WHERE id = $4
  RETURNING *
   `;

    try {
  const result = await db.query(sql, [body.name, body.img_url, body.description, id]);
  return {category: result.rows[0]}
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

export {getCategories, deleteCategory, createCategory, getCategoryByName, getCategoryById, updateCategory}