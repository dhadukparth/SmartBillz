import fp from "fastify-plugin";
import cors from "@fastify/cors";
const allowedOrigin = ["http://localhost:5173"];

function handleOriginCors(origin: any, cb: any) {
  if (!origin || allowedOrigin.includes(origin)) {
    cb(null, true);
  } else {
    cb(new Error("Not allowed by CORS"));
  }
}

export default fp(async (fastify) => {
  fastify.register(cors, {
    origin: handleOriginCors,
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    maxAge: 3600,
  });
});
