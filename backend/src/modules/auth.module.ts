import { Document, Schema, Types, model } from "mongoose";
import {
  momentCurrent,
  momentDateTimeUnix,
  useDefaultFormat,
} from "../lib/moment";

export interface ILastLogin {
  deviceName: string;
  deviceType: string;
  location: string;
  ipAddress: string;
  loginDateTime: number;
  isCurrentSession: boolean;
}

export interface IEmail {
  email: string;
  isVerified: boolean;
  verifiedCode: string | null;
}

export interface IOtp {
  otp: string | null;
  exp: number | null;
}

export interface IUser extends Document {
  _id: Types.ObjectId;
  tempId: string;
  firstName: string;
  lastName: string;
  email: IEmail;
  otp: IOtp;
  refId: string;
  password: string;
  isActive: boolean;
  isDeleted: boolean;
  roles: number; // 1: Admin, 2: User
  createdAt: number;
  updatedAt: number;
  deletedAt?: number | null;
  lastLogin: ILastLogin[];
}

const lastLoginSchema = new Schema<ILastLogin>({
  deviceName: { type: String, required: true },
  deviceType: { type: String, required: true },
  location: { type: String, required: true },
  ipAddress: { type: String, required: true },
  loginDateTime: { type: Number, required: true, default: Date.now },
  isCurrentSession: { type: Boolean, required: true, default: false },
});

const emailSchema = new Schema<IEmail>({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  isVerified: { type: Boolean, default: false },
  verifiedCode: { type: String, default: null },
});

const otpSchema = new Schema<IOtp>({
  otp: {
    type: String,
    default: null,
  },
  exp: {
    type: Number,
    default: null,
  },
});

const userSchema = new Schema<IUser>({
  tempId: { type: String, required: true, unique: true },
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  refId: { type: String, required: true },
  email: { type: emailSchema, required: true },
  otp: { type: otpSchema },
  password: { type: String, required: true, minlength: 6 },
  isActive: { type: Boolean, required: true, default: true },
  isDeleted: { type: Boolean, required: true, default: false },
  roles: {
    type: Number,
    required: true,
    enum: [1, 2], // 1: Admin, 2: User
    default: 2,
  },
  createdAt: { type: Number },
  updatedAt: { type: Number },
  deletedAt: { type: Number },
  lastLogin: [lastLoginSchema],
});

userSchema.pre("save", function (next) {
  const currentDateTime = momentCurrent();
  const convertUnix = momentDateTimeUnix(currentDateTime, useDefaultFormat);
  this.updatedAt = convertUnix;
  next();
});

// userSchema.index({ "email.email": 1 });
// userSchema.index({ tempId: 1 });
// userSchema.index({ isDeleted: 1, isActive: 1 });

export const User = model<IUser>("User", userSchema);
