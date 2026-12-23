import { db } from "../db.js";

// Columns that are safe to send back to the client. Never SELECT * from
// users: that includes the password hash.
const SAFE_USER_COLUMNS = "id, name, email, country, role, is_verified, created_at, updated_at";

const checkUserRegistered = async (email: string) => {
  const sql = `
    SELECT ${SAFE_USER_COLUMNS}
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
  SELECT ${SAFE_USER_COLUMNS}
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
  SELECT ${SAFE_USER_COLUMNS}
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
// Internal only: login needs the hash to compare passwords. Never return
// the result of this query in a response.
const getPasswordHashByEmail = async (email: string) => {
  try {
    const result = await db.query(
      `SELECT password FROM users WHERE email = $1`,
      [email],
    );
    return { passwordHash: result.rows[0]?.password as string | undefined };
  } catch (err) {
    console.error(err);
    return {
      error: {
        message: err instanceof Error ? err.message : "An error occured on the database",
      },
    };
  }
};

export { checkUserRegistered, createUser, getVerifiedUserByEmail, getVerifiedUserById, getPasswordHashByEmail };
