import { NextRequest, NextResponse } from "next/server";
import { uploadToAzureBlob, isAzureStorageConfigured } from "@/lib/azure-storage";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/gif",
  "image/webp",
];

export async function POST(request: NextRequest) {
  try {
    // Check if Azure Storage is configured
    if (!isAzureStorageConfigured()) {
      return NextResponse.json(
        { error: "Azure Storage is not configured" },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "No files provided" },
        { status: 400 }
      );
    }

    // Validate files
    for (const file of files) {
      // Check file type
      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        return NextResponse.json(
          {
            error: `Invalid file type: ${file.name}. Only images (JPEG, PNG, GIF, WebP) are allowed.`,
          },
          { status: 400 }
        );
      }

      // Check file size
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          {
            error: `File too large: ${file.name}. Maximum size is 10MB.`,
          },
          { status: 400 }
        );
      }
    }

    // Upload all files to Azure Blob Storage
    const uploadPromises = files.map((file) => uploadToAzureBlob(file));
    const urls = await Promise.all(uploadPromises);

    return NextResponse.json({
      success: true,
      urls,
      count: urls.length,
    });
  } catch (error) {
    console.error("Error uploading images:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to upload images to Azure Blob Storage",
      },
      { status: 500 }
    );
  }
}
