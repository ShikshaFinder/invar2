import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { deleteFromAzureBlob, isAzureStorageConfigured } from "@/lib/azure-storage";

// DELETE - Delete gallery image from Azure Blob Storage (Admin only)
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!isAzureStorageConfigured()) {
      return NextResponse.json(
        { error: "Azure Storage is not configured" },
        { status: 500 }
      );
    }

    // Await params in Next.js 15
    const { id } = await params;
    
    // Decode the URL-encoded blob name
    const blobName = decodeURIComponent(id);
    
    // Construct the full URL for the blob
    const containerName = process.env.AZURE_STORAGE_CONTAINER_NAME || "images";
    const accountName = process.env.AZURE_STORAGE_CONNECTION_STRING?.match(/AccountName=([^;]+)/)?.[1];
    
    if (!accountName) {
      return NextResponse.json(
        { error: "Azure Storage account name not found" },
        { status: 500 }
      );
    }
    
    const blobUrl = `https://${accountName}.blob.core.windows.net/${containerName}/${blobName}`;

    await deleteFromAzureBlob(blobUrl);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting gallery item:", error);
    return NextResponse.json(
      { error: "Failed to delete gallery item" },
      { status: 500 }
    );
  }
}
