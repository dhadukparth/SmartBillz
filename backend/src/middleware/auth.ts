import { FastifyReply, FastifyRequest } from "fastify";
import { verifyToken } from "../lib/jwt";

export async function authMiddleware(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  try {
    console.log("Auth middleware triggered", request.headers);

    const token = request.headers.authorization?.split(" ")[1];

    if (!token) {
      reply.status(401).send({
        success: false,
        statusCode: 401,
        message: "Unauthorized: No token provided",
      });
      return;
    }

    const checkToken = await verifyToken(token);
    if (!checkToken) {
      reply.status(401).send({
        success: false,
        statusCode: 401,
        message: "Unauthorized: Invalid token",
      });
      return;
    }

    request.user = checkToken;
  } catch (err) {
    console.error("Auth error:", err);
    reply.status(401).send({ message: "Authentication failed" });
  }
}
