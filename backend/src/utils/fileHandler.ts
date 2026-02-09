import fs from "fs";
import path from "path";
import { config } from "../config/environment";

export class FileHandler {
  static uploadDir = path.join(process.cwd(), "public", "uploads", "events");

  // Initialize upload directory
  static initialize() {
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
      console.log("✓ Upload directory created");
    }
  }

  // Generate full image URL for database
  static generateImageUrl(fileName: string): string {
    return `${config.server.imageBaseUrl}/uploads/events/${fileName}`;
  }

  // Save image from multipart form data
  static saveImage(file: Express.Multer.File): string {
    try {
      // Generate unique filename
      const fileName = `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${file.mimetype.split('/')[1]}`;
      const filePath = path.join(this.uploadDir, fileName);

      // Save file to disk
      fs.writeFileSync(filePath, file.buffer);

      // Generate and return full URL
      const imageUrl = this.generateImageUrl(fileName);
      console.log("✓ Image uploaded:", imageUrl);

      return imageUrl;
    } catch (error) {
      console.error("Error saving image:", error);
      throw new Error("Failed to save image");
    }
  }

  // Delete image file by URL
  static deleteImage(imageUrl: string): boolean {
    try {
      if (!imageUrl) return false;

      // Extract filename from URL
      const fileName = imageUrl.split('/').pop();
      if (!fileName) return false;

      const filePath = path.join(this.uploadDir, fileName);

      // Delete file if exists
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log("✓ Image deleted:", fileName);
        return true;
      }

      return false;
    } catch (error) {
      console.error("Error deleting image:", error);
      return false;
    }
  }

  // Check if file exists
  static fileExists(imageUrl: string): boolean {
    try {
      const fileName = imageUrl.split('/').pop();
      if (!fileName) return false;

      const filePath = path.join(this.uploadDir, fileName);
      return fs.existsSync(filePath);
    } catch {
      return false;
    }
  }
}