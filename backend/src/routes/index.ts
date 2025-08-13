import { FastifyInstance } from "fastify/types/instance";
import BillRoutes from "./bill";
import DashboardRoutes from "./extra";
import UserRoutes from "./user";

export default (app: FastifyInstance) => {
  UserRoutes(app);
  BillRoutes(app);
  DashboardRoutes(app);
};
