import * as yup from "yup";

export const loginUserSchema = yup.object({
  email: yup.string().email().required("Email is required"),
  password: yup.string().min(6).required("Password is required"),
  deviceType: yup.string().required("Device type is required"),
  deviceName: yup.string().required("Device name is required"),
});

export const registerUserSchema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email().required("Email is required"),
  password: yup.string().min(6).required("Password is required"),
  username: yup.string().required("Username is required"),
  deviceType: yup.string().required("Device type is required"),
  deviceName: yup.string().required("Device name is required"),
});

export const verifyAccountSchema = yup.object({
  email: yup.string().email().required("Email is required"),
  codeKey: yup.string().required("Verification code is required"),
});

export const resendVerifyAccountSchema = yup.object({
  email: yup.string().email().required("Email is required"),
});

export const forgotPasswordEmailSchema = yup.object({
  email: yup.string().email().required("Email is required"),
});

export const forgotPasswordChangeSchema = yup.object({
  email: yup.string().email().required("Email is required"),
  otp: yup.string().required("Email is required"),
  password: yup.string().min(6).required("Password is required"),
});

export const changePasswordSchema = yup.object({
  oldPassword: yup.string().min(6).required("Old password is required"),
  newPassword: yup.string().min(6).required("New password is required"),
});

export type LoginUserValidation = yup.InferType<typeof loginUserSchema>;
export type RegisterUserValidation = yup.InferType<typeof registerUserSchema>;
export type VerifyAccountValidation = yup.InferType<typeof verifyAccountSchema>;
export type ResendVerifyAccountValidation = yup.InferType<
  typeof resendVerifyAccountSchema
>;

export type forgotPasswordEmailValidation = yup.InferType<
  typeof forgotPasswordEmailSchema
>;
export type forgotPasswordChangeValidation = yup.InferType<
  typeof forgotPasswordChangeSchema
>;

export type changePasswordValidation = yup.InferType<
  typeof changePasswordSchema
>;
