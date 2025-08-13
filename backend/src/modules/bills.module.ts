import { Document, Schema, Types, model } from "mongoose";
import {
  momentCurrent,
  momentDateTimeUnix,
  useDefaultFormat,
} from "../lib/moment";

export interface IBill extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  paymentType: string;
  billId: string;
  refId: string;
  upi: string;
  title: string;
  sender: {
    label: string;
    value: string;
  };
  receiver: {
    label: string;
    value: string;
  };
  date: number;
  amount: number;
  note: string;
  category: string;
  status: string;
  createdAt: number;
  updatedAt: number;
  deletedAt?: number | null;
}

const billSchema = new Schema<IBill>({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  billId: {
    type: String,
    required: true,
    unique: true,
  },
  refId: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  paymentType: {
    type: String,
    required: true,
  },
 sender: {
    label: {
      type: String,
      validate: {
        validator: function (this: IBill) {
          return this.paymentType !== "credit" || !!this.sender?.label;
        },
        message: "Sender label is required when payment type is credit",
      },
    },
    value: {
      type: String,
      validate: {
        validator: function (this: IBill) {
          return this.paymentType !== "credit" || !!this.sender?.value;
        },
        message: "Sender value is required when payment type is credit",
      },
    },
  },
  receiver: {
    label: {
      type: String,
      validate: {
        validator: function (this: IBill) {
          return this.paymentType !== "debit" || !!this.receiver?.label;
        },
        message: "Receiver label is required when payment type is debit",
      },
    },
    value: {
      type: String,
      validate: {
        validator: function (this: IBill) {
          return this.paymentType !== "debit" || !!this.receiver?.value;
        },
        message: "Receiver value is required when payment type is debit",
      },
    },
  },
  amount: {
    type: Number,
    required: true,
    min: 0, // Assuming amount should be positive
  },
  date: {
    type: Number,
    required: true,
  },
  note: {
    type: String,
    default: "",
  },
  category: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ["paid", "unpaid", "partial", "pending"],
  },
  createdAt: {
    type: Number,
    required: true,
  },
  updatedAt: {
    type: Number,
    required: true,
  },
  deletedAt: {
    type: Number,
    default: null,
  },
});

billSchema.pre("save", function (next) {
  const currentDateTime = momentCurrent();
  const convertUnix = momentDateTimeUnix(currentDateTime, useDefaultFormat);
  this.updatedAt = convertUnix;

  // Set createdAt only if it's a new document
  if (this.isNew) {
    this.createdAt = convertUnix;
  }

  next();
});

// Fixed export: was "User" but should be "Bill"
export const Bill = model<IBill>("Bill", billSchema);
