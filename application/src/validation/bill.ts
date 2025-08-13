import * as Yup from "yup";

export const newBillSchema = Yup.object().shape({
  paymentType: Yup.object().required("Payment type is required"),

  sender: Yup.object().when("paymentType", {
    is: "credit",
    then: (schema) => schema.required("Sender is required"),
    otherwise: (schema) => Yup.object().nullable().optional(),
  }),

  receiver: Yup.object().when("paymentType", {
    is: "debit",
    then: (schema) => schema.required("Receiver is required"),
    otherwise: (schema) => Yup.object().nullable().optional(),
  }),

  username: Yup.string()
    .nullable()
    .when(["paymentType", "sender", "receiver"], {
      is: (paymentType: any, sender: any, receiver: any) => {
        const value = paymentType?.value === "credit" ? sender : receiver;
        return value?.value === "other";
      },
      then: (schema) => schema.required("Name is required"),
      otherwise: (schema) => schema.notRequired(),
    }),

  amount: Yup.number()
    .typeError("Amount must be a number")
    .required("Amount is required")
    .positive("Amount must be a positive number"),

  note: Yup.string()
    .min(5, "Note must be at least 5 characters")
    .max(300, "Note must not exceed 300 characters")
    .optional(),

  title: Yup.string()
    .required("Title is required")
    .min(5, "Note must be at least 5 characters")
    .max(300, "Note must not exceed 300 characters"),

  date: Yup.string().required("Date is required"),

  category: Yup.object().required("Category is required"),

  status: Yup.object().required("Status is required"),
});

export type NewBillValidation = Yup.InferType<typeof newBillSchema>;
