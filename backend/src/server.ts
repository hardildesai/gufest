import express, { Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";
import path from "path";
import { config } from "./config/environment";
import { AuthService } from "./services/authService";
import { SocketManager } from "./websocket/socketManager";
import authRoutes from "./routes/auth";
import { authMiddleware } from "./middleware/auth";
import prisma from "./config/prisma";
import eventsRoutes from "./routes/events";
import { FileHandler } from "./utils/fileHandler";
import liveEventsRoutes from "./routes/liveEvents";

const app = express();

// Initialize file handler
FileHandler.initialize();

// Middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(
  cors({
    origin: config.server.frontendUrl,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(cookieParser());

// Serve static files (for uploaded images)
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/live-events", liveEventsRoutes);

// Protected routes
app.get("/api/admin/dashboard", authMiddleware, (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    message: "Dashboard data",
    data: {
      admin: req.admin,
      timestamp: new Date().toISOString(),
    },
  });
});

// Health check
app.get("/health", (req: Request, res: Response) => {
  return res.status(200).json({
    status: "Server is running",
    environment: config.server.nodeEnv,
    imageBaseUrl: config.server.imageBaseUrl,
    timestamp: new Date().toISOString(),
  });
});

// Create HTTP server for WebSocket
const server = http.createServer(app);

// Initialize WebSocket
const socketManager = SocketManager.initialize(server);

// Start server
const startServer = async () => {
  try {
    // Test database connection
    await prisma.$queryRaw`SELECT 1`;
    console.log("✓ Database connection successful");

    // Initialize database and admin user
    await AuthService.initializeAdmin();

    server.listen(config.server.port, () => {
      console.log(`\n${'='.repeat(60)}`);
      console.log(`🚀 Server running on port ${config.server.port}`);
      console.log(`📡 WebSocket available at ws://localhost:${config.server.port}/ws`);
      console.log(`🔐 Admin dashboard: ${config.server.frontendUrl}/admin`);
      console.log(`🖼️  Image Base URL: ${config.server.imageBaseUrl}`);
      console.log(`📊 Health check: http://localhost:${config.server.port}/health`);
      console.log(`🌍 Environment: ${config.server.nodeEnv}`);
      console.log(`${'='.repeat(60)}\n`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("\n📊 Shutting down gracefully...");
  await prisma.$disconnect();
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

process.on("SIGTERM", async () => {
  console.log("\n📊 Shutting down gracefully...");
  await prisma.$disconnect();
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

export default app;