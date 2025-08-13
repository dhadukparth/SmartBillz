import * as yup from "yup";

export const createReportSchema = yup.object({
  reportType: yup.string().required("Report type is required"),
  reportLevel: yup.string().required("Report level is required"),
  category: yup.string().required("Category is required"),
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  systemInfo: yup.string().required("System Info is required"),
  email: yup.string().email().required("Email is required"),
});

export type CreateReportValidation = yup.InferType<typeof createReportSchema>;