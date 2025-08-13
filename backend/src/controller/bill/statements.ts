import { FastifyReply, FastifyRequest } from "fastify";
import { momentDateTimeUnix } from "../../lib/moment";
import { User } from "../../modules/auth.module";
import { Bill } from "../../modules/bills.module";

export async function GetAllStatements(request: FastifyRequest, reply: FastifyReply) {
  try {
    const { start_date, end_date }: any = request.query;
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

    // Check if user exists with email validation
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
          ...(start_date && end_date
            ? {
                date: {
                  $gte: momentDateTimeUnix(start_date, "YYYY-MM-DD"),
                  $lte: momentDateTimeUnix(end_date, "YYYY-MM-DD"),
                },
              }
            : {}),
        },
      },
      {
        $addFields: {
          createdDate: {
            $toDate: {
              $multiply: ["$date", 1000], // convert Unix (seconds) to Date
            },
          },
        },
      },
      {
        $addFields: {
          monthGroup: {
            $dateToString: {
              format: "%b %Y", // e.g., "Aug 2025"
              date: "$createdDate",
            },
          },
        },
      },
      {
        $group: {
          _id: "$monthGroup",
          data: {
            $push: {
              billId: "$billId",
              paymentType: "$paymentType",
              sender: "$sender",
              receiver: "$receiver",
              amount: "$amount",
              note: "$note",
              category: "$category",
              status: "$status",
              date: "$date",
            },
          },
          creditTotal: {
            $sum: {
              $cond: [{ $eq: ["$paymentType", "credit"] }, "$amount", 0],
            },
          },
          debitTotal: {
            $sum: {
              $cond: [{ $eq: ["$paymentType", "debit"] }, "$amount", 0],
            },
          },
        },
      },
      {
        $addFields: {
          total: { $subtract: ["$creditTotal", "$debitTotal"] },
        },
      },
      {
        $project: {
          _id: 0,
          month: "$_id",
          total: 1,
          data: 1,
        },
      },
      {
        $sort: { month: 1 },
      },
    ];

    const fetchBills = await Bill.aggregate(pipeline);
    return reply.status(200).send({
      success: true,
      message: "Statement fetch successfully",
      statusCode: 200,
      data: fetchBills,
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
