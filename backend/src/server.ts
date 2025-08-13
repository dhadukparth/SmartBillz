import * as dotenv from "dotenv";
import Fastify from "fastify";
import os from "os";
import appPlugins from "./plugins";
import appRoutes from "./routes";

dotenv.config();

const app = Fastify({
  logger: false,
});

// Register plugins
appPlugins(app);

// Register routes
app.register(appRoutes, { prefix: "/api" });

app.setErrorHandler((error, request, reply) => {
  if ((error as any).validationErrors) {
    return reply.status(400).send({
      statusCode: 400,
      message: "Validation failed",
      errors: (error as any).validationErrors,
    });
  }

  // Fallback for unhandled errors
  request.log.error(error);
  return reply.status(500).send({
    statusCode: 500,
    message: "Internal Server Error",
  });
});

const start = async () => {
  try {
    const port = Number(process.env.PORT) || 3000;

    await app.listen({ port, host: "0.0.0.0" });

    // Get network IP
    const interfaces = os.networkInterfaces();
    let localIp = "Unavailable";

    for (const name of Object.keys(interfaces)) {
      for (const net of interfaces[name]!) {
        if (net.family === "IPv4" && !net.internal) {
          localIp = net.address;
          break;
        }
      }
    }

    // Styled console output
    console.log(`\n▲ Fastify 5.4.0\n- Local:   http://localhost:${port}\n- Network: http://${localIp}:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};
start();
