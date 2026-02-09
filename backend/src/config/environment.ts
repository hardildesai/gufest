import dotenv from "dotenv";

dotenv.config();

export const config = {
  database: {
    url: process.env.DATABASE_URL!,
  },
  jwt: {
    secret: process.env.JWT_SECRET!,
    expire: process.env.JWT_EXPIRE || "7d",
  },
  refreshToken: {
    secret: process.env.REFRESH_TOKEN_SECRET!,
    expire: process.env.REFRESH_TOKEN_EXPIRE || "30d",
  },
  admin: {
    username: process.env.ADMIN_USERNAME!,
    password: process.env.ADMIN_PASSWORD!,
  },
  server: {
    port: parseInt(process.env.PORT || "5000"),
    nodeEnv: process.env.NODE_ENV || "development",
    frontendUrl: process.env.FRONTEND_URL!,
    // Image URL - Use full domain for production
    imageBaseUrl: process.env.IMAGE_BASE_URL || `http://localhost:${parseInt(process.env.PORT || "5000")}`,
  },
  websocket: {
    port: parseInt(process.env.WS_PORT || "8080"),
  },
};

// Validation
const requiredVars = [
  "DATABASE_URL",
  "JWT_SECRET",
  "REFRESH_TOKEN_SECRET",
  "ADMIN_USERNAME",
  "ADMIN_PASSWORD",
  "FRONTEND_URL",
];

const missing = requiredVars.filter((v) => !process.env[v]);
if (missing.length > 0) {
  throw new Error(`Missing environment variables: ${missing.join(", ")}`);
}

console.log(`✓ Server configured for: ${config.server.nodeEnv} environment`);
console.log(`✓ Image Base URL: ${config.server.imageBaseUrl}`);
