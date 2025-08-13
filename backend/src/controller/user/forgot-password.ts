import crypto from "crypto";
import { FastifyReply, FastifyRequest } from "fastify";
import { hashPassword } from "../../lib/bcrypt";
import {
    momentBeforeAfter,
    momentCurrent,
    momentDateTimeUnix,
    useDefaultFormat,
} from "../../lib/moment";
import { User } from "../../modules/auth.module";
import {
    forgotPasswordChangeValidation,
    forgotPasswordEmailValidation,
} from "../../validation/user.schema";

export async function ForgotPasswordEmail(
  request: FastifyRequest<{ Body: forgotPasswordEmailValidation }>,
  reply: FastifyReply
) {
  try {
    const { email } = request.body;

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return reply.status(400).send({
        success: false,
        message: "Please provide a valid email address",
        statusCode: 400,
      });
    }

    // Check if user exists with email validation
    const existingUser = await User.findOne({
      "email.email": email,
      isDeleted: false,
    });

    if (!existingUser) {
      return reply.status(404).send({
        success: false,
        message: "User not found",
        statusCode: 404,
      });
    }

    if (!existingUser.email.isVerified) {
      return reply.status(409).send({
        success: false,
        message: "Please verify your email before requesting a password reset",
        statusCode: 409,
      });
    }

    await ResendOTP(
      {
        ...request,
        body: { email: existingUser.email.email },
      },
      reply
    );
  } catch (error: any) {
    console.error("Registration error:", error);

    // Handle duplicate key error (in case of race condition)
    if (error?.code === 11000) {
      return reply.status(409).send({
        success: false,
        message: "Email is already registered",
        statusCode: 409,
      });
    }

    return reply.status(500).send({
      success: false,
      message: "Internal server error during registration",
      statusCode: 500,
    });
  }
}

export async function ResendOTP(
  request: FastifyRequest<{ Body: forgotPasswordEmailValidation }>,
  reply: FastifyReply
) {
  try {
    const { email } = request.body;

    // Check if user exists with email validation
    const existingUser = await User.findOne({
      "email.email": email,
      isDeleted: false,
    });

    if (!existingUser) {
      return reply.status(404).send({
        success: false,
        message: "User not found",
        statusCode: 404,
      });
    }

    if (!existingUser.email.isVerified) {
      return reply.status(409).send({
        success: false,
        message: "Please verify your email before requesting a password reset",
        statusCode: 409,
      });
    }

    // duration for 10 minutes
    const duration10Minutes = momentBeforeAfter({
      type: "after",
      duration: 10,
      durationType: "minute",
      format: useDefaultFormat,
    });

    const convertUnix = momentDateTimeUnix(duration10Minutes, useDefaultFormat);

    // Generate a new OTP
    const otp = crypto.randomBytes(3).toString("hex").toUpperCase();
    if (!otp) {
      return reply.status(500).send({
        success: false,
        message: "Failed to generate OTP",
        statusCode: 500,
      });
    }
    console.log("Generated OTP:", otp);

    const updateUserData = await User.findOneAndUpdate(
      {
        "email.email": email.toLowerCase(),
        isDeleted: false,
      },
      {
        $set: {
          "otp.otp": otp,
          "otp.exp": convertUnix,
        },
      },
      {
        new: true,
      }
    );

    if (!updateUserData?.isModified) {
      return reply.status(500).send({
        success: false,
        message: "Failed to update user OTP",
        statusCode: 500,
      });
    }

    // TODO: Send verification email
    // await sendVerificationEmail(user.email, user.verificationToken);
    return reply.status(200).send({
      success: true,
      message: "Verification email resent successfully",
      statusCode: 200,
    });
  } catch (error) {
    console.error("Resend verification error:", error);
    return reply.status(500).send({
      success: false,
      message: "Internal server error while resending verification email",
      statusCode: 500,
    });
  }
}

export async function ForgotChangePassword(
  request: FastifyRequest<{
    Body: forgotPasswordChangeValidation;
  }>,
  reply: FastifyReply
) {
  try {
    const { email, otp, password } = request.body;

    // Check if user exists with email validation
    const existingUser = await User.findOne({
      "email.email": email,
      isDeleted: false,
    });

    if (!existingUser) {
      return reply.status(404).send({
        success: false,
        message: "User not found",
        statusCode: 404,
      });
    }

    if (!existingUser.email.isVerified) {
      return reply.status(409).send({
        success: false,
        message: "Please verify your email before requesting a password reset",
        statusCode: 409,
      });
    }

    // Check if OTP is valid
    const getVerifiedCode: any = existingUser.otp;
    if (!getVerifiedCode || !getVerifiedCode.otp) {
      return reply.status(400).send({
        success: false,
        message: "OTP is not set or has already been used",
        statusCode: 400,
      });
    }

    if (getVerifiedCode.otp !== otp) {
      return reply.status(400).send({
        success: false,
        message: "Invalid OTP",
        statusCode: 400,
      });
    }

    // Check if OTP has expired
    const currentUnix = momentDateTimeUnix(momentCurrent(), useDefaultFormat);
    if (getVerifiedCode.exp < currentUnix) {
      return reply.status(400).send({
        success: false,
        message: "OTP has expired",
        statusCode: 400,
      });
    }

    // Hash the new password
    const hashedPassword = await hashPassword(password);
    existingUser.password = hashedPassword;
    existingUser.otp.otp = null;
    existingUser.otp.exp = null;

    const result = await existingUser.save();
    if (result) {
      return reply.status(200).send({
        success: true,
        message: "Password changed successfully",
        statusCode: 200,
      });
    }

    return reply.status(500).send({
      success: false,
      message: "Failed to change password",
      statusCode: 500,
    });
  } catch (error) {
    console.error("Forgot change password error:", error);
    return reply.status(500).send({
      success: false,
      message: "Internal server error during password change",
      statusCode: 500,
    });
  }
}
