import * as Yup from "yup";

// Password validation regex patterns
const passwordRegex = {
  minLength: /.{8,}/,
  maxLength: /^.{0,16}$/,
  hasUppercase: /[A-Z]/,
  hasNumber: /\d/,
  hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
};

// Username validation regex
const usernameRegex = /^[a-z]+$/;

export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address")
    .required("Email is required"),

  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password must not exceed 16 characters")
    .matches(
      passwordRegex.hasUppercase,
      "Password must contain at least one uppercase letter"
    )
    .matches(
      passwordRegex.hasNumber,
      "Password must contain at least one number"
    )
    .matches(
      passwordRegex.hasSpecialChar,
      "Password must contain at least one special character"
    ),
});

export const registerSchema = Yup.object().shape({
  firstName: Yup.string()
    .trim()
    .required("First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must not exceed 50 characters")
    .matches(/^[A-Za-z\s]+$/, "First name can only contain letters and spaces"),

  lastName: Yup.string()
    .trim()
    .required("Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must not exceed 50 characters")
    .matches(/^[A-Za-z\s]+$/, "Last name can only contain letters and spaces"),

  email: Yup.string()
    .trim()
    .email("Please enter a valid email address")
    .required("Email is required"),

  username: Yup.string()
    .trim()
    .required("Username is required")
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must not exceed 20 characters")
    .matches(
      usernameRegex,
      "Username can only contain lowercase letters (no spaces, numbers, or special characters)"
    )
    .test(
      "no-whitespace",
      "Username cannot contain spaces",
      (value) => !value || !/\s/.test(value)
    ),

  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password must not exceed 16 characters")
    .matches(
      passwordRegex.hasUppercase,
      "Password must contain at least one uppercase letter"
    )
    .matches(
      passwordRegex.hasNumber,
      "Password must contain at least one number"
    )
    .matches(
      passwordRegex.hasSpecialChar,
      "Password must contain at least one special character (!@#$%^&*()_+-=[]{};':\"|,.<>/?)"
    ),
});

export const forgotPasswordEmailSchema = Yup.object().shape({
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address")
    .required("Email is required"),
});

export const forgotPasswordOtpSchema = Yup.object().shape({
  otp: Yup.string().trim().required("OTP is required"),
});

export const resetPasswordSchema = Yup.object().shape({
  password: Yup.string()
    .required("New password is required")
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password must not exceed 16 characters")
    .matches(
      passwordRegex.hasUppercase,
      "Password must contain at least one uppercase letter"
    )
    .matches(
      passwordRegex.hasNumber,
      "Password must contain at least one number"
    )
    .matches(
      passwordRegex.hasSpecialChar,
      "Password must contain at least one special character"
    ),

  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

export const changePasswordSchema = Yup.object().shape({
  newPassword: Yup.string()
    .required("New password is required")
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password must not exceed 16 characters")
    .matches(
      passwordRegex.hasUppercase,
      "Password must contain at least one uppercase letter"
    )
    .matches(
      passwordRegex.hasNumber,
      "Password must contain at least one number"
    )
    .matches(
      passwordRegex.hasSpecialChar,
      "Password must contain at least one special character"
    ),

  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("newPassword")], "Passwords must match"),
  oldPassword: Yup.string()
    .required("Old password is required")
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password must not exceed 16 characters")
    .matches(
      passwordRegex.hasUppercase,
      "Password must contain at least one uppercase letter"
    )
    .matches(
      passwordRegex.hasNumber,
      "Password must contain at least one number"
    )
    .matches(
      passwordRegex.hasSpecialChar,
      "Password must contain at least one special character"
    ),
});

export type LoginValidation = Yup.InferType<typeof loginSchema>;
export type RegisterValidation = Yup.InferType<typeof registerSchema>;
export type ForgotPasswordEmailValidation = Yup.InferType<
  typeof forgotPasswordEmailSchema
>;
export type ForgotPasswordOtpValidation = Yup.InferType<
  typeof forgotPasswordOtpSchema
>;
export type ResetPasswordValidation = Yup.InferType<typeof resetPasswordSchema>;
export type ChangePasswordValidation = Yup.InferType<
  typeof changePasswordSchema
>;
