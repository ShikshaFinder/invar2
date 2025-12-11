import { listBlobsFromAzure, isAzureStorageConfigured } from "@/lib/azure-storage";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default async function GalleryPage() {
  let photos: { url: string; name: string; createdAt: Date }[] = [];
  let error = null;

  try {
    if (isAzureStorageConfigured()) {
      photos = await listBlobsFromAzure();
    } else {
      error = "Azure Storage is not configured";
    }
  } catch (e) {
    console.error("Error fetching gallery:", e);
    error = "Failed to load gallery images";
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Link href="/about">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to About
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Our Work Gallery
          </h1>
          <p className="text-lg text-gray-600">
            Visual stories of our impact in the community
          </p>
        </div>

        {error ? (
          <div className="text-center py-16">
            <p className="text-red-500 text-lg">{error}</p>
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No photos available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {photos.map((photo) => (
              <div
                key={photo.name}
                className="group relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={photo.url}
                  alt="Donation work"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
