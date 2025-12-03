"use client";

import { useCallback, useState, useEffect } from "react";
import Image from "next/image";
import { Upload, X, Image as ImageIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ImageUploadProps {
  value?: File[] | string[];
  onChange: (files: File[] | string[]) => void;
  onUpload?: (urls: string[]) => void;
  maxImages?: number;
  className?: string;
  autoUpload?: boolean;
}

export function ImageUpload({
  value = [],
  onChange,
  onUpload,
  maxImages = 5,
  className,
  autoUpload = false,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  
  // Determine if value is URLs or Files
  const isUrlArray = value.length > 0 && typeof value[0] === "string";
  const urlArray = isUrlArray ? (value as string[]) : [];
  const fileArray = !isUrlArray ? (value as File[]) : [];
  const currentCount = isUrlArray ? urlArray.length : fileArray.length;
  const displayItems = isUrlArray ? urlArray : fileArray;

  const uploadFiles = useCallback(
    async (files: File[]) => {
      if (files.length === 0) return;

      setIsUploading(true);
      try {
        const formData = new FormData();
        files.forEach((file) => {
          formData.append("files", file);
        });

        const response = await fetch("/api/upload/image", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Failed to upload images");
        }

        const data = await response.json();
        const urls = data.urls as string[];

        setUploadedUrls((prev: string[]) => [...prev, ...urls]);
        
        if (onUpload) {
          onUpload(urls);
        }

        // If autoUpload, update value with URLs
        if (autoUpload) {
          onChange([...urlArray, ...urls]);
        } else {
          // Otherwise, keep files in value
          onChange([...fileArray, ...files]);
        }

        toast.success("Images uploaded successfully");
      } catch (error) {
        console.error("Error uploading images:", error);
        toast.error(
          error instanceof Error ? error.message : "Failed to upload images"
        );
      } finally {
        setIsUploading(false);
      }
    },
    [autoUpload, onUpload, onChange, urlArray, fileArray]
  );

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files) return;

      const fileArray = Array.from(files);
      const imageFiles = fileArray.filter((file) => file.type.startsWith("image/"));

      if (currentCount + imageFiles.length > maxImages) {
        toast.error(`You can only upload up to ${maxImages} images.`);
        return;
      }

      // Create previews
      imageFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviews((prev) => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });

      if (autoUpload) {
        // Upload immediately
        await uploadFiles(imageFiles);
      } else {
        // Just add to value
        onChange([...fileArray, ...imageFiles]);
      }
    },
    [currentCount, maxImages, onChange, autoUpload, uploadFiles, fileArray]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const removeImage = useCallback(
    (index: number) => {
      if (isUrlArray) {
        const newUrls = urlArray.filter((_, i) => i !== index);
        onChange(newUrls);
        setUploadedUrls((prev) => prev.filter((_, i) => i !== index));
      } else {
        const newFiles = fileArray.filter((_, i) => i !== index);
        onChange(newFiles);
        setPreviews((prev) => prev.filter((_, i) => i !== index));
      }
    },
    [isUrlArray, urlArray, fileArray, onChange]
  );

  // Sync previews with value when value changes
  useEffect(() => {
    if (value.length === 0) {
      setPreviews([]);
      setUploadedUrls([]);
    }
  }, [value.length]);

  // Update uploadedUrls when urlArray changes externally
  useEffect(() => {
    if (isUrlArray) {
      setUploadedUrls(urlArray);
    }
  }, [isUrlArray, urlArray]);

  return (
    <div className={cn("space-y-4", className)}>
      {/* Upload Area */}
      {currentCount < maxImages && (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 cursor-pointer",
            isDragging
              ? "border-[var(--bhamasha-primary-vibrant)] bg-[var(--bhamasha-primary-soft)]"
              : "border-border hover:border-[var(--bhamasha-primary-vibrant)]/50 hover:bg-[var(--bhamasha-primary-soft)]/30"
          )}
        >
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
            id="image-upload-input"
            disabled={currentCount >= maxImages || isUploading}
          />
          <label
            htmlFor="image-upload-input"
            className="flex flex-col items-center justify-center cursor-pointer"
          >
            <div
              className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors",
                isDragging
                  ? "bg-[var(--bhamasha-primary-vibrant)]"
                  : "bg-[var(--bhamasha-primary-soft)]"
              )}
            >
              <Upload
                className={cn(
                  "size-8",
                  isDragging
                    ? "text-white"
                    : "text-[var(--bhamasha-primary-vibrant)]"
                )}
              />
            </div>
            <p className="text-sm font-medium text-foreground mb-1">
              {isDragging ? "Drop images here" : "Click to upload or drag and drop"}
            </p>
            <p className="text-xs text-muted-foreground">
              PNG, JPG, GIF up to 10MB each ({currentCount}/{maxImages} uploaded)
            </p>
            {isUploading && (
              <div className="flex items-center justify-center gap-2 mt-2">
                <Loader2 className="size-4 animate-spin text-[var(--bhamasha-primary-vibrant)]" />
                <span className="text-xs text-muted-foreground">Uploading...</span>
              </div>
            )}
          </label>
        </div>
      )}

      {/* Image Previews */}
      {displayItems.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {displayItems.map((item: string | File, index: number) => {
            const isUrl = typeof item === "string";
            const imageSrc = isUrl
              ? item
              : previews[index] || URL.createObjectURL(item as File);
            const displayName = isUrl
              ? `Image ${index + 1}`
              : (item as File).name;

            return (
              <div
                key={isUrl ? `url-${index}` : `file-${index}`}
                className="relative group aspect-square rounded-lg overflow-hidden border border-border bg-muted"
              >
                {imageSrc ? (
                  <Image
                    src={imageSrc}
                    alt={`Preview ${index + 1}`}
                    fill
                    className="object-cover"
                    unoptimized={isUrl && imageSrc.startsWith("http")}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="size-8 text-muted-foreground" />
                  </div>
                )}
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 size-8 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  onClick={() => removeImage(index)}
                  disabled={isUploading}
                >
                  <X className="size-4" />
                </Button>
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2 truncate">
                  {displayName}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
