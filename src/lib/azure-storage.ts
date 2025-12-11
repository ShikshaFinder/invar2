import { BlobServiceClient, ContainerClient } from "@azure/storage-blob";
import { v4 as uuidv4 } from "uuid";

const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;
const containerName = process.env.AZURE_STORAGE_CONTAINER_NAME || "images";

if (!connectionString) {
  console.warn(
    "AZURE_STORAGE_CONNECTION_STRING is not set. Azure Blob Storage uploads will fail."
  );
}

let blobServiceClient: BlobServiceClient | null = null;
let containerClient: ContainerClient | null = null;

/**
 * Get or create the BlobServiceClient instance
 */
function getBlobServiceClient(): BlobServiceClient {
  if (!connectionString) {
    throw new Error("Azure Storage connection string is not configured");
  }

  if (!blobServiceClient) {
    blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
  }

  return blobServiceClient;
}

/**
 * Get or create the ContainerClient instance
 */
async function getContainerClient(): Promise<ContainerClient> {
  if (!containerClient) {
    const serviceClient = getBlobServiceClient();
    containerClient = serviceClient.getContainerClient(containerName);

    // Ensure container exists
    const exists = await containerClient.exists();
    if (!exists) {
      await containerClient.create({
        access: "blob", // Public read access
      });
    }
  }

  return containerClient;
}

/**
 * Generate a unique blob name
 */
function generateBlobName(originalFilename: string): string {
  const timestamp = Date.now();
  const uuid = uuidv4();
  const extension = originalFilename.split(".").pop() || "";
  const sanitizedFilename = originalFilename
    .replace(/[^a-zA-Z0-9.-]/g, "_")
    .substring(0, 50);
  
  return `${timestamp}-${uuid}-${sanitizedFilename}`;
}

/**
 * Upload a file to Azure Blob Storage
 * @param file - The file to upload
 * @param customBlobName - Optional custom blob name. If not provided, a unique name will be generated.
 * @returns The URL of the uploaded blob
 */
export async function uploadToAzureBlob(
  file: File,
  customBlobName?: string
): Promise<string> {
  try {
    const container = await getContainerClient();
    const blobName = customBlobName || generateBlobName(file.name);
    const blockBlobClient = container.getBlockBlobClient(blobName);

  // Convert File to Buffer for Node.js environment
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Upload the file
  await blockBlobClient.upload(buffer, buffer.length, {
    blobHTTPHeaders: {
      blobContentType: file.type,
    },
  });

  // Return the blob URL
  return blockBlobClient.url;
  } catch (error) {
    console.error("Error uploading to Azure Blob Storage:", error);
    throw new Error(
      `Failed to upload file to Azure Blob Storage: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

/**
 * Delete a blob from Azure Blob Storage
 * @param blobUrl - The URL of the blob to delete
 */
export async function deleteFromAzureBlob(blobUrl: string): Promise<void> {
  try {
    const container = await getContainerClient();
    
    // Extract blob name from URL
    const urlParts = blobUrl.split("/");
    const blobName = urlParts.slice(-1)[0];
    
    const blockBlobClient = container.getBlockBlobClient(blobName);
    await blockBlobClient.delete();
  } catch (error) {
    console.error("Error deleting from Azure Blob Storage:", error);
    throw new Error(
      `Failed to delete blob from Azure Blob Storage: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

/**
 * Check if Azure Storage is configured
 */
export function isAzureStorageConfigured(): boolean {
  return !!connectionString;
}

/**
 * List all blobs from Azure Blob Storage (for gallery images)
 * @returns Array of blob URLs and names
 */
export async function listBlobsFromAzure(): Promise<{ url: string; name: string; createdAt: Date }[]> {
  try {
    const container = await getContainerClient();
    const blobs: { url: string; name: string; createdAt: Date }[] = [];
    
    for await (const blob of container.listBlobsFlat({ includeMetadata: true })) {
      const blockBlobClient = container.getBlockBlobClient(blob.name);
      blobs.push({
        url: blockBlobClient.url,
        name: blob.name,
        createdAt: blob.properties.createdOn || new Date(),
      });
    }
    
    // Sort by creation date, newest first
    blobs.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    
    return blobs;
  } catch (error) {
    console.error("Error listing blobs from Azure Blob Storage:", error);
    throw new Error(
      `Failed to list blobs from Azure Blob Storage: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}
