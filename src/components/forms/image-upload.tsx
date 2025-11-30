"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ImageUploadProps {
  value?: File[];
  onChange: (files: File[]) => void;
  maxImages?: number;
  className?: string;
}

export function ImageUpload({
  value = [],
  onChange,
  maxImages = 5,
  className,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;

      const fileArray = Array.from(files);
      const imageFiles = fileArray.filter((file) => file.type.startsWith("image/"));

      if (value.length + imageFiles.length > maxImages) {
        alert(`You can only upload up to ${maxImages} images.`);
        return;
      }

      const newFiles = [...value, ...imageFiles];
      onChange(newFiles);

      // Create previews
      imageFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviews((prev) => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    },
    [value, onChange, maxImages]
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
      const newFiles = value.filter((_, i) => i !== index);
      onChange(newFiles);
      setPreviews((prev) => prev.filter((_, i) => i !== index));
    },
    [value, onChange]
  );

  // Sync previews with value when value changes
  useEffect(() => {
    if (value.length === 0 && previews.length > 0) {
      setPreviews([]);
    }
  }, [value.length, previews.length]);

  return (
    <div className={cn("space-y-4", className)}>
      {/* Upload Area */}
      {value.length < maxImages && (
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
            disabled={value.length >= maxImages}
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
              PNG, JPG, GIF up to 10MB each ({value.length}/{maxImages} uploaded)
            </p>
          </label>
        </div>
      )}

      {/* Image Previews */}
      {value.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {value.map((file, index) => {
            const preview = previews[index] || URL.createObjectURL(file);
            return (
              <div
                key={`${file.name}-${index}`}
                className="relative group aspect-square rounded-lg overflow-hidden border border-border bg-muted"
              >
                {preview ? (
                  <Image
                    src={preview}
                    alt={`Preview ${index + 1}`}
                    fill
                    className="object-cover"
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
                >
                  <X className="size-4" />
                </Button>
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2 truncate">
                  {file.name}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
