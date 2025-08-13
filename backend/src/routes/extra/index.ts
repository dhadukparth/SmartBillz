import { FastifyInstance } from "fastify";
import { CreateReport, GetDashboard } from "../../controller/extra";
import { authMiddleware } from "../../middleware/auth";
import { createReportSchema, CreateReportValidation } from "../../validation/report.schema";

export default async (app: FastifyInstance) => {
  app.get(
    "/dashboard",
    {
      bodyLimit: 10 * 1024 * 1024,
      preHandler: [authMiddleware],
    },
    GetDashboard
  );
  app.post<{ Body: CreateReportValidation }>(
    "/report/create",
    {
      schema: {
        body: createReportSchema,
      },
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
    CreateReport
  );
};
