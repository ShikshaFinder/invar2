import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { listBlobsFromAzure, isAzureStorageConfigured } from "@/lib/azure-storage";

// GET all gallery items from Azure Blob Storage
export async function GET(req: NextRequest) {
  try {
    if (!isAzureStorageConfigured()) {
      return NextResponse.json(
        { error: "Azure Storage is not configured" },
        { status: 500 }
      );
    }

    const blobs = await listBlobsFromAzure();
    
    // Transform to gallery item format
    const galleryItems = blobs.map((blob) => ({
      id: blob.name,
      imageUrl: blob.url,
      title: "Gallery Image",
      createdAt: blob.createdAt.toISOString(),
    }));

    return NextResponse.json(galleryItems);
  } catch (error) {
    console.error("Error fetching gallery items:", error);
    return NextResponse.json(
      { error: "Failed to fetch gallery items" },
      { status: 500 }
    );
  }
}

// POST - Upload is handled by /api/upload/image, this can be removed or kept for compatibility
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Images are uploaded directly via /api/upload/image
    // This endpoint just returns success for compatibility
    return NextResponse.json({ success: true, message: "Use /api/upload/image for uploading" }, {
      status: 200,
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
