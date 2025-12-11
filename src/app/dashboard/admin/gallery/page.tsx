"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Upload, Loader2, X, Trash2 } from "lucide-react";
import Image from "next/image";

interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  createdAt: string;
}

export default function GalleryManagement() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [selectedImages, setSelectedImages] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/gallery");
      if (response.ok) {
        const data = await response.json();
        console.log("Gallery data from API:", data);
        // Check if data is an array and has valid items
        if (Array.isArray(data)) {
          setGallery(data);
        } else if (data.error) {
          console.error("API error:", data.error);
          toast.error(data.error);
        }
      } else {
        const errorData = await response.json();
        console.error("API response error:", errorData);
        toast.error(errorData.error || "Failed to fetch gallery");
      }
    } catch (error) {
      console.error("Error fetching gallery:", error);
      toast.error("Failed to fetch gallery items");
    } finally {
      setLoading(false);
    }
  };

  const handleFilesSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (files.length === 0) return;

    // Validate file types and sizes
    const validFiles = files.filter((file) => {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} is not an image file`);
        return false;
      }
      if (file.size > 10 * 1024 * 1024) {
        // 10MB limit
        toast.error(`${file.name} exceeds 10MB limit`);
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    setSelectedFiles(validFiles);

    // Create preview URLs
    const previews = validFiles.map((file) => URL.createObjectURL(file));
    setPreviewUrls(previews);
  };

  const handleRemovePreview = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => {
      URL.revokeObjectURL(prev[index]); // Clean up memory
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleUploadImages = async (): Promise<string[]> => {
    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append("files", file);
    });

    const response = await fetch("/api/upload/image", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to upload images");
    }

    const data = await response.json();
    return data.urls;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedFiles.length === 0) {
      toast.error("Please select at least one image");
      return;
    }

    setUploading(true);

    try {
      // Upload all images to Azure
      await handleUploadImages();

      toast.success(
        selectedFiles.length > 1
          ? `${selectedFiles.length} photos uploaded successfully!`
          : "Photo uploaded successfully!"
      );

      // Reset form
      setSelectedFiles([]);
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
      setPreviewUrls([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      // Refresh gallery
      fetchGallery();
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to upload photos");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this photo?")) return;

    try {
      const response = await fetch(`/api/admin/gallery/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Photo deleted successfully!");
        fetchGallery();
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to delete photo");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to delete photo");
    }
  };

  const toggleImageSelection = (id: string) => {
    setSelectedImages((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const toggleSelectAll = () => {
    if (selectedImages.size === gallery.length) {
      setSelectedImages(new Set());
    } else {
      setSelectedImages(new Set(gallery.map((item) => item.id)));
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedImages.size === 0) {
      toast.error("No images selected");
      return;
    }

    if (!confirm(`Are you sure you want to delete ${selectedImages.size} photo(s)?`)) return;

    setDeleting(true);
    let successCount = 0;
    let failCount = 0;

    for (const id of selectedImages) {
      try {
        const response = await fetch(`/api/admin/gallery/${encodeURIComponent(id)}`, {
          method: "DELETE",
        });

        if (response.ok) {
          successCount++;
        } else {
          failCount++;
        }
      } catch (error) {
        failCount++;
      }
    }

    setDeleting(false);
    setSelectedImages(new Set());

    if (successCount > 0) {
      toast.success(`${successCount} photo(s) deleted successfully!`);
    }
    if (failCount > 0) {
      toast.error(`Failed to delete ${failCount} photo(s)`);
    }

    fetchGallery();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload New Photos</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Select Images
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFilesSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                >
                  <Upload className="w-4 h-4" />
                  Choose Images
                </label>
                <p className="text-sm text-gray-500 mt-2">
                  Select one or multiple images (Max 10MB each)
                </p>
              </div>

              {/* Preview Grid */}
              {previewUrls.length > 0 && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {previewUrls.map((url, index) => (
                    <div key={index} className="relative group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={url}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-40 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemovePreview(index)}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 text-center rounded-b-lg">
                        {selectedFiles[index]?.name || `Image ${index + 1}`}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button
              type="submit"
              disabled={uploading || selectedFiles.length === 0}
              className="w-full"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Uploading {selectedFiles.length} photo
                  {selectedFiles.length > 1 ? "s" : ""}...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload{" "}
                  {selectedFiles.length > 0
                    ? `${selectedFiles.length} Photo${
                        selectedFiles.length > 1 ? "s" : ""
                      }`
                    : "Photos"}
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Gallery ({gallery.length} photos)</CardTitle>
          {gallery.length > 0 && (
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedImages.size === gallery.length && gallery.length > 0}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded border-gray-300"
                />
                <span className="text-sm">Select All</span>
              </label>
              {selectedImages.size > 0 && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDeleteSelected}
                  disabled={deleting}
                >
                  {deleting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete Selected ({selectedImages.size})
                    </>
                  )}
                </Button>
              )}
            </div>
          )}
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : gallery.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No photos uploaded yet. Upload some photos to get started!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {gallery.map((item) => (
                <div 
                  key={item.id} 
                  className={`group relative h-48 rounded-lg overflow-hidden bg-gray-200 cursor-pointer ${
                    selectedImages.has(item.id) ? "ring-2 ring-blue-500" : ""
                  }`}
                  onClick={() => toggleImageSelection(item.id)}
                >
                  {/* Checkbox */}
                  <div className="absolute top-2 left-2 z-10">
                    <input
                      type="checkbox"
                      checked={selectedImages.has(item.id)}
                      onChange={() => toggleImageSelection(item.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-5 h-5 rounded border-gray-300 cursor-pointer"
                    />
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error("Image failed to load:", item.imageUrl);
                    }}
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(item.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}