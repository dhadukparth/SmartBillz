import { FastifyInstance } from "fastify/types/instance";
import cors from "./cors";
import mongoDB from "./database";

export default (app: FastifyInstance) => {
  app.register(cors);
  app.register(mongoDB);
};
