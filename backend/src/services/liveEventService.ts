import prisma from "../config/prisma";
import { FileHandler } from "../utils/fileHandler";

export class LiveEventService {
  // Get active upcoming event (PUBLIC)
  static async getLiveEvent() {
    try {
      return await prisma.liveEvent.findFirst({
        where: {
          isLive: true // Changed from isActive to isLive
        },
        orderBy: { eventDate: 'desc' }
      });
    } catch (error) {
      console.error("Error fetching live event:", error);
      throw error;
    }
  }

  // Get upcoming events (not live yet)
  static async getUpcomingEvents(limit?: number) {
    try {
      const now = new Date();
      const query = await prisma.liveEvent.findMany({
        where: {
          isActive: true,
          isLive: false, // Not live
          eventDate: { gt: now } // Event date is in future
        },
        orderBy: { eventDate: 'asc' }
      });

      if (limit) {
        return query.slice(0, limit);
      }
      return query;
    } catch (error) {
      console.error("Error fetching upcoming events:", error);
      throw error;
    }
  }

  // Get all live events (admin)
  static async getAllLiveEvents() {
    try {
      return await prisma.liveEvent.findMany({
        orderBy: { eventDate: 'desc' }
      });
    } catch (error) {
      console.error("Error fetching all live events:", error);
      throw error;
    }
  }

  // Create live event
  static async createLiveEvent(data: {
    title: string;
    posterUrl: string;
    link?: string;
    eventDate: Date;
  }) {
    try {
      return await prisma.liveEvent.create({
        data: {
          ...data,
          link: data.link || "#",
          isActive: true,
          isLive: false
        }
      });
    } catch (error) {
      console.error("Error creating live event:", error);
      if (data.posterUrl) {
        FileHandler.deleteImage(data.posterUrl);
      }
      throw error;
    }
  }

  // Update live event
  static async updateLiveEvent(id: string, data: Partial<{
    title: string;
    posterUrl: string;
    link: string;
    eventDate: Date;
    isActive: boolean;
    isLive: boolean;
  }>) {
    try {
      const oldEvent = await prisma.liveEvent.findUnique({
        where: { id }
      });

      if (oldEvent && data.posterUrl && oldEvent.posterUrl !== data.posterUrl) {
        FileHandler.deleteImage(oldEvent.posterUrl);
      }

      return await prisma.liveEvent.update({
        where: { id },
        data
      });
    } catch (error) {
      console.error("Error updating live event:", error);
      throw error;
    }
  }

  // Delete live event
  static async deleteLiveEvent(id: string) {
    try {
      const event = await prisma.liveEvent.findUnique({
        where: { id }
      });

      if (event && event.posterUrl) {
        FileHandler.deleteImage(event.posterUrl);
      }

      return await prisma.liveEvent.delete({
        where: { id }
      });
    } catch (error) {
      console.error("Error deleting live event:", error);
      throw error;
    }
  }

  // Toggle event active/inactive status
  static async toggleEventStatus(id: string) {
    try {
      const event = await prisma.liveEvent.findUnique({
        where: { id }
      });

      if (!event) {
        throw new Error("Event not found");
      }

      return await prisma.liveEvent.update({
        where: { id },
        data: { isActive: !event.isActive }
      });
    } catch (error) {
      console.error("Error toggling event status:", error);
      throw error;
    }
  }

  // Activate event (show in upcoming)
  static async activateLiveEvent(id: string) {
    try {
      return await prisma.liveEvent.update({
        where: { id },
        data: { isActive: true }
      });
    } catch (error) {
      console.error("Error activating live event:", error);
      throw error;
    }
  }

  // Deactivate event (hide from homepage)
  static async deactivateLiveEvent(id: string) {
    try {
      return await prisma.liveEvent.update({
        where: { id },
        data: { isActive: false, isLive: false }
      });
    } catch (error) {
      console.error("Error deactivating live event:", error);
      throw error;
    }
  }

  // Make single event LIVE (remove live from others)
  static async makeLiveSingle(id: string) {
    try {
      // First, remove live status from all events
      await prisma.liveEvent.updateMany({
        where: {},
        data: { isLive: false }
      });

      // Then set this event as live
      return await prisma.liveEvent.update({
        where: { id },
        data: { isLive: true, isActive: true }
      });
    } catch (error) {
      console.error("Error making event live (single):", error);
      throw error;
    }
  }

  // Make event LIVE (keep others live too - multiple)
  static async makeLiveMultiple(id: string) {
    try {
      return await prisma.liveEvent.update({
        where: { id },
        data: { isLive: true, isActive: true }
      });
    } catch (error) {
      console.error("Error making event live (multiple):", error);
      throw error;
    }
  }

  // Remove LIVE status from event
  static async removeLive(id: string) {
    try {
      return await prisma.liveEvent.update({
        where: { id },
        data: { isLive: false }
      });
    } catch (error) {
      console.error("Error removing live status:", error);
      throw error;
    }
  }
}