import crypto from "crypto";
import { FastifyReply, FastifyRequest } from "fastify";
import geoip from "geoip-lite";
import { v4 as uuidv4 } from "uuid";
import { hashPassword } from "../../lib/bcrypt";
import {
  momentBeforeAfter,
  momentCurrent,
  momentDateTimeUnix,
  useDefaultFormat,
} from "../../lib/moment";
import { User } from "../../modules/auth.module";
import { generateRefId } from "../../utils";
import {
  RegisterUserValidation,
  ResendVerifyAccountValidation,
  VerifyAccountValidation,
} from "../../validation/user.schema";

export async function Register(
  request: FastifyRequest<{ Body: RegisterUserValidation }>,
  reply: FastifyReply
) {
  try {
    const { firstName, lastName, email, password, deviceName, deviceType } =
      request.body;

    // Check if user exists with email validation
    const existingUser = await User.findOne({
      "email.email": email.toLowerCase(),
      isDeleted: false,
    });

    if (existingUser) {
      return reply.status(409).send({
        success: false,
        message: "Sorry, this email is already registered",
        statusCode: 409,
      });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Generate temporary ID
    const tempId = uuidv4();

    // Get client IP and location (you might need to implement location detection)
    const ipAddress = request.ip || request.socket.remoteAddress || "unknown";
    const geo = geoip.lookup(ipAddress);
    const location = geo ? `${geo.city}, ${geo.country}` : "Unknown";

    const currentDateTime = momentCurrent();
    const convertUnix = momentDateTimeUnix(currentDateTime, useDefaultFormat);

    // Create new user object
    const newUser = new User({
      tempId,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: {
        email: email.toLowerCase().trim(),
        isVerified: false,
        otp: null,
      },
      password: hashedPassword,
      isActive: true,
      isDeleted: false,
      refId: generateRefId(),
      roles: 2, // Default role: User
      createdAt: convertUnix,
      updatedAt: convertUnix,
      deletedAt: null,
      lastLogin: [
        {
          deviceName: deviceName,
          deviceType: deviceType,
          location,
          ipAddress,
          loginDateTime: convertUnix,
          isCurrentSession: true,
        },
      ],
    });

    // Save user to database
    const savedUser = await newUser.save();

    // TODO: Send verification email
    if (savedUser) {
      return reply.status(201).send({
        success: true,
        message:
          "User registered successfully. Please check your email to verify your account.",
        statusCode: 201,
      });
    }
    return reply.status(500).send({
      success: false,
      message: "Sorry, something went wrong during registration",
      statusCode: 500,
    });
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

export async function ResendVerifyAccount(
  request: FastifyRequest<{ Body: ResendVerifyAccountValidation }>,
  reply: FastifyReply
) {
  try {
    const { email } = request.body;

    // Check if user exists with email validation
    const user = await User.findOne({
      "email.email": email,
      isDeleted: false,
    });

    if (!user) {
      return reply.status(404).send({
        success: false,
        message: "User not found",
        statusCode: 404,
      });
    }

    if (user.email.isVerified) {
      return reply.status(400).send({
        success: false,
        message: "Email is already verified",
        statusCode: 400,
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
    const generateRandomKey = crypto
      .randomBytes(25)
      .toString("hex")
      .toUpperCase();

    const jsonString = JSON.stringify({
      key: generateRandomKey,
      exp: convertUnix,
    });

    user.email.isVerified = false;
    user.email.verifiedCode = btoa(jsonString); // OTP valid for 15 minutes

    await user.save();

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

export async function VerifyEmail(
  request: FastifyRequest<{ Body: VerifyAccountValidation }>,
  reply: FastifyReply
) {
  try {
    const { email, codeKey } = request.body;

    const user = await User.findOne({
      "email.email": email,
      isDeleted: false,
    });

    if (!user) {
      return reply.status(400).send({
        success: false,
        message: "User not found",
        statusCode: 400,
      });
    }

    if (user.email.isVerified) {
      return reply.status(400).send({
        success: false,
        message: "Email is already verified",
        statusCode: 400,
      });
    }

    // Check if the verification code is provided
    if (!codeKey) {
      return reply.status(400).send({
        success: false,
        message: "Verification code is required",
        statusCode: 400,
      });
    }

    // Parse the verifiedCode to get the expiration time and OTP
    let getClientVerifiedCode: { exp: number; otp: string };
    try {
      const convertJsonParse = atob(codeKey);
      getClientVerifiedCode = JSON.parse(convertJsonParse);
    } catch {
      return reply.status(400).send({
        success: false,
        message: "Invalid verification code format.",
        statusCode: 400,
      });
    }

    const currentUnix = momentDateTimeUnix(momentCurrent(), useDefaultFormat);

    if (getClientVerifiedCode.exp < currentUnix) {
      return reply.status(400).send({
        success: false,
        message: "Verification code has expired.",
        statusCode: 400,
      });
    }

    // Update user verification status
    user.email.isVerified = true;
    user.email.verifiedCode = null;

    await user.save();

    return reply.status(200).send({
      success: true,
      message: "Email verified successfully",
      statusCode: 200,
    });
  } catch (error) {
    console.error("Email verification error:", error);
    return reply.status(500).send({
      success: false,
      message: "Internal server error during email verification",
      statusCode: 500,
    });
  }
}
