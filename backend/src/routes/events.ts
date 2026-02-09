import { Router, Request, Response } from "express";
import multer, { Multer, FileFilterCallback } from "multer";
import { EventService } from "../services/eventService";
import { authMiddleware } from "../middleware/auth";
import { FileHandler } from "../utils/fileHandler";

const router = Router();

// Initialize upload directory
FileHandler.initialize();

// Configure multer for image upload
const upload: Multer = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Get active event (PUBLIC - no auth needed)
router.get("/upcoming", async (req: Request, res: Response) => {
  try {
    const event = await EventService.getActiveEvent();
    return res.status(200).json({
      success: true,
      message: "Active event fetched",
      data: event,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch event",
    });
  }
});

// Get all events (ADMIN ONLY)
router.get("/all", authMiddleware, async (req: Request, res: Response) => {
  try {
    const events = await EventService.getAllEvents();
    return res.status(200).json({
      success: true,
      message: "Events fetched",
      data: events,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch events",
    });
  }
});

// Upload image (ADMIN ONLY) - NEW MULTER VERSION
router.post(
  "/upload",
  authMiddleware,
  upload.single('image'),
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No file provided",
        });
      }

      // Save image using FileHandler
      const imageUrl = FileHandler.saveImage(req.file);

      return res.status(200).json({
        success: true,
        message: "Image uploaded successfully",
        data: {
          url: imageUrl,
          fileName: req.file.originalname,
          size: req.file.size,
        },
      });
    } catch (error: any) {
      console.error("Upload error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to upload image",
      });
    }
  }
);

// Create event (ADMIN ONLY)
router.post("/create", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { title, subtitle, posterUrl, eventDate, year } = req.body;

    // Validation
    if (!title || !subtitle || !posterUrl || !eventDate) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
        errors: {
          title: !title ? "Title is required" : "",
          subtitle: !subtitle ? "Subtitle is required" : "",
          posterUrl: !posterUrl ? "Poster URL is required" : "",
          eventDate: !eventDate ? "Event date is required" : "",
        },
      });
    }

    const event = await EventService.createEvent({
      title,
      subtitle,
      posterUrl,
      eventDate: new Date(eventDate),
      year: year || new Date(eventDate).getFullYear(),
    });

    return res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: event,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create event",
    });
  }
});

// Update event (ADMIN ONLY)
router.put(
  "/:id",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const { title, subtitle, posterUrl, eventDate, isActive, year } = req.body;

      const event = await EventService.updateEvent(id, {
        title,
        subtitle,
        posterUrl,
        eventDate: eventDate ? new Date(eventDate) : undefined,
        isActive,
        year,
      });

      return res.status(200).json({
        success: true,
        message: "Event updated successfully",
        data: event,
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to update event",
      });
    }
  }
);

// Delete event (ADMIN ONLY)
router.delete(
  "/:id",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      await EventService.deleteEvent(id);

      return res.status(200).json({
        success: true,
        message: "Event deleted successfully",
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to delete event",
      });
    }
  }
);

// Deactivate event (ADMIN ONLY)
router.patch(
  "/:id/deactivate",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const event = await EventService.deactivateEvent(id);

      return res.status(200).json({
        success: true,
        message: "Event deactivated successfully",
        data: event,
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to deactivate event",
      });
    }
  }
);

// Reactivate event (NEW - ADMIN ONLY)
router.patch(
  "/:id/reactivate",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const event = await EventService.reactivateEvent(id);

      return res.status(200).json({
        success: true,
        message: "Event reactivated successfully",
        data: event,
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to reactivate event",
      });
    }
  }
);

export default router;