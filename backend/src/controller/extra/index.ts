import { FastifyReply, FastifyRequest } from "fastify";
import { momentCurrent, momentDateTimeUnix, useDefaultFormat } from "../../lib/moment";
import { User } from "../../modules/auth.module";
import { Bill } from "../../modules/bills.module";
import { Report } from "../../modules/report.module";
import { createReportSchema, CreateReportValidation } from "../../validation/report.schema";

export async function GetDashboard(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    if (!request.user?.email) {
      return reply.status(401).send({
        success: false,
        message: "Authentication required",
        statusCode: 401,
      });
    }

    const existingUser = await User.findOne({
      "email.email": request.user.email,
      "email.isVerified": true,
      isDeleted: false,
    });

    if (!existingUser) {
      return reply.status(404).send({
        success: false,
        message: "Sorry, This user not found",
        statusCode: 404,
      });
    }

    const pipeline: any = [
      {
        $match: {
          deletedAt: null,
        },
      },
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: null,
                totalCredit: {
                  $sum: {
                    $cond: [{ $eq: ["$paymentType", "credit"] }, "$amount", 0],
                  },
                },
                totalDebit: {
                  $sum: {
                    $cond: [{ $eq: ["$paymentType", "debit"] }, "$amount", 0],
                  },
                },
              },
            },
            {
              $addFields: {
                totalBalance: { $subtract: ["$totalCredit", "$totalDebit"] },
              },
            },
            {
              $project: {
                _id: 0,
                totalCredit: 1,
                totalDebit: 1,
                totalBalance: 1,
              },
            },
          ],
          recentTransactions: [
            {
              $sort: { createdAt: -1 },
            },
            {
              $limit: 5,
            },
            {
              $project: {
                _id: 0,
                title: 1,
                amount: 1,
                paymentType: 1,
                date: 1,
                billId: 1,
                category: 1,
                status: 1,
              },
            },
          ],
        },
      },
    ];

    const fetchDashboard = await Bill.aggregate(pipeline);
    return reply.status(200).send({
      success: true,
      message: "Bill fetch successfully",
      statusCode: 200,
      data: {
        totals: fetchDashboard?.[0]?.totals?.[0],
        recentTransactions: fetchDashboard?.[0]?.recentTransactions,
      },
    });
  } catch (error: any) {
    console.log(error);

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

    if (error?.code === 11000) {
      return reply.status(409).send({
        success: false,
        message: "Duplicate entry detected",
        statusCode: 409,
      });
    }

    if (error.name === "CastError") {
      return reply.status(400).send({
        success: false,
        message: "Invalid data format",
        statusCode: 400,
      });
    }

    return reply.status(500).send({
      success: false,
      message: "Internal server error while creating bill",
      statusCode: 500,
    });
  }
}

export async function CreateReport(
  request: FastifyRequest<{ Body: CreateReportValidation }>,
  reply: FastifyReply
) {
  try {
    if (!request.user?.email) {
      return reply.status(401).send({
        success: false,
        message: "Authentication required",
        statusCode: 401,
      });
    }

    const existingUser = await User.findOne({
      "email.email": request.user.email,
      "email.isVerified": true,
      isDeleted: false,
    });

    if (!existingUser) {
      return reply.status(404).send({
        success: false,
        message: "Sorry, This user not found",
        statusCode: 404,
      });
    }

    const now = momentCurrent();
    const nowUnix = momentDateTimeUnix(now, useDefaultFormat);

    const validatedData = await createReportSchema.validate(request.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    const report = new Report({
      ...validatedData,
      userId: existingUser._id,
      createdAt: nowUnix,
      updatedAt: nowUnix,
    });

    const savedReport = await report.save();
    return reply.status(201).send({
      success: true,
      message: "Report created successfully",
      data: savedReport,
      statusCode: 201,
    });
    
  } catch (error: any) {
    console.log(error);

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

    if (error?.code === 11000) {
      return reply.status(409).send({
        success: false,
        message: "Duplicate entry detected",
        statusCode: 409,
      });
    }

    if (error.name === "CastError") {
      return reply.status(400).send({
        success: false,
        message: "Invalid data format",
        statusCode: 400,
      });
    }

    return reply.status(500).send({
      success: false,
      message: "Internal server error while creating bill",
      statusCode: 500,
    });
  }
}