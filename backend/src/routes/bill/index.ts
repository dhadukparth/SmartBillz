import { FastifyInstance } from "fastify/types/instance";
import { BillController } from "../../controller";
import { authMiddleware } from "../../middleware/auth";
import {
  newBillSchema,
  NewBillValidation,
  updateBillSchema,
  UpdateBillValidation,
} from "../../validation/bill.schema";

export default (app: FastifyInstance) => {
  app.get(
    "/bills",
    {
      preHandler: [authMiddleware],
    },
    BillController.GetAllBill
  );

  app.get(
    "/bill",
    {
      preHandler: [authMiddleware],
    },
    BillController.GetSingleBill
  );

  app.get(
    "/statements",
    {
      preHandler: [authMiddleware],
    },
    BillController.GetAllStatements
  );

  app.get(
    "/bill/users",
    {
      preHandler: [authMiddleware],
    },
    BillController.GetSenderReceiver
  );

  app.post<{ Body: NewBillValidation }>(
    "/bill/create",
    {
      schema: {
        body: newBillSchema,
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
    BillController.CreateBill
  );

  app.patch<{ Body: UpdateBillValidation; Querystring: { bill_id: string } }>(
    "/bill/update",
    {
      schema: {
        body: updateBillSchema,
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
    BillController.UpdateBill
  );
};
