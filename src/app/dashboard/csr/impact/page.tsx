"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Video,
  Users,
  Package,
  TrendingUp,
  Calendar,
  PlayCircle,
  Eye,
  Share2,
  Loader2,
} from "lucide-react";

type ImpactVideo = {
  id: string;
  title: string;
  description: string | null;
  videoUrl: string;
  thumbnailUrl: string | null;
  duration: number | null;
  peopleImpacted: number | null;
  mealsServed: number | null;
  status: string;
  createdAt: string;
};

type ImpactStats = {
  totalVideos: number;
  totalPeopleImpacted: number;
  totalMealsServed: number;
};

export default function CSRImpactPage() {
  const [videos, setVideos] = useState<ImpactVideo[]>([]);
  const [stats, setStats] = useState<ImpactStats>({
    totalVideos: 0,
    totalPeopleImpacted: 0,
    totalMealsServed: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await fetch("/api/csr/videos?status=published");

      if (!response.ok) {
        throw new Error("Failed to fetch impact content");
      }

      const data = await response.json();
      const fetchedVideos = data.videos || [];

      setVideos(fetchedVideos);

      const totalPeopleImpacted = fetchedVideos.reduce(
        (sum: number, v: ImpactVideo) => sum + (v.peopleImpacted || 0),
        0
      );
      const totalMealsServed = fetchedVideos.reduce(
        (sum: number, v: ImpactVideo) => sum + (v.mealsServed || 0),
        0
      );

      setStats({
        totalVideos: fetchedVideos.length,
        totalPeopleImpacted,
        totalMealsServed,
      });

      setIsLoading(false);
    } catch (error) {
      console.error("Failed to fetch videos:", error);
      setError("Failed to load impact videos");
      setIsLoading(false);
    }
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatDuration = (seconds: number | null) => {
    if (!seconds) return "-";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };

  const handleShare = (video: ImpactVideo) => {
    if (navigator.share) {
      navigator.share({
        title: video.title,
        text: video.description || "",
        url: video.videoUrl,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(video.videoUrl);
      alert("Video link copied to clipboard!");
    }
  };

  const getYouTubeEmbedUrl = (url: string): string | null => {
    try {
      // Handle youtube.com/watch?v=
      const watchMatch = url.match(/[?&]v=([^&]+)/);
      if (watchMatch) {
        return `https://www.youtube.com/embed/${watchMatch[1]}`;
      }

      // Handle youtu.be/
      const shortMatch = url.match(/youtu\.be\/([^?]+)/);
      if (shortMatch) {
        return `https://www.youtube.com/embed/${shortMatch[1]}`;
      }

      // Handle youtube.com/embed/
      const embedMatch = url.match(/youtube\.com\/embed\/([^?]+)/);
      if (embedMatch) {
        return url;
      }

      return null;
    } catch (error) {
      console.error("Error parsing YouTube URL:", error);
      return null;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="size-8 animate-spin text-bhamasha-primary-vibrant" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Video className="size-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-lg font-semibold mb-2">
            Unable to load impact content
          </p>
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-linear-to-r from-bhamasha-primary-vibrant to-purple-600 text-white">
          <CardHeader>
            <CardTitle className="text-2xl">Your Impact Stories</CardTitle>
            <CardDescription className="text-white/80">
              See how your contributions are making a difference
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-3xl font-bold">{stats.totalVideos}</p>
                <p className="text-sm text-white/80">Impact Videos</p>
              </div>
              <div>
                <p className="text-3xl font-bold">
                  {stats.totalPeopleImpacted.toLocaleString()}
                </p>
                <p className="text-sm text-white/80">People Impacted</p>
              </div>
              <div>
                <p className="text-3xl font-bold">
                  {stats.totalMealsServed.toLocaleString()}
                </p>
                <p className="text-sm text-white/80">Meals Served</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Impact Videos
              </CardTitle>
              <Video className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalVideos}</div>
              <p className="text-xs text-muted-foreground">Stories of change</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                People Helped
              </CardTitle>
              <Users className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {stats.totalPeopleImpacted.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">Total reach</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Meals Served
              </CardTitle>
              <Package className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {stats.totalMealsServed.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Through your support
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Video Grid */}
      {videos.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Video className="size-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No impact videos yet</h3>
            <p className="text-sm text-muted-foreground">
              Impact videos will appear here once created by Bhamasha
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="overflow-hidden h-full">
                {/* Embedded Video Player */}
                <div className="relative aspect-video bg-muted">
                  {getYouTubeEmbedUrl(video.videoUrl) ? (
                    <iframe
                      src={getYouTubeEmbedUrl(video.videoUrl)!}
                      title={video.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : video.thumbnailUrl ? (
                    <>
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <Button
                          size="sm"
                          className="rounded-full"
                          onClick={() => window.open(video.videoUrl, "_blank")}
                        >
                          <PlayCircle className="size-5 mr-2" />
                          Play Video
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full bg-muted">
                      <Button
                        size="sm"
                        className="rounded-full"
                        onClick={() => window.open(video.videoUrl, "_blank")}
                      >
                        <PlayCircle className="size-5 mr-2" />
                        Play Video
                      </Button>
                    </div>
                  )}
                  <Badge className="absolute top-2 right-2 bg-black/70 text-white text-xs">
                    {formatDuration(video.duration)}
                  </Badge>
                </div>

                <CardHeader className="p-4">
                  <CardTitle className="text-base line-clamp-2">
                    {video.title}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-1 text-xs">
                    <Calendar className="size-3" />
                    {formatDate(video.createdAt)}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 p-4 pt-0">
                  {video.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {video.description}
                    </p>
                  )}

                  {/* Impact Stats */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-2 border rounded-lg bg-muted/50">
                      <Users className="size-4 mx-auto mb-1 text-green-600" />
                      <p className="text-sm font-bold">
                        {video.peopleImpacted?.toLocaleString() || 0}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        People
                      </p>
                    </div>
                    <div className="text-center p-2 border rounded-lg bg-muted/50">
                      <Package className="size-4 mx-auto mb-1 text-blue-600" />
                      <p className="text-sm font-bold">
                        {video.mealsServed?.toLocaleString() || 0}
                      </p>
                      <p className="text-[10px] text-muted-foreground">Meals</p>
                    </div>
                    <div className="text-center p-2 border rounded-lg bg-muted/50">
                      <Video className="size-4 mx-auto mb-1 text-purple-600" />
                      <p className="text-sm font-bold">
                        {formatDuration(video.duration)}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Duration
                      </p>
                    </div>
                  </div>

                  {/* Share Button */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => handleShare(video)}
                  >
                    <Share2 className="size-3 mr-2" />
                    Share Video
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
