import { FastifyReply, FastifyRequest } from "fastify";
import { v4 as uuidv4 } from "uuid";
import {
  momentCurrent,
  momentDateTimeUnix,
  useDefaultFormat,
} from "../../lib/moment";
import { User } from "../../modules/auth.module";
import { Bill } from "../../modules/bills.module";
import { generateRefId } from "../../utils";
import {
  bodyDateTimeFormat,
  NewBillValidation,
  UpdateBillValidation,
} from "../../validation/bill.schema";
import { GetAllStatements } from "./statements";

async function GetAllBill(request: FastifyRequest, reply: FastifyReply) {
  try {
    const { bill_id, sortkey, sort, start_date, end_date }: any = request.query;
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
          ...(bill_id ? { billId: bill_id } : {}),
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
              $multiply: ["$date", 1000],
            },
          },
        },
      },
      {
        $addFields: {
          dateGroup: {
            $let: {
              vars: {
                createdStr: {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: "$createdDate",
                  },
                },
                todayStr: {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: new Date(),
                  },
                },
                yesterdayStr: {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: {
                      $dateSubtract: {
                        startDate: new Date(),
                        unit: "day",
                        amount: 1,
                      },
                    },
                  },
                },
              },
              in: {
                $switch: {
                  branches: [
                    {
                      case: {
                        $eq: ["$$createdStr", "$$todayStr"],
                      },
                      then: "Today",
                    },
                    {
                      case: {
                        $eq: ["$$createdStr", "$$yesterdayStr"],
                      },
                      then: "Yesterday",
                    },
                  ],
                  default: {
                    $dateToString: {
                      format: "%d %b %Y",
                      date: "$createdDate",
                    },
                  },
                },
              },
            },
          },
        },
      },
      {
        $group: {
          _id: "$dateGroup",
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
              refId: "$refId",
              title: "$title",
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          date: "$_id",
          data: 1,
        },
      },
    ];

    if (sortkey && sortkey === "amount") {
      pipeline.push({
        $sort: {
          "data.amount": sort === "desc" ? -1 : 1,
        },
      });
    } else {
      pipeline.push({
        $sort: {
          date: sort === "desc" ? -1 : 1,
        },
      });
    }

    const fetchBills = await Bill.aggregate(pipeline);
    return reply.status(200).send({
      success: true,
      message: "Bill fetch successfully",
      statusCode: 200,
      data: bill_id ? fetchBills?.[0] : fetchBills,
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

async function GetSingleBill(request: FastifyRequest, reply: FastifyReply) {
  try {
    const { bill_id }: any = request.query;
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

    if (!bill_id) {
      return reply.status(404).send({
        success: false,
        message: "Sorry, Bill id not found",
        statusCode: 404,
      });
    }

    const fetchBills = await Bill.aggregate([
      {
        $match: {
          billId: bill_id,
        },
      },
      {
        $project: {
          _id: 0,
          userId: 0,
        },
      },
      {
        $addFields: {
          login: {
            label: `${existingUser?.firstName} ${existingUser.lastName}`,
            value: existingUser?.refId,
          },
        },
      },
    ]);

    return reply.status(200).send({
      success: true,
      message: "Bill fetch successfully",
      statusCode: 200,
      data: fetchBills?.[0],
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

async function GetSenderReceiver(request: FastifyRequest, reply: FastifyReply) {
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

    const getUsersList = await Bill.aggregate([
      {
        $project: {
          people: {
            $filter: {
              input: ["$sender", "$receiver"],
              as: "person",
              cond: { $ne: ["$$person", null] },
            },
          },
        },
      },
      { $unwind: "$people" },
      {
        $group: {
          _id: "$people.value",
          label: { $first: "$people.label" },
          value: { $first: "$people.value" },
        },
      },
      {
        $project: {
          _id: 0,
          label: 1,
          value: 1,
        },
      },
    ]);

    return reply.status(200).send({
      success: true,
      message: "users fetch successfully",
      statusCode: 200,
      data: getUsersList,
    });
  } catch (error: any) {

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

async function CreateBill(
  request: FastifyRequest<{ Body: NewBillValidation }>,
  reply: FastifyReply
) {
  try {
    const body = request.body;

    // Add userId from request (assuming it's from authentication middleware)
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

    const currentUnix = momentDateTimeUnix(momentCurrent(), useDefaultFormat);
    const billId = uuidv4();

    let sender = body.sender || null;
    if (
      body.paymentType === "credit" &&
      (body.sender as any)?.value === "other"
    ) {
      sender = {
        label: (body.sender as any)?.label,
        value: generateRefId(),
      };
    }

    let receiver = body.sender || null;
    if (
      body.paymentType === "debit" &&
      (body.receiver as any)?.value === "other"
    ) {
      receiver = {
        label: (body.receiver as any)?.label,
        value: generateRefId(),
      };
    }

    const newBill = new Bill({
      userId: existingUser._id,
      billId: billId,
      refId: generateRefId(),
      paymentType: body.paymentType,
      date: momentDateTimeUnix(body.date, bodyDateTimeFormat),
      sender: body.paymentType === "credit" ? sender : null,
      receiver: body.paymentType === "debit" ? receiver : null,
      title: body.title,
      amount: body.amount,
      category: body.category,
      status: body.status,
      note: body.note,
      createdAt: currentUnix,
      updatedAt: currentUnix,
    });

    const savedBill = await newBill.save();

    if (savedBill) {
      return reply.status(201).send({
        success: true,
        message: "Bill created successfully.",
        statusCode: 201,
      });
    } else {
      return reply.status(400).send({
        success: false,
        message: "Failed to create the bill.",
        statusCode: 400,
      });
    }
  } catch (error: any) {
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

async function UpdateBill(
  request: FastifyRequest<{
    Body: UpdateBillValidation;
    Querystring: { bill_id: string };
  }>,
  reply: FastifyReply
) {
  try {
    const body = request.body;
    const query = request.query;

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

    const existingBill = await Bill.findOne({
      billId: query.bill_id,
    });

    if (!existingBill) {
      return reply.status(404).send({
        success: false,
        message: "Sorry, This bill not found",
        statusCode: 404,
      });
    }

    const currentUnix = momentDateTimeUnix(momentCurrent(), useDefaultFormat);

    const updateBill = await Bill.findOneAndUpdate(
      {
        _id: existingBill._id,
      },
      {
        $set: {
          paymentType: body.paymentType,
          sender: body.sender,
          receiver: body.receiver,
          refId: generateRefId(),
          date: momentDateTimeUnix(body.date, bodyDateTimeFormat),
          amount: body.amount,
          title: body.title,
          category: body.category,
          status: body.status,
          note: body.note,
          createdAt: currentUnix,
          updatedAt: currentUnix,
        },
      }
    );
    if (updateBill) {
      return reply.status(200).send({
        success: true,
        message: "Bill updated successfully.",
        statusCode: 200,
      });
    } else {
      return reply.status(400).send({
        success: false,
        message: "Failed to update the bill.",
        statusCode: 400,
      });
    }
  } catch (error: any) {
    console.error("Error creating bill:", error);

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

export default {
  GetAllBill,
  GetSenderReceiver,
  CreateBill,
  UpdateBill,
  GetAllStatements,
  GetSingleBill,
};
