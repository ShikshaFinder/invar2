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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Video,
  Users,
  Package,
  TrendingUp,
  Calendar,
  PlayCircle,
  Eye,
  Download,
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
  publishedVideos: number;
};

export default function CSRImpactPage() {
  const [videos, setVideos] = useState<ImpactVideo[]>([]);
  const [stats, setStats] = useState<ImpactStats>({
    totalVideos: 0,
    totalPeopleImpacted: 0,
    totalMealsServed: 0,
    publishedVideos: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<ImpactVideo | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await fetch("/api/csr/videos");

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
      const publishedVideos = fetchedVideos.filter(
        (v: ImpactVideo) => v.status === "published"
      ).length;

      setStats({
        totalVideos: fetchedVideos.length,
        totalPeopleImpacted,
        totalMealsServed,
        publishedVideos,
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

  const openVideoDetails = (video: ImpactVideo) => {
    setSelectedVideo(video);
    setIsDetailsOpen(true);
  };

  const closeVideoDetails = () => {
    setIsDetailsOpen(false);
    setSelectedVideo(null);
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

  const publishedVideos = videos.filter((v) => v.status === "published");
  const recentVideos = videos
    .filter((v) => v.status === "published")
    .slice(0, 3);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="size-8 animate-spin text-[var(--bhamasha-primary-vibrant)]" />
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
      {/* Video Details Modal */}
      <Dialog
        open={isDetailsOpen}
        onOpenChange={(open) =>
          open ? setIsDetailsOpen(true) : closeVideoDetails()
        }
      >
        <DialogContent className="max-w-4xl">
          {selectedVideo && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Video className="size-5 text-[var(--bhamasha-primary-vibrant)]" />
                  {selectedVideo.title}
                </DialogTitle>
                <DialogDescription>
                  Published on {formatDate(selectedVideo.createdAt)}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {/* Video Player Placeholder */}
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                  {selectedVideo.thumbnailUrl ? (
                    <Image
                      src={selectedVideo.thumbnailUrl}
                      alt={selectedVideo.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <PlayCircle className="size-24 text-muted-foreground" />
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button
                      size="lg"
                      className="rounded-full"
                      onClick={() =>
                        window.open(selectedVideo.videoUrl, "_blank")
                      }
                    >
                      <PlayCircle className="size-6 mr-2" />
                      Play Video
                    </Button>
                  </div>
                </div>

                {/* Video Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <Users className="size-6 mx-auto mb-2 text-[var(--bhamasha-primary-vibrant)]" />
                    <p className="text-2xl font-bold">
                      {selectedVideo.peopleImpacted?.toLocaleString() || "-"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      People Impacted
                    </p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Package className="size-6 mx-auto mb-2 text-green-600" />
                    <p className="text-2xl font-bold">
                      {selectedVideo.mealsServed?.toLocaleString() || "-"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Meals Served
                    </p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Video className="size-6 mx-auto mb-2 text-blue-600" />
                    <p className="text-2xl font-bold">
                      {formatDuration(selectedVideo.duration)}
                    </p>
                    <p className="text-xs text-muted-foreground">Duration</p>
                  </div>
                </div>

                {/* Description */}
                {selectedVideo.description && (
                  <div>
                    <h4 className="font-semibold mb-2">Description</h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedVideo.description}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleShare(selectedVideo)}
                  >
                    <Share2 className="size-4 mr-2" />
                    Share
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() =>
                      window.open(selectedVideo.videoUrl, "_blank")
                    }
                  >
                    <Download className="size-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-purple-600 text-white">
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
                <p className="text-sm text-white/80">Total Videos</p>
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Videos
              </CardTitle>
              <Video className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalVideos}</div>
              <p className="text-xs text-muted-foreground">
                {stats.publishedVideos} published
              </p>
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
              <p className="text-xs text-muted-foreground">Across all videos</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Impact Score
              </CardTitle>
              <TrendingUp className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">High</div>
              <p className="text-xs text-muted-foreground">Growing impact</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Video Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All Videos</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
        </TabsList>

        {/* All Videos */}
        <TabsContent value="all" className="mt-6">
          {videos.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Video className="size-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No videos yet</h3>
                <p className="text-sm text-muted-foreground">
                  Impact videos will appear here once created
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card
                    className="h-full hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden"
                    onClick={() => openVideoDetails(video)}
                  >
                    <div className="relative aspect-video bg-muted">
                      {video.thumbnailUrl ? (
                        <Image
                          src={video.thumbnailUrl}
                          alt={video.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <PlayCircle className="size-16 text-muted-foreground" />
                        </div>
                      )}
                      <Badge className="absolute top-2 right-2 bg-black/70 text-white">
                        {formatDuration(video.duration)}
                      </Badge>
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-lg line-clamp-2">
                            {video.title}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            <Calendar className="size-3" />
                            {formatDate(video.createdAt)}
                          </CardDescription>
                        </div>
                        <Badge
                          variant={
                            video.status === "published"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {video.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {video.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {video.description}
                        </p>
                      )}

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="size-4 text-muted-foreground" />
                          <span className="font-medium">
                            {video.peopleImpacted?.toLocaleString() || 0} people
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Package className="size-4 text-muted-foreground" />
                          <span className="font-medium">
                            {video.mealsServed?.toLocaleString() || 0} meals
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(video.videoUrl, "_blank");
                          }}
                        >
                          <Eye className="size-4 mr-2" />
                          Watch
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleShare(video);
                          }}
                        >
                          <Share2 className="size-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Published Videos */}
        <TabsContent value="published" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card
                  className="h-full hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden"
                  onClick={() => openVideoDetails(video)}
                >
                  <div className="relative aspect-video bg-muted">
                    {video.thumbnailUrl ? (
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <PlayCircle className="size-16 text-muted-foreground" />
                      </div>
                    )}
                    <Badge className="absolute top-2 right-2 bg-black/70 text-white">
                      {formatDuration(video.duration)}
                    </Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-2">
                      {video.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <Calendar className="size-3" />
                      {formatDate(video.createdAt)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm mb-4">
                      <div className="flex items-center gap-2">
                        <Users className="size-4 text-muted-foreground" />
                        <span>
                          {video.peopleImpacted?.toLocaleString() || 0}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package className="size-4 text-muted-foreground" />
                        <span>{video.mealsServed?.toLocaleString() || 0}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(video.videoUrl, "_blank");
                      }}
                    >
                      <Eye className="size-4 mr-2" />
                      Watch Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Recent Videos */}
        <TabsContent value="recent" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card
                  className="h-full hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden"
                  onClick={() => openVideoDetails(video)}
                >
                  <div className="relative aspect-video bg-muted">
                    {video.thumbnailUrl ? (
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <PlayCircle className="size-16 text-muted-foreground" />
                      </div>
                    )}
                    <Badge className="absolute top-2 right-2 bg-black/70 text-white">
                      {formatDuration(video.duration)}
                    </Badge>
                    <Badge className="absolute top-2 left-2 bg-green-600">
                      New
                    </Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-2">
                      {video.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <Calendar className="size-3" />
                      {formatDate(video.createdAt)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm mb-4">
                      <div className="flex items-center gap-2">
                        <Users className="size-4 text-muted-foreground" />
                        <span>
                          {video.peopleImpacted?.toLocaleString() || 0}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package className="size-4 text-muted-foreground" />
                        <span>{video.mealsServed?.toLocaleString() || 0}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(video.videoUrl, "_blank");
                      }}
                    >
                      <Eye className="size-4 mr-2" />
                      Watch Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
