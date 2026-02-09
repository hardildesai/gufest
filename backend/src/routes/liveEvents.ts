import { Router, Request, Response } from "express";
import multer, { Multer, FileFilterCallback } from "multer";
import { LiveEventService } from "../services/liveEventService";
import { authMiddleware } from "../middleware/auth";
import { FileHandler } from "../utils/fileHandler";

const router = Router();

// Initialize upload directory
FileHandler.initialize();

// Configure multer
const upload: Multer = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Get live event (PUBLIC)
router.get("/live", async (req: Request, res: Response) => {
  try {
    const event = await LiveEventService.getLiveEvent();
    return res.status(200).json({
      success: true,
      message: "Live event fetched",
      data: event,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch live event",
    });
  }
});

// Get upcoming events (PUBLIC)
router.get("/upcoming", async (req: Request, res: Response) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
    const events = await LiveEventService.getUpcomingEvents(limit);
    return res.status(200).json({
      success: true,
      message: "Upcoming events fetched",
      data: events,
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch upcoming events",
    });
  }
});

// Get all events with info (PUBLIC - for dashboard preview)
router.get("/info", async (req: Request, res: Response) => {
  try {
    const liveEvent = await LiveEventService.getLiveEvent();
    const upcomingEvents = await LiveEventService.getUpcomingEvents(2);

    return res.status(200).json({
      success: true,
      message: "Live and upcoming events info",
      data: {
        live: liveEvent,
        upcoming: upcomingEvents
      },
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch events info",
    });
  }
});

// Get all events (ADMIN)
router.get("/all", authMiddleware, async (req: Request, res: Response) => {
  try {
    const events = await LiveEventService.getAllLiveEvents();
    return res.status(200).json({
      success: true,
      message: "All live events fetched",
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

// Upload image (ADMIN)
router.post(
  "/upload",
  authMiddleware,
  upload.single('image'),
  async (req: Request & { file?: Express.Multer.File }, res: Response) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No file provided",
        });
      }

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

// Create live event (ADMIN)
router.post("/create", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { title, posterUrl, link, eventDate } = req.body;

    if (!title || !posterUrl || !eventDate) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
        errors: {
          title: !title ? "Title is required" : "",
          posterUrl: !posterUrl ? "Poster is required" : "",
          eventDate: !eventDate ? "Event date is required" : "",
        },
      });
    }

    const event = await LiveEventService.createLiveEvent({
      title,
      posterUrl,
      link: link || "#",
      eventDate: new Date(eventDate),
    });

    return res.status(201).json({
      success: true,
      message: "Live event created successfully",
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

// Update live event (ADMIN)
router.put(
  "/:id",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const { title, posterUrl, link, eventDate, isActive } = req.body;

      const event = await LiveEventService.updateLiveEvent(id, {
        title,
        posterUrl,
        link,
        eventDate: eventDate ? new Date(eventDate) : undefined,
        isActive,
      });

      return res.status(200).json({
        success: true,
        message: "Live event updated successfully",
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

// Delete live event (ADMIN)
router.delete(
  "/:id",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      await LiveEventService.deleteLiveEvent(id);

      return res.status(200).json({
        success: true,
        message: "Live event deleted successfully",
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

// Deactivate live event (ADMIN)
router.patch(
  "/:id/deactivate",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const event = await LiveEventService.deactivateLiveEvent(id);

      return res.status(200).json({
        success: true,
        message: "Live event deactivated successfully",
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

// Activate live event (ADMIN)
router.patch(
  "/:id/activate",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const event = await LiveEventService.activateLiveEvent(id);

      return res.status(200).json({
        success: true,
        message: "Event activated successfully",
        data: event,
      });
    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to activate event",
      });
    }
  }
);

router.patch(
  "/:id/make-live-single",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const event = await LiveEventService.makeLiveSingle(id);

      return res.status(200).json({
        success: true,
        message: "Event set as LIVE (single mode)",
        data: event,
      });
    } catch (error: any) {
      console.error("Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to set event as live",
      });
    }
  }
);

// Make event live (MULTIPLE MODE - keep other live events)
router.patch(
  "/:id/make-live-multiple",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const event = await LiveEventService.makeLiveMultiple(id);

      return res.status(200).json({
        success: true,
        message: "Event set as LIVE (multiple mode)",
        data: event,
      });
    } catch (error: any) {
      console.error("Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to set event as live",
      });
    }
  }
);

// Remove live status from event
router.patch(
  "/:id/remove-live",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const event = await LiveEventService.removeLive(id);

      return res.status(200).json({
        success: true,
        message: "Live status removed from event",
        data: event,
      });
    } catch (error: any) {
      console.error("Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to remove live status",
      });
    }
  }
);

export default router;