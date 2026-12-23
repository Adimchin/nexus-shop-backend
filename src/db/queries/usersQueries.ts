import { db } from "../db.js";

const checkUserRegistered = async (email: string) => {
  const sql = `
    SELECT * 
    FROM users
    WHERE email = $1
    `;

  try {
    const result = await db.query(sql, [email]);

    return { user: result.rows[0] };
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return {
        error: {
          message: err.message,
        },
      };
    }
    console.log("An error occured on the database");
    return {
      error: {
        message: "An error occured on the database",
      },
    };
  }
};
const createUser = async (
  body: { fullName: string; email: string },
  hashedPassword: string,
) => {
  const sql = `
   INSERT INTO users (name, email, password, country)
   VALUES ($1, $2, $3, $4)
   RETURNING name, id, email
    `;

  try {
    const result = await db.query(sql, [
      body.fullName,
      body.email,
      hashedPassword,
      "USA",
    ]);

    return { user: result.rows[0] };
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return {
        error: {
          message: err.message,
        },
      };
    }
    console.log("An error occured on the database");
    return {
      error: {
        message: "An error occured on the database",
      },
    };
  }
};

const getVerifiedUserByEmail = async (email: string) => {
  const sql = `
  SELECT *
  FROM users
  WHERE is_verified AND email = $1
    `;

  try {
    const result = await db.query(sql, [email]);

    return { user: result.rows[0] };
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return {
        error: {
          message: err.message,
        },
      };
    }
    console.log("An error occured on the database");
    return {
      error: {
        message: "An error occured on the database",
      },
    };
  }
};

const getVerifiedUserById = async (id: string) => {
  const sql = `
  SELECT *
  FROM users
  WHERE is_verified AND id = $1
    `;

  try {
    const result = await db.query(sql, [id]);

    return { user: result.rows[0] };
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return {
        error: {
          message: err.message,
        },
      };
    }
    console.log("An error occured on the database");
    return {
      error: {
        message: "An error occured on the database",
      },
    };
  }
};
export { checkUserRegistered, createUser, getVerifiedUserByEmail, getVerifiedUserById };
