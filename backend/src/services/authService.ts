import bcrypt from "bcryptjs";
import prisma from "../config/prisma";
import { config } from "../config/environment";

export class AuthService {
  static async initializeAdmin() {
    try {
      const adminExists = await prisma.admin.findUnique({
        where: { username: config.admin.username },
      });

      if (!adminExists) {
        const hashedPassword = await bcrypt.hash(config.admin.password, 10);

        await prisma.admin.create({
          data: {
            username: config.admin.username,
            email: `${config.admin.username}@admin.local`,
            password: hashedPassword,
            name: "Administrator",
            role: "admin",
          },
        });

        console.log("✓ Default admin user created");
      } else {
        console.log("✓ Admin user already exists");
      }
    } catch (error) {
      console.error("Error initializing admin:", error);
      throw error;
    }
  }

  static async validateCredentials(
    username: string,
    password: string
  ): Promise<boolean> {
    try {
      const admin = await prisma.admin.findUnique({
        where: { username },
      });

      if (!admin) return false;

      return await bcrypt.compare(password, admin.password);
    } catch (error) {
      console.error("Error validating credentials:", error);
      return false;
    }
  }

  static async getAdmin(username: string) {
    try {
      return await prisma.admin.findUnique({
        where: { username },
        select: { id: true, username: true, email: true, role: true, name: true },
      });
    } catch (error) {
      console.error("Error getting admin:", error);
      return null;
    }
  }

  static async getAdminById(id: string) {
    try {
      return await prisma.admin.findUnique({
        where: { id },
        select: { id: true, username: true, email: true, role: true, name: true },
      });
    } catch (error) {
      console.error("Error getting admin by ID:", error);
      return null;
    }
  }
}