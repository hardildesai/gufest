import apiClient from "./api";

export const eventAPI = {
  // Get upcoming active event (PUBLIC)
  getUpcomingEvent: () =>
    apiClient.get("/api/events/upcoming"),

  // Get all events (ADMIN)
  getAllEvents: () =>
    apiClient.get("/api/events/all"),

  // Upload image - NEW
  uploadImage: (formData: FormData) =>
    apiClient.post("/api/events/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),

  // Create event
  createEvent: (data: {
    title: string;
    subtitle: string;
    posterUrl: string;
    eventDate: string;
    year?: number;
  }) =>
    apiClient.post("/api/events/create", data),

  // Update event
  updateEvent: (id: string, data: any) =>
    apiClient.put(`/api/events/${id}`, data),

  // Delete event
  deleteEvent: (id: string) =>
    apiClient.delete(`/api/events/${id}`),

  // Deactivate event
  deactivateEvent: (id: string) =>
    apiClient.patch(`/api/events/${id}/deactivate`, {}),

  // Reactivate event - NEW
  reactivateEvent: (id: string) =>
    apiClient.patch(`/api/events/${id}/reactivate`, {}),
};