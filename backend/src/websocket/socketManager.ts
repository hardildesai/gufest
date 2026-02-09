import WebSocket from "ws";
import { Server } from "http";
import { config } from "../config/environment";
import { TokenService } from "../services/tokenService";

interface AuthenticatedWebSocket extends WebSocket {
  adminId?: string;
  username?: string;
  isAlive?: boolean;
}

export class SocketManager {
  private static instance: SocketManager;
  private wss: WebSocket.Server;
  private connectedClients: Map<string, AuthenticatedWebSocket> = new Map();

  private constructor(server: Server) {
    this.wss = new WebSocket.Server({ server, path: "/ws" });
    this.initialize();
  }

  static initialize(server: Server): SocketManager {
    if (!SocketManager.instance) {
      SocketManager.instance = new SocketManager(server);
    }
    return SocketManager.instance;
  }

  static getInstance(): SocketManager {
    if (!SocketManager.instance) {
      throw new Error("SocketManager not initialized");
    }
    return SocketManager.instance;
  }

  private initialize() {
    this.wss.on("connection", (ws: AuthenticatedWebSocket, req) => {
      ws.isAlive = true;

      // Authenticate connection
      const token = new URL(`http://localhost${req.url}`).searchParams.get(
        "token"
      );

      if (!token) {
        ws.close(1008, "Unauthorized");
        return;
      }

      try {
        const decoded = TokenService.verifyAccessToken(token);
        ws.adminId = decoded.adminId;
        ws.username = decoded.username;

        this.connectedClients.set(decoded.adminId, ws);
        console.log(`✓ Admin connected: ${decoded.username}`);

        // Handle messages
        ws.on("message", (data: string) => this.handleMessage(data, ws));

        // Handle disconnect
        ws.on("close", () => {
          this.connectedClients.delete(ws.adminId!);
          console.log(`✗ Admin disconnected: ${ws.username}`);
        });

        ws.on("pong", () => {
          ws.isAlive = true;
        });

        // Send connection confirmation
        ws.send(
          JSON.stringify({
            type: "CONNECTION_ESTABLISHED",
            message: "Connected to admin dashboard",
            timestamp: new Date().toISOString(),
          })
        );
      } catch (error) {
        ws.close(1008, "Invalid token");
      }
    });

    // Heartbeat
    setInterval(() => {
      this.wss.clients.forEach((ws: AuthenticatedWebSocket) => {
        if (ws.isAlive === false) {
          return ws.terminate();
        }
        ws.isAlive = false;
        ws.ping();
      });
    }, 30000);
  }

  private handleMessage(data: string, ws: AuthenticatedWebSocket) {
    try {
      const message = JSON.parse(data);
      console.log(`Message from ${ws.username}:`, message);
      // Handle different message types here
    } catch (error) {
      ws.send(
        JSON.stringify({
          type: "ERROR",
          message: "Invalid message format",
        })
      );
    }
  }

  // Broadcast to all connected admins
  broadcast(message: any) {
    this.connectedClients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
      }
    });
  }

  // Send to specific admin
  sendToAdmin(adminId: string, message: any) {
    const client = this.connectedClients.get(adminId);
    if (client && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  }
}