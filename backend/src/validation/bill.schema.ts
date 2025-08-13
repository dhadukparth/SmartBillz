import moment from "moment";
import * as Yup from "yup";

export const bodyDateTimeFormat = "YYYY-MM-DD HH:mm";

const optionSchema = Yup.object({
  label: Yup.string().required("Label is required"),
  value: Yup.string().required("Value is required"),
});

export const newBillSchema = Yup.object().shape({
  paymentType: Yup.mixed<"credit" | "debit">()
    .oneOf(["credit", "debit"], "Invalid payment type")
    .required("Payment type is required"),

  sender: Yup.object().when("paymentType", {
    is: "credit",
    then: () => optionSchema.required("Sender is required"),
    otherwise: () => Yup.mixed().nullable().optional(),
  }),

  receiver: Yup.object().when("paymentType", {
    is: "debit",
    then: () => optionSchema.required("Receiver is required"),
    otherwise: () => Yup.mixed().nullable().optional(),
  }),

  amount: Yup.number()
    .typeError("Amount must be a number")
    .required("Amount is required")
    .positive("Amount must be a positive number"),

  date: Yup.string()
    .required("Date is required")
    .test(
      "is-valid-datetime",
      `Date must be in "${bodyDateTimeFormat}" format`,
      (value) => {
        return moment(value, bodyDateTimeFormat, true).isValid();
      }
    ),

  title: Yup.string()
    .required("Title is required")
    .min(5, "Note must be at least 5 characters")
    .max(300, "Note must not exceed 300 characters"),

  note: Yup.string()
    .min(5, "Note must be at least 5 characters")
    .max(300, "Note must not exceed 300 characters")
    .optional(),

  category: Yup.string().required("Category is required"),

  status: Yup.string().required("Status is required"),
});

export const updateBillSchema = Yup.object().shape({
  paymentType: Yup.mixed<"credit" | "debit">()
    .oneOf(["credit", "debit"], "Invalid payment type")
    .required("Payment type is required"),

  sender: Yup.object().when("paymentType", {
    is: "credit",
    then: () => optionSchema.required("Sender is required"),
    otherwise: () => Yup.mixed().nullable().optional(),
  }),

  receiver: Yup.object().when("paymentType", {
    is: "debit",
    then: () => optionSchema.required("Receiver is required"),
    otherwise: () => Yup.mixed().nullable().optional(),
  }),

  amount: Yup.number()
    .typeError("Amount must be a number")
    .required("Amount is required")
    .positive("Amount must be a positive number"),

  date: Yup.string()
    .required("Date is required")
    .test(
      "is-valid-datetime",
      `Date must be in "${bodyDateTimeFormat}" format`,
      (value) => {
        return moment(value, bodyDateTimeFormat, true).isValid();
      }
    ),

  title: Yup.string()
    .required("Title is required")
    .min(5, "Note must be at least 5 characters")
    .max(300, "Note must not exceed 300 characters"),

  note: Yup.string()
    .min(5, "Note must be at least 5 characters")
    .max(300, "Note must not exceed 300 characters")
    .optional(),

  category: Yup.string().required("Category is required"),

  status: Yup.string().required("Status is required"),
});

export type NewBillValidation = Yup.InferType<typeof newBillSchema>;
export type UpdateBillValidation = Yup.InferType<typeof updateBillSchema>;
