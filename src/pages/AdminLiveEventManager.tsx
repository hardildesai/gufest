import { useState, useEffect } from "react";
import { liveEventAPI } from "../utils/liveEventApi";
import { EventImageUpload } from "../components/EventImageUpload";

export const AdminLiveEventManager: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [liveMode, setLiveMode] = useState<"single" | "multiple">("single"); // Toggle mode

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    posterUrl: "",
    link: "",
    eventDate: "",
  });

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    setIsLoading(true);
    try {
      const response = await liveEventAPI.getAllLiveEvents();
      setEvents(response.data.data || []);
    } catch (error: any) {
      setError("Failed to load events");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (url: string) => {
    setFormData({ ...formData, posterUrl: url });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      if (!formData.title || !formData.posterUrl || !formData.eventDate) {
        setError("Title, image, and event date are required");
        return;
      }

      if (editingId) {
        await liveEventAPI.updateLiveEvent(editingId, formData);
        setSuccess("✅ Event updated successfully");
      } else {
        await liveEventAPI.createLiveEvent(formData);
        setSuccess("✅ Event created successfully");
      }

      setFormData({
        title: "",
        posterUrl: "",
        link: "",
        eventDate: "",
      });
      setEditingId(null);
      setShowForm(false);
      await loadEvents();
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to save event");
      console.error(error);
    }
  };

  const handleEdit = (event: any) => {
    setFormData({
      title: event.title,
      posterUrl: event.posterUrl,
      link: event.link || "",
      eventDate: new Date(event.eventDate).toISOString().split("T")[0],
    });
    setEditingId(event.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      await liveEventAPI.deleteLiveEvent(id);
      setSuccess("✅ Event deleted successfully");
      loadEvents();
    } catch (error: any) {
      setError("Failed to delete event");
      console.error(error);
    }
  };

  const handleActivate = async (id: string) => {
    try {
      await liveEventAPI.activateLiveEvent(id);
      setSuccess("✅ Event activated successfully");
      loadEvents();
    } catch (error: any) {
      setError("Failed to activate event");
      console.error(error);
    }
  };

  const handleDeactivate = async (id: string) => {
    try {
      await liveEventAPI.deactivateLiveEvent(id);
      setSuccess("✅ Event deactivated successfully");
      loadEvents();
    } catch (error: any) {
      setError("Failed to deactivate event");
      console.error(error);
    }
  };

  // Make event LIVE
  const handleMakeLive = async (id: string) => {
    try {
      if (liveMode === "single") {
        await liveEventAPI.makeLiveSingle(id);
        setSuccess("✅ Event set as LIVE (single mode) - Other live events turned off");
      } else {
        await liveEventAPI.makeLiveMultiple(id);
        setSuccess("✅ Event set as LIVE (multiple mode) - Other live events kept");
      }
      loadEvents();
    } catch (error: any) {
      setError("Failed to set event as live");
      console.error(error);
    }
  };

  // Remove LIVE status
  const handleRemoveLive = async (id: string) => {
    try {
      await liveEventAPI.removeLive(id);
      setSuccess("✅ Live status removed from event");
      loadEvents();
    } catch (error: any) {
      setError("Failed to remove live status");
      console.error(error);
    }
  };

  // Count events by status
  const liveCount = events.filter(e => e.isLive).length;
  const activeCount = events.filter(e => e.isActive && !e.isLive).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Live Event Manager</h2>
          <p className="text-slate-400 text-sm mt-1">
            {events.length} total • {liveCount} live • {activeCount} upcoming
          </p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            if (showForm) {
              setEditingId(null);
              setFormData({
                title: "",
                posterUrl: "",
                link: "",
                eventDate: "",
              });
            }
          }}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition font-medium flex items-center gap-2"
        >
          {showForm ? "✕ Cancel" : "🔴 Add Live Event"}
        </button>
      </div>

      {/* LIVE MODE TOGGLE */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
        <p className="text-sm text-slate-300 mb-3 font-medium">🎛️ Live Mode Control</p>
        <div className="flex gap-3">
          <button
            onClick={() => setLiveMode("single")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              liveMode === "single"
                ? "bg-red-600 text-white"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Single Mode 🎯
          </button>
          <button
            onClick={() => setLiveMode("multiple")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              liveMode === "multiple"
                ? "bg-red-600 text-white"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Multiple Mode 🎬
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-3">
          {liveMode === "single" 
            ? "📌 Single: Only ONE event will be LIVE at a time" 
            : "📌 Multiple: Multiple events can be LIVE simultaneously"}
        </p>
      </div>

      {/* Messages */}
      {error && (
        <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 flex items-start gap-3">
          <span className="text-xl flex-shrink-0">❌</span>
          <p className="text-sm">{error}</p>
        </div>
      )}
      {success && (
        <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-200 flex items-start gap-3">
          <span className="text-xl flex-shrink-0">✅</span>
          <p className="text-sm">{success}</p>
        </div>
      )}

      {/* Status Badges */}
      <div className="grid grid-cols-2 gap-4">
        {liveCount > 0 && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-red-200 font-semibold">{liveCount} 🔴 LIVE</p>
            <p className="text-red-300 text-xs">Currently showing on homepage</p>
          </div>
        )}
        {activeCount > 0 && (
          <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-blue-200 font-semibold">{activeCount} 📅 UPCOMING</p>
            <p className="text-blue-300 text-xs">Will show when activated as live</p>
          </div>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8 space-y-6">
          <h3 className="text-2xl font-bold text-white">
            {editingId ? "📝 Edit Live Event" : "🔴 Create New Live Event"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-2">
                Event Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g., Prom Night"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 transition"
              />
            </div>

            {/* Event Date */}
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-2">
                Event Date & Time *
              </label>
              <input
                type="datetime-local"
                value={formData.eventDate}
                onChange={(e) =>
                  setFormData({ ...formData, eventDate: e.target.value })
                }
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 transition"
              />
            </div>

            {/* Link (Optional) */}
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-2">
                Link (Optional)
              </label>
              <input
                type="text"
                value={formData.link}
                onChange={(e) =>
                  setFormData({ ...formData, link: e.target.value })
                }
                placeholder="e.g., /whats-on"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 transition"
              />
            </div>

            {/* Image Upload */}
            <div>
              <EventImageUpload onImageUploaded={handleImageUpload} />
            </div>

            {/* Preview */}
            {formData.posterUrl && (
              <div className="border-2 border-dashed border-red-500/50 rounded-lg p-4 bg-red-500/10">
                <p className="text-sm text-slate-300 font-medium mb-3">📸 Image Preview:</p>
                <img
                  src={formData.posterUrl}
                  alt="Event Preview"
                  className="max-w-xs h-auto rounded-lg shadow-lg border border-slate-700"
                  onError={(e) => {
                    console.error("Image preview error:", e);
                    setError("Failed to load image preview");
                  }}
                />
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-500 transition font-semibold text-lg"
            >
              {editingId ? "💾 Update Event" : "➕ Create Event"}
            </button>
          </form>
        </div>
      )}

      {/* Events List */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-red-600/20 to-red-500/10 border-b border-slate-800">
          <h3 className="text-lg font-bold text-white">🎬 All Events</h3>
          <p className="text-slate-400 text-xs mt-1">Set events as LIVE or keep them as UPCOMING</p>
        </div>

        {isLoading ? (
          <div className="p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500 mx-auto mb-4"></div>
            <p className="text-slate-400">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-slate-400 text-lg">No live events yet</p>
            <p className="text-slate-500 text-sm mt-1">Create your first live event to get started</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {events.map((event) => (
              <div key={event.id} className="p-6 hover:bg-slate-800/50 transition">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  
                  {/* Event Image */}
                  {event.posterUrl && (
                    <div className="lg:col-span-2 flex justify-center lg:justify-start">
                      <img
                        src={event.posterUrl}
                        alt={event.title}
                        className="w-24 h-32 object-cover rounded-lg shadow-lg border border-slate-700 hover:border-red-500 transition"
                        onError={(e) => {
                          console.error("Event image error:", e);
                          (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23475569' width='100' height='100'/%3E%3C/svg%3E";
                        }}
                      />
                    </div>
                  )}

                  {/* Event Info */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h4 className="font-bold text-white text-lg">{event.title}</h4>
                      <div className="flex gap-1">
                        {event.isLive && (
                          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-500/30 text-red-200 border border-red-500/50">
                            🔴 LIVE
                          </span>
                        )}
                        {event.isActive && !event.isLive && (
                          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-500/30 text-blue-200 border border-blue-500/50">
                            📅 UPCOMING
                          </span>
                        )}
                        {!event.isActive && (
                          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-slate-700 text-slate-300 border border-slate-600">
                            ⚫ INACTIVE
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-slate-400 text-sm mb-2">
                      📅 {new Date(event.eventDate).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="lg:col-span-5 flex gap-2 flex-wrap lg:justify-end">
                    <button
                      onClick={() => handleEdit(event)}
                      className="px-3 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded text-sm font-medium border border-blue-500/50 transition"
                      title="Edit event"
                    >
                      ✏️ Edit
                    </button>
                    
                    {event.isLive ? (
                      <button
                        onClick={() => handleRemoveLive(event.id)}
                        className="px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-300 rounded text-sm font-medium border border-red-500/50 transition"
                        title="Remove live status"
                      >
                        ⏹️ Remove Live
                      </button>
                    ) : (
                      <button
                        onClick={() => handleMakeLive(event.id)}
                        className="px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-300 rounded text-sm font-medium border border-red-500/50 transition"
                        title="Make event live"
                      >
                        🔴 Set Live
                      </button>
                    )}
                    
                    {event.isActive && !event.isLive ? (
                      <button
                        onClick={() => handleDeactivate(event.id)}
                        className="px-3 py-2 bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-300 rounded text-sm font-medium border border-yellow-500/50 transition"
                        title="Deactivate event"
                      >
                        ⏸️ Deactivate
                      </button>
                    ) : !event.isActive && !event.isLive ? (
                      <button
                        onClick={() => handleActivate(event.id)}
                        className="px-3 py-2 bg-green-600/20 hover:bg-green-600/30 text-green-300 rounded text-sm font-medium border border-green-500/50 transition"
                        title="Activate event"
                      >
                        ▶️ Activate
                      </button>
                    ) : null}
                    
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-300 rounded text-sm font-medium border border-red-500/50 transition"
                      title="Delete event"
                    >
                      🗑️ Delete
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};