import { db } from "../db.js";

const getProducts = async (
  search: string,
  sort: string,
  category_id: string,
  offset: string,
  featured: string,
  limit: string
) => {
  let sql = "SELECT *, c.id AS category_id,  c.name AS category, COUNT(*) OVER() FROM categories AS c INNER JOIN products AS p ON p.category_id = c.id WHERE TRUE ";


  const filterValues = [];
  if (category_id !== "All" && category_id) {
    filterValues.push(category_id);
  
    sql += `AND c.id = $${filterValues.length} `;
   
  }
if (featured === 'true' && featured) {
    filterValues.push(featured);

    sql += `AND p.featured = $${filterValues.length} `;
  
  }
  if (search && search.trim() !== "") {
    filterValues.push(`%${search.trim()}%`);

    sql += `AND p.name ILIKE ($${filterValues.length}) `;
   
  }

  if (sort === "newest-first") {
    sql += " ORDER BY p.created_at DESC ";
  }

  if (sort === "oldest-first") {
    sql += " ORDER BY p.created_at ASC ";
  }

  filterValues.push(limit)
  filterValues.push(offset);

  sql += `LIMIT $${filterValues.length - 1}  OFFSET $${filterValues.length}`;

  try {
    const result = await db.query(sql, filterValues);
    return { data: result.rows, count: result.rows[0]?.count || 0 };
  } catch (err) {
    if (err instanceof Error) {
      console.error(err.cause);
      console.error(err);
      return { error: { message: err.message } };
    }

    console.log("An error occured");
    return { error: { message: "An error occured" } };
  }
};

type Product = {
  name: string;
  description: string;
  category_id: string;
  price: number;
  image: string;
  stock: number;
  published: boolean;
  featured: boolean;
  discountedPrice?: number | undefined;
};

const addProduct = async (product: Product) => {
  let sql = `
  INSERT INTO products (name, description, category_id, price, image, stock, published, featured, discounted_price)
  VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
  RETURNING id;
  `;
  try {
    console.log("adding product...");
  
    const result = await db.query(sql, [
      product.name,
      product.description,
      product.category_id,
      product.price,
      product.image,
      product.stock,
      product.published,
      product.featured,
      product.discountedPrice,
    ]);
    console.log("product added");
    return { product: result.rows[0] };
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
};

const getProduct = async (id: string | string[]) => {
  const sql = `
SELECT *, categories.name AS category, categories.id AS category_id, categories.img_url AS category_img_url
FROM categories
INNER JOIN products
ON products.category_id = categories.id
Where products.id = $1
`;

  try {
    const result = await db.query(sql, [`${id}`]);

    if (result.rows.length === 0) {
      return {
        error: {
          message: "Product not found",
        },
      };
    }

    return { product: result.rows[0] };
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
};
const deleteProduct = async (id: string | string[]) => {
  const sql = `
  DELETE FROM products
  WHERE id = $1  
  RETURNING id, name;
  `;
  try {
    const result = await db.query(sql, [`${id}`]);

    return { product: result.rows[0] };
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
};

const updateProduct = async (id: string | string[], product: {
    name: string;
    description: string;
    category: string;
    price: number;
    image: string;
    stock: number;
    published: boolean;
    featured: boolean;
    discountedPrice?: number | undefined;
}) => {
  const sql = `
  UPDATE products
  SET name = $2, description = $3, category_id = $4, price = $5, image = $6, stock = $7, published = $8, featured = $9, discounted_price = $10
  WHERE id = $1
  RETURNING id, name;
  `;
  try {
    const result = await db.query(sql, [
      `${id}`,
      product.name,
      product.description,
      product.category,
      product.price,
      product.image,
      product.stock,
      product.published,
      product.featured,
      product.discountedPrice,
    ]);

    return { product: result.rows[0] };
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
};

const getRecentProducts = async (offset?: string, limit?: string) => {
  const sql = `
  SELECT * , c.name AS category, COUNT(*) OVER()
  FROM categories AS c
  INNER JOIN products AS p
  ON p.category_id = c.id
  WHERE p.created_at >= NOW() - INTERVAL '24 days'
  ORDER BY p.created_at DESC
  LIMIT $1 OFFSET $2
  
  `;
  try {
    const result = await db.query(sql, [limit, offset]);


    return { products: result.rows };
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
};

export { getProducts, addProduct, deleteProduct, getProduct, updateProduct, getRecentProducts };
