import apiClient from "./api";

export const liveEventAPI = {
  // Get current live event(s) - can be single or multiple
  getLiveEvent: () =>
    apiClient.get("/api/live-events/live"),

  // Get upcoming events (PUBLIC)
  getUpcomingEvents: (limit: number = 2) =>
    apiClient.get(`/api/live-events/upcoming?limit=${limit}`),

  // Get live and upcoming info (PUBLIC)
  getEventsInfo: () =>
    apiClient.get("/api/live-events/info"),

  // Get all events with isLive status (for frontend to properly display) - NEW
  getAllLiveEvents: () =>
    apiClient.get("/api/live-events/all"),

  // Upload image (ADMIN)
  uploadImage: (formData: FormData) =>
    apiClient.post("/api/live-events/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),

  // Create event (ADMIN)
  createLiveEvent: (data: {
    title: string;
    posterUrl: string;
    link?: string;
    eventDate: string;
  }) =>
    apiClient.post("/api/live-events/create", data),

  // Update event (ADMIN)
  updateLiveEvent: (id: string, data: any) =>
    apiClient.put(`/api/live-events/${id}`, data),

  // Delete event (ADMIN)
  deleteLiveEvent: (id: string) =>
    apiClient.delete(`/api/live-events/${id}`),

  // Deactivate event (ADMIN)
  deactivateLiveEvent: (id: string) =>
    apiClient.patch(`/api/live-events/${id}/deactivate`, {}),

  // Activate event (ADMIN)
  activateLiveEvent: (id: string) =>
    apiClient.patch(`/api/live-events/${id}/activate`, {}),

  // Make event LIVE (SINGLE MODE) - UPDATED
  makeLiveSingle: (id: string) =>
    apiClient.patch(`/api/live-events/${id}/make-live-single`, {}),

  // Make event LIVE (MULTIPLE MODE) - UPDATED
  makeLiveMultiple: (id: string) =>
    apiClient.patch(`/api/live-events/${id}/make-live-multiple`, {}),

  // Remove LIVE status from event - UPDATED
  removeLive: (id: string) =>
    apiClient.patch(`/api/live-events/${id}/remove-live`, {}),
};