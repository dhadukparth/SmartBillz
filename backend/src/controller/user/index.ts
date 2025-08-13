import {
  ForgotChangePassword,
  ForgotPasswordEmail,
  ResendOTP,
} from "./forgot-password";
import { Login } from "./login";
import { ChangePassword, GetLoginHistory, GetProfile } from "./private";
import { Register, ResendVerifyAccount, VerifyEmail } from "./register";

export default {
  Login,
  // Register password routes
  GetLoginHistory,
  Register,
  VerifyEmail,
  ResendVerifyAccount,
  // Forgot password routes
  ForgotPasswordEmail,
  ResendOTP,
  ForgotChangePassword,
  ChangePassword,
  GetProfile,
};
