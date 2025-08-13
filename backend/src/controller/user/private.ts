import { FastifyReply, FastifyRequest } from "fastify";
import { comparePassword, hashPassword } from "../../lib/bcrypt";
import { User } from "../../modules/auth.module";
import {
  changePasswordSchema,
  changePasswordValidation,
} from "../../validation/user.schema";

export async function GetProfile(request: FastifyRequest, reply: FastifyReply) {
  const existingUser = await User.findOne({
    "email.email": request.user?.email,
    "email.isVerified": true,
    isDeleted: false,
  }).select({
    password: 0,
    _id: 0,
    tempId: 0,
    lastLogin: 0,
    isActive: 0,
    isDeleted: 0,
    roles: 0,
    createdAt: 0,
    updatedAt: 0,
    deletedAt: 0,
    __v: 0,
    "email.verifiedCode": 0,
    "email._id": 0,
    otp: 0,
  });

  if (!existingUser) {
    return reply.status(404).send({
      success: false,
      message: "User not found",
      statusCode: 404,
    });
  }

  return reply.status(200).send({
    success: true,
    message: "Profile fetch successfully",
    statusCode: 200,
    data: existingUser,
  });
}

export async function GetLoginHistory(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const existingUser = await User.aggregate([
      {
        $match: {
          "email.email": request.user?.email,
          "email.isVerified": true,
          isDeleted: false,
        },
      },
      { $project: { lastLogin: 1 } },
      { $unwind: "$lastLogin" },
      { $sort: { "lastLogin.loginDateTime": -1 } },
      {
        $group: {
          _id: null,
          list: { $push: "$lastLogin" },
          total: { $sum: 1 },
          active: {
            $sum: {
              $cond: [{ $eq: ["$lastLogin.isCurrentSession", true] }, 1, 0],
            },
          },
          inactive: {
            $sum: {
              $cond: [{ $eq: ["$lastLogin.isCurrentSession", false] }, 1, 0],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          total: 1,
          active: 1,
          inactive: 1,
          list: 1,
        },
      },
    ]);

    if (!existingUser) {
      return reply.status(404).send({
        success: false,
        message: "User not found",
        statusCode: 404,
      });
    }

    return reply.status(200).send({
      success: true,
      message: "Profile fetch successfully",
      statusCode: 200,
      data: existingUser?.[0],
    });
  } catch (error: any) {
    console.log("Login History Error:", error);

    if (error.name === "ValidationError") {
      const validationErrors = Object.values(error.errors).map(
        (err: any) => err.message
      );
      return reply.status(400).send({
        success: false,
        message: "Validation error",
        errors: validationErrors,
        statusCode: 400,
      });
    }

    return reply.status(500).send({
      success: false,
      message: "Internal server error while changing password",
      statusCode: 500,
    });
  }
}

export async function ChangePassword(
  request: FastifyRequest<{ Body: changePasswordValidation }>,
  reply: FastifyReply
) {
  try {
    // 1. Auth check
    if (!request.user?.email) {
      return reply.status(401).send({
        success: false,
        message: "Authentication required",
        statusCode: 401,
      });
    }

    // 2. Validate input
    const { oldPassword, newPassword } = await changePasswordSchema.validate(
      request.body,
      { abortEarly: false, stripUnknown: true }
    );

    // 3. Find user
    const existingUser = await User.findOne({
      "email.email": request.user.email,
      "email.isVerified": true,
      isDeleted: false,
    });

    if (!existingUser) {
      return reply.status(404).send({
        success: false,
        message: "User not found",
        statusCode: 404,
      });
    }

    // 4. Compare old password
    const isPasswordValid = await comparePassword(
      oldPassword,
      existingUser.password
    );

    if (!isPasswordValid) {
      return reply.status(400).send({
        success: false,
        message: "Old password is incorrect",
        statusCode: 400,
      });
    }

    // 5. Hash new password
    const hashedPassword = await hashPassword(newPassword);
    existingUser.password = hashedPassword;

    // 6. Save updated user
    await existingUser.save();

    return reply.status(200).send({
      success: true,
      message: "Password changed successfully",
      statusCode: 200,
    });
  } catch (error: any) {
    console.log("ChangePassword Error:", error);

    if (error.name === "ValidationError") {
      const validationErrors = Object.values(error.errors).map(
        (err: any) => err.message
      );
      return reply.status(400).send({
        success: false,
        message: "Validation error",
        errors: validationErrors,
        statusCode: 400,
      });
    }

    return reply.status(500).send({
      success: false,
      message: "Internal server error while changing password",
      statusCode: 500,
    });
  }
}
