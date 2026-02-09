import prisma from "../config/prisma";
import { FileHandler } from "../utils/fileHandler";

export class EventService {
  // Get active upcoming event
  static async getActiveEvent() {
    try {
      return await prisma.upcomingEvent.findFirst({
        where: { isActive: true },
        orderBy: { createdAt: 'desc' }
      });
    } catch (error) {
      console.error("Error fetching active event:", error);
      throw error;
    }
  }

  // Get all events
  static async getAllEvents() {
    try {
      return await prisma.upcomingEvent.findMany({
        orderBy: { createdAt: 'desc' }
      });
    } catch (error) {
      console.error("Error fetching events:", error);
      throw error;
    }
  }

  // Create event
  static async createEvent(data: {
    title: string;
    subtitle: string;
    posterUrl: string;
    eventDate: Date;
    year: number;
  }) {
    try {
      return await prisma.upcomingEvent.create({
        data
      });
    } catch (error) {
      console.error("Error creating event:", error);
      // Delete uploaded image if event creation fails
      if (data.posterUrl) {
        FileHandler.deleteImage(data.posterUrl);
      }
      throw error;
    }
  }

  // Update event
  static async updateEvent(id: string, data: Partial<{
    title: string;
    subtitle: string;
    posterUrl: string;
    eventDate: Date;
    isActive: boolean;
    year: number;
  }>) {
    try {
      // Get old event to delete old image if new one is provided
      const oldEvent = await prisma.upcomingEvent.findUnique({
        where: { id }
      });

      if (oldEvent && data.posterUrl && oldEvent.posterUrl !== data.posterUrl) {
        // Delete old image
        FileHandler.deleteImage(oldEvent.posterUrl);
      }

      return await prisma.upcomingEvent.update({
        where: { id },
        data
      });
    } catch (error) {
      console.error("Error updating event:", error);
      throw error;
    }
  }

  // Delete event
  static async deleteEvent(id: string) {
    try {
      // Get event to delete associated image
      const event = await prisma.upcomingEvent.findUnique({
        where: { id }
      });

      if (event && event.posterUrl) {
        FileHandler.deleteImage(event.posterUrl);
      }

      return await prisma.upcomingEvent.delete({
        where: { id }
      });
    } catch (error) {
      console.error("Error deleting event:", error);
      throw error;
    }
  }

  // Deactivate event
  static async deactivateEvent(id: string) {
    try {
      return await prisma.upcomingEvent.update({
        where: { id },
        data: { isActive: false }
      });
    } catch (error) {
      console.error("Error deactivating event:", error);
      throw error;
    }
  }

  // Reactivate event (NEW)
  static async reactivateEvent(id: string) {
    try {
      // Deactivate all other events first
      await prisma.upcomingEvent.updateMany({
        where: { isActive: true },
        data: { isActive: false }
      });

      // Activate the selected event
      return await prisma.upcomingEvent.update({
        where: { id },
        data: { isActive: true }
      });
    } catch (error) {
      console.error("Error reactivating event:", error);
      throw error;
    }
  }
}