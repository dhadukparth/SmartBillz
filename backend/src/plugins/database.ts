import { FastifyInstance } from "fastify";
import fp from "fastify-plugin";
import mongoose from "mongoose";

export default fp(async (fastify: FastifyInstance) => {
  try {
    const MONGO_URI = process.env.DATABASE_URL!;    
    await mongoose.connect(MONGO_URI);
    fastify.log.info("✅ MongoDB connected successfully");
  } catch (err) {
    fastify.log.error(err, "MongoDB connection error");
    process.exit(1);
  }
});
