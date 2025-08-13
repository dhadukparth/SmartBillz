import { ObjectId } from "mongodb";

type EmailType = {
  email: string;
  isVerified: string;
  verificationToken: string;
};

type LoginHistoryType = {
  deviceName: string;
  deviceType: string;
  location: string;
  ipAddress: string;
  loginDateTime: number;
  isCurrentSession: boolean;
};

export interface User {
  _id?: ObjectId;
  tempId: string;
  firstName: string;
  lastName: string;
  email: EmailType;
  password: string;
  upi: string;
  isActive: boolean;
  isDeleted: boolean;
  roles: number; // eg. 1 for admin, 2 for user
  createdAt: number;
  updatedAt: number;
  deletedAt: number;
  lastLogin: LoginHistoryType[];
}

// <-- Request Body Type -->
export interface LoginRequestBody {
  email: string;
  password: string;
  deviceName: string;
  deviceType: string;
}

export interface RegisterRequestBody {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  upi: string;
  deviceName: string;
  deviceType: string;
}
