import { useState, useRef } from "react";
import { eventAPI } from "../utils/eventApi";

interface EventImageUploadProps {
  onImageUploaded: (url: string) => void;
}

// --- Icons ---
const Icons = {
  CloudUpload: () => <svg className="w-10 h-10 text-slate-500 mb-3 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>,
  Image: () => <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Trash: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>,
  Refresh: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
};

export const EventImageUpload: React.FC<EventImageUploadProps> = ({
  onImageUploaded,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string>("");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = async (file: File | undefined) => {
    if (!file) return;
    setError("");
    
    try {
      // Validate file
      if (!file.type.startsWith("image/")) {
        throw new Error("Please select an image file (JPG, PNG, WebP, GIF)");
      }
      if (file.size > 5 * 1024 * 1024) {
        throw new Error("File size must be less than 5MB");
      }

      // Show local preview while uploading
      const localPreview = URL.createObjectURL(file);
      setPreview(localPreview);
      setIsUploading(true);

      // Create FormData
      const formData = new FormData();
      formData.append("image", file);

      // Upload to backend
      const response = await eventAPI.uploadImage(formData);
      if (response.data.success) {
        const imageUrl = response.data.data.url;
        // imageUrl is already full URL from backend
        onImageUploaded(imageUrl);
        console.log("✓ Image uploaded:", imageUrl);
        setError(""); 
      }
    } catch (error: any) {
      setError(error.response?.data?.message || error.message || "Upload failed");
      setPreview(""); // Clear preview on error
      if (fileInputRef.current) fileInputRef.current.value = ""; // Reset input
      console.error("Upload error:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files?.[0]);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files?.[0]);
  };

  const handleRemoveImage = () => {
    setPreview("");
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    // You might want to inform the parent component that the image has been removed, e.g., onImageUploaded("")
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Event Poster Image
        </label>
        <span className="text-xs text-slate-500 font-medium">Max 5MB</span>
      </div>
      
      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all duration-300 group cursor-pointer
          ${isDragging 
            ? 'border-blue-500 bg-blue-500/10' 
            : 'border-slate-700 bg-slate-950/30 hover:border-slate-500 hover:bg-slate-950/50'
          }
          ${preview ? 'p-4' : 'p-8'}
        `}
        onClick={() => !preview && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          disabled={isUploading}
          className="hidden"
        />

        {preview ? (
          // --- Preview Mode ---
          <div className="relative flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
            {/* Image Preview */}
            <div className="relative h-24 w-24 flex-shrink-0 rounded-lg overflow-hidden bg-slate-900 border border-slate-700 shadow-md group/preview">
              <img
                src={preview}
                alt="Preview"
                className={`h-full w-full object-cover transition-opacity duration-300 ${isUploading ? 'opacity-50' : ''}`}
                onError={() => setError("Failed to load image preview")}
              />
              
              {/* Loading Overlay */}
              {isUploading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-500"></div>
                </div>
              )}

              {/* Hover Actions (Remove) */}
              {!isUploading && (
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-sm">
                   <button 
                     type="button"
                     onClick={handleRemoveImage}
                     className="p-1.5 bg-red-500/80 text-white rounded-full hover:bg-red-600 transition-colors"
                     title="Remove Image"
                   >
                     <Icons.Trash />
                   </button>
                </div>
              )}
            </div>
            
            {/* File Info & Actions */}
            <div className="flex-1 text-left overflow-hidden">
              <div className="flex items-center gap-2 text-slate-300 font-medium truncate">
                <Icons.Image />
                <span className="truncate">
                  {fileInputRef.current?.files?.[0]?.name || "Selected Image"}
                </span>
              </div>
              
              <p className="text-xs text-slate-500 mt-1">
                {isUploading ? "Uploading..." : "Ready to submit"}
              </p>

              {/* Change Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="mt-3 flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icons.Refresh />
                Change Image
              </button>
            </div>

          </div>
        ) : (
          // --- No Image State ---
          <div className="flex flex-col items-center justify-center pointer-events-none">
            <Icons.CloudUpload />
            <p className="text-slate-300 font-medium">
              <span className="text-blue-400 group-hover:underline">Click to upload</span> or drag and drop
            </p>
            <p className="text-slate-500 text-sm mt-1">
              SVG, PNG, JPG or GIF (max. 800x400px)
            </p>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
           <span className="h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
           {error}
        </div>
      )}

    </div>
  );
};