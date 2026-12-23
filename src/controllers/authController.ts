import type { Request, Response } from "express";
import {
  checkUserRegistered,
  getVerifiedUserByEmail,
  getVerifiedUserById,
} from "../db/queries/usersQueries.js";
import {
  storeVerificationCode,
  getVerificationRecord,
  updateVerificationRecord,
  updateUserEmailVerificationStatus,
} from "../db/queries/email_verification_queries.js";
import bcrypt from "bcrypt";
import { createUser, getPasswordHashByEmail } from "../db/queries/usersQueries.js";
import {
  generateCode,
  sendVerificationEmail,
} from "../utils/emailVerification.js";
import "dotenv/config";
import { generateAuthTokenAndCookie } from "../utils/generateAuthToken.js";

const signupHandler = async (req: Request, res: Response) => {
  const body = req.body;

  //check if user exists
  const { error, user } = await checkUserRegistered(body.email);

  if (error) {
    res.status(500).json({
      error,
    });
    return;
  }

  // if user exists
  if (user) {
    // check if user is verified
    const { user: verifiedUser, error: verifiedUserError } =
      await getVerifiedUserByEmail(body.email);

    if (verifiedUserError) {
      return res.status(500).json({
        error: verifiedUserError,
      });
    }

    if (verifiedUser) {
      res.status(409).json({
        error: {
          message: "user already exists, please login",
        },
      });
      return;
    }

    // if user is not verified
    // check if user verification record exists
    const { error, record } = await getVerificationRecord(user.id);
    if (error) {
      res.status(404).json({
        error,
      });
      return;
    }

    if (record) {

      // if verification record exists
      // generate code
      const verificationCode = generateCode();
      const hashedCode = await bcrypt.hash(verificationCode.toString(), 10);

      // update verification record
      const { error: updateError } = await updateVerificationRecord(
        user.id,
        hashedCode,
      );
      if (updateError) {
        res.status(500).json({
          error: updateError,
        });
        return;
      }

      // send verification email

      const { error: verificationCodeError } = await sendVerificationEmail(
        user.email,
        verificationCode,
      );

      if (verificationCodeError) {
        return res.status(500).json({
          error: { message: "verification code failed to send" },
        });
      }

      res.json({
        status: "success",
        data: user,
        message:
          "already registered please check your email for verification code",
      });
      return;
    }

    // if user does not exist
    // generate and store verification code
    const verificationCode = generateCode();
    const hashedCode = await bcrypt.hash(verificationCode.toString(), 10);

    // send verification email
    const { error: verificationCodeError } = await storeVerificationCode(
      user.id,
      hashedCode,
    );

    if (verificationCodeError) {
      return res.status(500).json({
        error: verificationCodeError,
      });
    }

    return res.status(404).json({
      message:
        "user already exists but not verified, please check your email for verification code",
    });
  }

  // hash password
  const hashedPassword = await bcrypt.hash(body.password, 10);

  // create user
  const { user: createdUser, error: createUserError } = await createUser(
    req.body,
    hashedPassword,
  );

  if (createUserError) {
    return res.status(500).json({
      error: createUserError,
    });
  }

  // generate and store verification code
  const verificationCode = generateCode();
  const hashedCode = await bcrypt.hash(verificationCode.toString(), 10);
  const { error: verificationCodeError } = await storeVerificationCode(
    createdUser.id,
    hashedCode,
  );
  if (verificationCodeError) {
    return res.status(500).json({
      error: verificationCodeError,
    });
  }

  // send verification email
  const { error: emailError } = await sendVerificationEmail(
    createdUser.email,
    verificationCode,
  );
  if (emailError) {
    return res.status(500).json({
      error: emailError,
    });
  }

  res.json({
    status: "success",
    data: createdUser,
    message: "user created successfully",
  });
};

const resendEmailHandler = async (req: Request, res: Response) => {
  const body = req.body;

  //check if user exists
  const { error, user } = await checkUserRegistered(body.email);

  if (error) {
    res.status(500).json({
      error,
    });
    return;
  }

  if (!user) {
    res.status(404).json({
      error: {
        message: "user not found, please signup",
      },
    });
    return;
  }

  // check if user has email_verfication_record

  const { error: verificationRecordError, record } =
    await getVerificationRecord(user.id);

  if (verificationRecordError) {
    res.status(500).json({
      error,
    });
    return;
  }

  if (!record) {
    res.status(404).json({
      error: {
        message: "verification record not found, please signup",
      },
    });
    return;
  }

  // generate new verification code
  const verificationCode = generateCode();

  const hashedCode = await bcrypt.hash(verificationCode.toString(), 10);

  // update verification record
  const { error: updateError } = await updateVerificationRecord(
    user.id,
   hashedCode,
  );

  if (updateError) {
    res.status(500).json({
      error: updateError,
    });
    return;
  }

  // send verification email
  const { error: emailError } = await sendVerificationEmail(
    user.email,
    verificationCode,
  );
  if (emailError) {
    return res.status(500).json({
      error: emailError,
    });
  }

  res.json({
    status: "success",
    message: "verification code resent successfully, please check your email",
  });
};

const verifyEmailCode = async (req: Request, res: Response) => {
  const body = req.body;

  //check if user exists
  const { error, user } = await checkUserRegistered(body.email);

  if (error) {
    res.status(500).json({
      error,
    });
    return;
  }

  if (!user) {
    res.status(404).json({
      error: {
        message: "user not found, please signup",
      },
    });
    return;
  }

  // check if user has email_verfication_record

  const { error: verificationRecordError, record } =
    await getVerificationRecord(user.id);

  if (verificationRecordError) {
    res.status(500).json({
      error,
    });
    return;
  };

  if (!record) {
    res.status(404).json({
      error: {
        message: "verification record not found, please signup",
      },
    });
    return;
  };

  // check if code is expired
  if (record.expires_in < new Date()) {
    res.status(400).json({
      error: {
        message: "verification code has expired",
      },
    });
    return;
  }

  // compare the code with the hashed code in the record
  const isCodeValid = await bcrypt.compare(
    body.code.toString(),
    record.code_hash,
  );

  if (!isCodeValid) {
    res.status(400).json({
      error: {
        message: "invalid verification code",
      },
    });
    return;
  }

  // update user email verification status
  const { error: updateError } = await updateUserEmailVerificationStatus(
    user.id,
  );

  if (updateError) {
    res.status(500).json({
      error: updateError,
    });
    return;
  }

  res.json({
    status: "success",
    message: "email verified successfully",
  });
};

const login = async (req: Request, res: Response) => {
  const body = req.body;

  //check if user exists
  const { error, user } = await checkUserRegistered(body.email);

  if (error) {
    res.status(500).json({
      error,
    });
    return;
  }

  if (!user) {
    res.status(404).json({
      error: {
        message: "user not found, please signup",
      },
    });
    return;
  }

  // check if user is verified
  const {error: userVerifiedError, user: verifiedUser} = await getVerifiedUserById(user.id);

  if(userVerifiedError){
    return res.status(500).json(
      {
        error: 'An unexpexted error occured'
      }
    )
  };

  if(!verifiedUser){
    return res.status(400).json({
      error: {
        message: "user is not verified, please go to signup",
      },
    });
  }

  // compare password with hashed password in the database
  const { passwordHash, error: passwordError } = await getPasswordHashByEmail(body.email);

  if (passwordError || !passwordHash) {
    return res.status(500).json({
      error: { message: "An unexpected error occured" },
    });
  }

  const isPasswordValid = await bcrypt.compare(body.password, passwordHash);

  if (!isPasswordValid) {
    res.status(400).json({
      error: {
        message: "invalid email or password",
      },
    });
    return;
  }

  //generate jwt token
  const token = generateAuthTokenAndCookie(user.id, res, body.remember);

  // The token is returned so the Next.js server action can store it in an
  // httpOnly cookie. Never log it.
  res.json({
    status: "success",
    message: "user logged in successfully",
    token,
    remember: body.remember
  });
}

 const getUserHandler =  async (req: Request, res: Response) => {
  const user = req.user;

  // check if user is defined

  if (!user) {
    res.status(401).json({
      error: {
        message: "user is not authorized",
      },
    });
    return;
  }


  res.json({
    status: 'success',
    data: user,
    message: 'user is logged in and verified'
  })
 }

 const getAdminUserHandler =  async (req: Request, res: Response) => {
  const user = req.user;

  // check if user is defined

  if (!user) {
    res.status(401).json({
      error: {
        message: "user is not authorized",
      },
    });
    return;
  }


  res.json({
    status: 'success',
    data: user,
    message: 'user is logged in and authorized'
  })
 }

const logout = async (_req: Request, res: Response) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });
  res.json({
    status: "success",
    message: "user logged out successfully",
  });
};

export { signupHandler, resendEmailHandler, verifyEmailCode, login, logout, getUserHandler, getAdminUserHandler };
