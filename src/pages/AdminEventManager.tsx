import{ useState, useEffect, useCallback } from "react";
import { eventAPI } from "../utils/eventApi";
import { EventImageUpload } from "../components/EventImageUpload";

// --- Icons ---
const Icons = {
  Plus: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>,
  Close: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>,
  Type: () => <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>,
  Calendar: () => <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Edit: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>,
  EyeOff: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>,
  Trash: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
};

// Define interface for event data fetched from API
interface EventData {
  id: string;
  title: string;
  subtitle: string;
  posterUrl: string;
  eventDate: string;
  year: number;
  isActive: boolean;
}

// Define interface for form state
interface FormData {
  title: string;
  subtitle: string;
  posterUrl: string;
  eventDate: string;
  year: number;
}

export const AdminEventManager: React.FC = () => {
  // --- State Management ---
  const [events, setEvents] = useState<EventData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const initialFormData: FormData = {
    title: "",
    subtitle: "",
    posterUrl: "",
    eventDate: "",
    year: new Date().getFullYear(),
  };

  const [formData, setFormData] = useState<FormData>(initialFormData);

  // --- Helpers ---
  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setEditingId(null);
    setShowForm(false);
  };

  // --- Data Fetching ---
  const loadEvents = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await eventAPI.getAllEvents();
      setEvents(response.data.data || []);
    } catch (err: any) {
      console.error(err);
      setError("Failed to load events");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  // --- Event Handlers ---
  const handleImageUpload = (url: string) => {
    setFormData((prev) => ({ ...prev, posterUrl: url }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value;
    const dateObj = new Date(dateValue);
    setFormData((prev) => ({
      ...prev,
      eventDate: dateValue,
      year: isNaN(dateObj.getFullYear()) ? new Date().getFullYear() : dateObj.getFullYear(),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();

    if (!formData.title || !formData.subtitle || !formData.posterUrl || !formData.eventDate) {
      setError("All fields are required");
      return;
    }

    try {
      if (editingId) {
        await eventAPI.updateEvent(editingId, formData);
        setSuccess("Event updated successfully");
      } else {
        await eventAPI.createEvent(formData);
        setSuccess("Event created successfully");
      }
      resetForm();
      await loadEvents();
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to save event");
    }
  };

  const handleEdit = (event: EventData) => {
    resetMessages();
    const formattedDate = new Date(event.eventDate).toISOString().slice(0, 16);
    setFormData({
      title: event.title,
      subtitle: event.subtitle,
      posterUrl: event.posterUrl,
      eventDate: formattedDate,
      year: event.year,
    });
    setEditingId(event.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this event? Image will also be deleted.")) return;
    resetMessages();
    try {
      await eventAPI.deleteEvent(id);
      setSuccess("Event and image deleted successfully");
      await loadEvents();
    } catch (err: any) {
      console.error(err);
      setError("Failed to delete event");
    }
  };

  const handleDeactivate = async (id: string) => {
    resetMessages();
    try {
      await eventAPI.deactivateEvent(id);
      setSuccess("Event deactivated successfully");
      await loadEvents();
    } catch (err: any) {
      console.error(err);
      setError("Failed to deactivate event");
    }
  };

  const handleReactivate = async (id: string) => {
    resetMessages();
    try {
      await eventAPI.reactivateEvent(id);
      setSuccess("Event reactivated successfully");
      await loadEvents();
    } catch (err: any) {
      console.error(err);
      setError("Failed to reactivate event");
    }
  };

  const toggleForm = () => {
    resetMessages();
    if (showForm) {
      resetForm();
    } else {
      setShowForm(true);
    }
  };

  return (
    <div className="space-y-8 font-sans text-slate-200">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
           <h2 className="text-2xl font-bold text-white tracking-tight">Event Manager</h2>
           <p className="text-slate-400 text-sm mt-1">Create, update, and manage upcoming university events.</p>
        </div>
        <button
          onClick={toggleForm}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 shadow-lg ${
            showForm 
              ? 'bg-slate-700 text-slate-200 hover:bg-slate-600' 
              : 'bg-blue-600 text-white hover:bg-blue-500 hover:shadow-blue-500/20'
          }`}
        >
          {showForm ? <Icons.Close /> : <Icons.Plus />}
          {showForm ? "Cancel" : "Add New Event"}
        </button>
      </div>

      {/* Notifications */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
           <span className="h-2 w-2 rounded-full bg-red-500"></span>
           {error}
        </div>
      )}
      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-sm flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
           <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
           {success}
        </div>
      )}

      {/* Form Section */}
      {showForm && (
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">
              {editingId ? "Edit Event Details" : "Create New Event"}
            </h3>
            {editingId && <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">Editing Mode</span>}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Title Input */}
              <div className="space-y-2">
                <label htmlFor="title" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Event Title</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icons.Type />
                  </div>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g. IMPULSO 2024"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>

              {/* Subtitle Input */}
              <div className="space-y-2">
                <label htmlFor="subtitle" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Subtitle</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icons.Type />
                  </div>
                  <input
                    type="text"
                    id="subtitle"
                    name="subtitle"
                    value={formData.subtitle}
                    onChange={handleInputChange}
                    placeholder="e.g. ANNUAL SPORTS WEEK"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>

              {/* Date Input */}
              <div className="space-y-2">
                <label htmlFor="eventDate" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Event Date</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icons.Calendar />
                  </div>
                  <input
                    type="datetime-local"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleDateChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Image Upload Component */}
              <div className="space-y-2 md:col-span-2">
                 <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Event Poster</label>
                 <div className="p-4 bg-slate-950/30 border border-dashed border-slate-700 rounded-lg hover:border-slate-500 transition-colors">
                    <EventImageUpload onImageUploaded={handleImageUpload} />
                 </div>
              </div>

            </div>

            {/* Live Preview */}
            {formData.posterUrl && (
              <div className="mt-4 p-4 bg-slate-950 rounded-lg border border-slate-800 flex gap-4 items-center">
                <img
                  src={formData.posterUrl}
                  alt="Preview"
                  className="w-16 h-20 object-cover rounded-md shadow-lg"
                  onError={(e) => console.error("Image preview error:", e)}
                />
                <div>
                   <p className="text-xs text-slate-500 uppercase">Preview</p>
                   <p className="font-bold text-white">{formData.title || 'Event Title'}</p>
                   <p className="text-sm text-slate-400">{formData.subtitle || 'Event Subtitle'}</p>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-50"
              >
                {isLoading ? "Saving..." : editingId ? "Save Changes" : "Create Event"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Events List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading && !showForm ? (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-slate-500">
             <div className="animate-spin h-8 w-8 border-t-2 border-b-2 border-blue-500 rounded-full mb-4"></div>
             Loading events...
          </div>
        ) : events.length === 0 ? (
          <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/50">
             <p className="text-slate-500">No events found. Create your first one!</p>
          </div>
        ) : (
          events.map((event) => (
            <div 
              key={event.id} 
              className="group bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-600 hover:shadow-xl hover:shadow-black/20 transition-all duration-300 flex flex-col"
            >
              {/* Card Image Area */}
              <div className="relative h-48 bg-slate-950 overflow-hidden">
                {event.posterUrl ? (
                  <img
                    src={event.posterUrl}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      console.error("Event image error:", e);
                      (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%231e293b' width='100' height='100'/%3E%3Ctext x='50' y='50' text-anchor='middle' dy='.3em' fill='%2364748b'%3ENo Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-700 bg-slate-950">
                    <span className="text-xs uppercase">No Image</span>
                  </div>
                )}
                
                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider backdrop-blur-md ${
                    event.isActive 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                      : 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                  }`}>
                    {event.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex-1">
                  <h4 className="font-bold text-lg text-white mb-1 line-clamp-1" title={event.title}>{event.title}</h4>
                  <p className="text-slate-400 text-sm mb-3 line-clamp-1">{event.subtitle}</p>
                  
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                    <Icons.Calendar />
                    <span>{new Date(event.eventDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2 mt-auto">
                   <button
                    onClick={() => handleEdit(event)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-300 text-sm font-medium rounded-lg transition-colors group/btn"
                   >
                     <Icons.Edit />
                     Edit
                   </button>
                   
                   {event.isActive ? (
                      <button
                        onClick={() => handleDeactivate(event.id)}
                        className="p-2 text-slate-400 hover:text-amber-400 hover:bg-amber-400/10 rounded-lg transition-colors"
                        title="Deactivate"
                      >
                        <Icons.EyeOff />
                      </button>
                   ) : (
                      <button
                        onClick={() => handleReactivate(event.id)}
                        className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-colors"
                        title="Reactivate"
                      >
                        {/* Play Icon for Reactivate */}
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </button>
                   )}
                   
                   <button
                    onClick={() => handleDelete(event.id)}
                    className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                    title="Delete"
                   >
                     <Icons.Trash />
                   </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};