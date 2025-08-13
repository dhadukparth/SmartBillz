import { Document, Schema, Types, model } from "mongoose";
import {
    momentCurrent,
    momentDateTimeUnix,
    useDefaultFormat,
} from "../lib/moment";

export interface IReport extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  reportType: string;
  reportLevel: string;
  category: string;
  title: string;
  description: string;
  systemInfo: string;
  email: string;
  createdAt: number;
  updatedAt: number;
  deletedAt?: number | null;
}

const reportSchema = new Schema<IReport>({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  reportType: {
    type: String,
    required: true,
  },
  reportLevel: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  systemInfo: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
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

reportSchema.pre("save", function (next) {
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
export const Report = model<IReport>("Report", reportSchema);
