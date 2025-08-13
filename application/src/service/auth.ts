import API from "../lib/Axios";
import { BaseServiceParams } from "../types";
import { apiUserAction } from "../utils/apiFun";
import {
  ChangePasswordValidation,
  ForgotPasswordEmailValidation,
  LoginValidation,
  RegisterValidation,
  ResetPasswordValidation,
} from "../validation/auth";
import { ApiUrls } from "./route";

export class AuthService {
  private static async handleRequest<T = any>(
    request: () => Promise<any>,
    params: Omit<BaseServiceParams<T>, "payload">,
    operation: string,
    toast: boolean = true
  ): Promise<void> {
    return apiUserAction(request, params, operation, toast);
  }

  static async login(
    params: BaseServiceParams<
      LoginValidation & {
        deviceName: string;
        deviceType: string;
      }
    >
  ) {
    return this.handleRequest(
      () => API.post(ApiUrls.Login, params.payload),
      params,
      "Login"
    );
  }

  static async register(
    params: BaseServiceParams<
      RegisterValidation & {
        deviceName: string;
        deviceType: string;
      }
    >
  ) {
    return this.handleRequest(
      () => API.post(ApiUrls.Register, params.payload),
      params,
      "Registration"
    );
  }

  static async forgotPasswordEmail(
    params: BaseServiceParams<ForgotPasswordEmailValidation>
  ) {
    return this.handleRequest(
      () => API.post(ApiUrls.ForgotPasswordEmail, params.payload),
      params,
      "Forgot password"
    );
  }

  static async resetPassword(
    params: BaseServiceParams<
      ResetPasswordValidation & {
        email: string;
        otp: string;
      }
    >
  ) {
    return this.handleRequest(
      () => API.post(ApiUrls.ResetPassword, params.payload),
      params,
      "Reset password"
    );
  }

  static async changePassword(
    params: BaseServiceParams<ChangePasswordValidation>
  ) {
    return this.handleRequest(
      () => API.post(ApiUrls.ChangePassword, params.payload),
      params,
      "Change password"
    );
  }

  static async getProfile(params: BaseServiceParams) {
    return this.handleRequest(
      () => API.get(ApiUrls.Profile),
      params,
      "Get profile",
      false
    );
  }

  static async getLoginHistory(params: BaseServiceParams) {
    return this.handleRequest(
      () => API.get(ApiUrls.LoginHistory),
      params,
      "Get profile",
      false
    );
  }
}
