import jwt from "jsonwebtoken";
import { config } from "../config/environment";
import { TokenPayload } from "../types/index";

export class TokenService {
  static generateAccessToken(payload: any): string {
    try {
      return jwt.sign(payload, config.jwt.secret, {
        expiresIn: "7d",
      } as any);
    } catch (error) {
      console.error("Token generation error:", error);
      throw error;
    }
  }

  static generateRefreshToken(payload: any): string {
    try {
      return jwt.sign(payload, config.refreshToken.secret, {
        expiresIn: "30d",
      } as any);
    } catch (error) {
      console.error("Token generation error:", error);
      throw error;
    }
  }

  static verifyAccessToken(token: string): TokenPayload {
    try {
      return jwt.verify(token, config.jwt.secret) as TokenPayload;
    } catch (error) {
      console.error("Token verification error:", error);
      throw error;
    }
  }

  static verifyRefreshToken(token: string): TokenPayload {
    try {
      return jwt.verify(token, config.refreshToken.secret) as TokenPayload;
    } catch (error) {
      console.error("Token verification error:", error);
      throw error;
    }
  }
}