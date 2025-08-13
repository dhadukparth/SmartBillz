import bcrypt from "bcrypt";
import { FastifyReply, FastifyRequest } from "fastify";
import geoip from "geoip-lite";
import { signToken } from "../../lib/jwt";
import {
  momentCurrent,
  momentDateTimeUnix,
  useDefaultFormat,
} from "../../lib/moment";
import { ILastLogin, User } from "../../modules/auth.module";
import { generateRefId } from "../../utils";
import { LoginUserValidation } from "../../validation/user.schema";

export async function Login(
  request: FastifyRequest<{ Body: LoginUserValidation }>,
  reply: FastifyReply
) {
  try {
    const { email, password, deviceName, deviceType } = request.body;
    const clientIP = request.ip;
    console.log(generateRefId());
    

    const geo = geoip.lookup(clientIP);
    const location = geo ? `${geo.city}, ${geo.country}` : "Unknown";

    const user = await User.findOne({
      "email.email": email.toLowerCase(),
      isDeleted: false,
    });

    // Check if user exists with email validation
    if (!user) {
      return reply.status(401).send({
        success: false,
        message: "Invalid your email address",
        statusCode: 401,
      });
    }

    // Check if email is verified
    if (!user.email.isVerified) {
      return reply.status(403).send({
        success: false,
        message: "Please verify your email before logging in",
        statusCode: 403,
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return reply.status(403).send({
        success: false,
        message: "Your account has been deactivated. Please contact support",
        statusCode: 403,
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return reply.status(401).send({
        success: false,
        message: "Invalid your password",
        statusCode: 401,
      });
    }

    // Mark all previous sessions as inactive
    user.lastLogin.forEach((login) => {
      login.isCurrentSession = false;
    });

    const currentDateTime = momentCurrent();
    const convertUnix = momentDateTimeUnix(currentDateTime, useDefaultFormat);

    // Create new login session
    const newLoginSession: ILastLogin = {
      deviceName: deviceName || "Unknown Device",
      deviceType: deviceType || "Unknown",
      location,
      ipAddress: clientIP,
      loginDateTime: convertUnix,
      isCurrentSession: true,
    };

    user.lastLogin.push(newLoginSession);
    await user.save();

    // Generate JWT tokens
    const tokenPayload = {
      id: user.tempId,
      email: user.email.email,
      roles: user.roles,
    };

    const accessToken = await signToken(tokenPayload, {
      expiresIn: "7d",
    });


    const refreshToken = await signToken(
      { userId: user.tempId },
      {
        expiresIn: "30d",
      }
    );

    // Prepare response data
    const responseData = {
      success: true,
      message: "Login successful",
      data: {
        token: accessToken,
        refreshToken,
      },
    };

    return reply.status(200).send(responseData);
  } catch (error) {
    console.error("Login error:", error);

    return reply.status(500).send({
      success: false,
      message: "Internal server error",
      error:
        process.env.NODE_ENV === "development"
          ? (error as Error).message
          : undefined,
      statusCode: 500,
    });
  }
}
