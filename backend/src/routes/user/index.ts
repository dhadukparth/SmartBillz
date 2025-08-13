import { FastifyInstance } from "fastify/types/instance";
import { AuthController } from "../../controller";
import { authMiddleware } from "../../middleware/auth";
import {
  changePasswordSchema,
  changePasswordValidation,
  forgotPasswordChangeSchema,
  forgotPasswordEmailSchema,
  loginUserSchema,
  registerUserSchema,
  resendVerifyAccountSchema,
  verifyAccountSchema,
} from "../../validation/user.schema";

export default async (app: FastifyInstance) => {
  app.post(
    "/auth/login",
    {
      schema: {
        body: loginUserSchema,
      },
      bodyLimit: 10 * 1024 * 1024,
      validatorCompiler: ({ schema }: any) => {
        return (data) => {
          try {
            const value = schema.validateSync(data, {
              abortEarly: false,
              strict: false,
              stripUnknown: true,
            });
            return { value };
          } catch (err) {
            const error = new Error("Validation failed");
            (error as any).validationErrors = (err as any).errors;
            return { error };
          }
        };
      },
    },
    AuthController.Login
  );

  // Register routes
  app.post(
    "/auth/register",
    {
      schema: {
        body: registerUserSchema,
      },
      bodyLimit: 10 * 1024 * 1024,
      validatorCompiler: ({ schema }: any) => {
        return (data) => {
          try {
            const value = schema.validateSync(data, {
              abortEarly: false,
              strict: false,
              stripUnknown: true,
            });
            return { value };
          } catch (err) {
            const error = new Error("Validation failed");
            (error as any).validationErrors = (err as any).errors;
            return { error };
          }
        };
      },
    },
    AuthController.Register
  );
  app.post(
    "/auth/verify-account",
    {
      schema: {
        body: verifyAccountSchema,
      },
      bodyLimit: 10 * 1024 * 1024,
      validatorCompiler: ({ schema }: any) => {
        return (data) => {
          try {
            const value = schema.validateSync(data, {
              abortEarly: false,
              strict: false,
              stripUnknown: true,
            });
            return { value };
          } catch (err) {
            const error = new Error("Validation failed");
            (error as any).validationErrors = (err as any).errors;
            return { error };
          }
        };
      },
    },
    AuthController.VerifyEmail
  );
  
  app.post(
    "/auth/resend-verify-account",
    {
      schema: {
        body: resendVerifyAccountSchema,
      },
      bodyLimit: 10 * 1024 * 1024,
      validatorCompiler: ({ schema }: any) => {
        return (data) => {
          try {
            const value = schema.validateSync(data, {
              abortEarly: false,
              strict: false,
              stripUnknown: true,
            });
            return { value };
          } catch (err) {
            const error = new Error("Validation failed");
            (error as any).validationErrors = (err as any).errors;
            return { error };
          }
        };
      },
    },
    AuthController.ResendVerifyAccount
  );

  // Forgot password routes
  app.post(
    "/auth/forgot-password-email",
    {
      schema: {
        body: forgotPasswordEmailSchema,
      },
      bodyLimit: 10 * 1024 * 1024,
      validatorCompiler: ({ schema }: any) => {
        return (data) => {
          try {
            const value = schema.validateSync(data, {
              abortEarly: false,
              strict: false,
              stripUnknown: true,
            });
            return { value };
          } catch (err) {
            const error = new Error("Validation failed");
            (error as any).validationErrors = (err as any).errors;
            return { error };
          }
        };
      },
    },
    AuthController.ForgotPasswordEmail
  );
  app.post(
    "/auth/forgot-password-resend-otp",
    {
      schema: {
        body: forgotPasswordEmailSchema,
      },
      bodyLimit: 10 * 1024 * 1024,
      validatorCompiler: ({ schema }: any) => {
        return (data) => {
          try {
            const value = schema.validateSync(data, {
              abortEarly: false,
              strict: false,
              stripUnknown: true,
            });
            return { value };
          } catch (err) {
            const error = new Error("Validation failed");
            (error as any).validationErrors = (err as any).errors;
            return { error };
          }
        };
      },
    },
    AuthController.ResendOTP
  );
  app.post(
    "/auth/forgot-change-password",
    {
      schema: {
        body: forgotPasswordChangeSchema,
      },
      bodyLimit: 10 * 1024 * 1024,
      validatorCompiler: ({ schema }: any) => {
        return (data) => {
          try {
            const value = schema.validateSync(data, {
              abortEarly: false,
              strict: false,
              stripUnknown: true,
            });
            return { value };
          } catch (err) {
            const error = new Error("Validation failed");
            (error as any).validationErrors = (err as any).errors;
            return { error };
          }
        };
      },
    },
    AuthController.ForgotChangePassword
  );

  // authentication routes
  app.post<{ Body: changePasswordValidation }>(
    "/auth/change-password",
    {
      schema: {
        body: changePasswordSchema,
      },
      bodyLimit: 10 * 1024 * 1024,
      preHandler: [authMiddleware],
      validatorCompiler: ({ schema }: any) => {
        return (data) => {
          try {
            const value = schema.validateSync(data, {
              abortEarly: false,
              strict: false,
              stripUnknown: true,
            });
            return { value };
          } catch (err) {
            const error = new Error("Validation failed");
            (error as any).validationErrors = (err as any).errors;
            return { error };
          }
        };
      },
    },
    AuthController.ChangePassword
  );
  app.get(
    "/auth/profile",
    {
      bodyLimit: 10 * 1024 * 1024,
      preHandler: [authMiddleware],
    },
    AuthController.GetProfile
  );
  app.get(
    "/auth/login-history",
    {
      bodyLimit: 10 * 1024 * 1024,
      preHandler: [authMiddleware],
    },
    AuthController.GetLoginHistory
  );
};
