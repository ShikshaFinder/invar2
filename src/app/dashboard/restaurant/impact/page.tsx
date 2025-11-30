"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MapPin, Users, MessageSquare, Video, Image as ImageIcon, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Placeholder data
const impactItems = [
  {
    id: "1",
    type: "photo" as const,
    title: "Children enjoying nutritious meals",
    content: "Your food donation reached 25 children at the local orphanage. Thank you for making a difference!",
    mediaUrl: "/images/hero-image.jpg",
    location: "Ahmedabad Orphanage",
    peopleFed: 25,
    date: new Date("2024-01-15"),
  },
  {
    id: "2",
    type: "testimonial" as const,
    title: "Grateful Message from NGO",
    content: "We are incredibly grateful for your consistent donations. Your surplus food has helped us feed over 200 people this month. Your generosity is truly making a difference in our community.",
    author: "Priya Sharma, Director",
    organization: "Ahmedabad Food Relief",
    date: new Date("2024-01-14"),
  },
  {
    id: "3",
    type: "impact" as const,
    title: "Impact Update",
    content: "Your food helped feed 54 children this week at 3 different locations in Ahmedabad.",
    location: "Multiple Locations",
    peopleFed: 54,
    date: new Date("2024-01-13"),
  },
  {
    id: "4",
    type: "acknowledgment" as const,
    title: "Certificate of Appreciation",
    content: "In recognition of your outstanding contribution to food security and community welfare. Your donations have directly impacted 2,468 lives.",
    organization: "Bhamasha Trust",
    date: new Date("2024-01-12"),
  },
  {
    id: "5",
    type: "photo" as const,
    title: "Community meal distribution",
    content: "Your mixed meal donation was distributed to 30 families in the slum area. The food was fresh and nutritious.",
    mediaUrl: "/images/hero-image.jpg",
    location: "Slum Area, Ahmedabad",
    peopleFed: 30,
    date: new Date("2024-01-11"),
  },
  {
    id: "6",
    type: "video" as const,
    title: "Thank you video from beneficiaries",
    content: "Watch how your donations are bringing smiles to families in need.",
    mediaUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
    location: "Community Center",
    peopleFed: 40,
    date: new Date("2024-01-10"),
  },
  {
    id: "7",
    type: "testimonial" as const,
    title: "Personal Story",
    content: "As a single mother, receiving food donations has been a blessing. Thank you for helping families like mine during difficult times.",
    author: "Anonymous Beneficiary",
    date: new Date("2024-01-09"),
  },
  {
    id: "8",
    type: "impact" as const,
    title: "Weekly Impact Summary",
    content: "This week, your donations reached 234 people across 5 locations. Your consistent support is creating lasting change.",
    location: "Ahmedabad",
    peopleFed: 234,
    date: new Date("2024-01-08"),
  },
  {
    id: "9",
    type: "photo" as const,
    title: "Elderly care center meal",
    content: "Your food donation provided warm meals to 20 elderly residents at the care center.",
    mediaUrl: "/images/hero-image.jpg",
    location: "Elderly Care Center",
    peopleFed: 20,
    date: new Date("2024-01-07"),
  },
];

const typeConfig = {
  photo: {
    icon: ImageIcon,
    label: "Photo",
    color: "bg-blue-100 text-blue-800 border-blue-200",
  },
  video: {
    icon: Video,
    label: "Video",
    color: "bg-purple-100 text-purple-800 border-purple-200",
  },
  testimonial: {
    icon: MessageSquare,
    label: "Testimonial",
    color: "bg-green-100 text-green-800 border-green-200",
  },
  acknowledgment: {
    icon: Award,
    label: "Acknowledgment",
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  impact: {
    icon: Heart,
    label: "Impact",
    color: "bg-pink-100 text-pink-800 border-pink-200",
  },
};

export default function ImpactFeedPage() {
  const allItems = impactItems;
  const photos = impactItems.filter((item) => item.type === "photo");
  const videos = impactItems.filter((item) => item.type === "video");
  const testimonials = impactItems.filter((item) => item.type === "testimonial");

  const renderImpactItem = (item: typeof impactItems[0], index: number) => {
    const config = typeConfig[item.type];
    const Icon = config.icon;

    return (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-border/50">
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={`${config.color} border`}>
                    <Icon className="size-3 mr-1" />
                    {config.label}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </div>
            </div>
            <CardDescription>
              {item.date.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {item.type === "photo" && item.mediaUrl && (
              <div className="relative w-full h-48 rounded-lg overflow-hidden bg-muted">
                <Image
                  src={item.mediaUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {item.type === "video" && item.mediaUrl && (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted">
                <iframe
                  src={item.mediaUrl}
                  title={item.title}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            <p className="text-foreground leading-relaxed">{item.content}</p>

            {item.location && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4" />
                <span>{item.location}</span>
              </div>
            )}

            {item.peopleFed && (
              <div className="flex items-center gap-2 text-sm font-medium text-[var(--bhamasha-primary-vibrant)]">
                <Users className="size-4" />
                <span>{item.peopleFed} people fed</span>
              </div>
            )}

            {item.author && (
              <div className="pt-2 border-t border-border/50">
                <p className="text-sm font-medium text-foreground">{item.author}</p>
                {item.organization && (
                  <p className="text-xs text-muted-foreground">{item.organization}</p>
                )}
              </div>
            )}

            {item.organization && !item.author && (
              <div className="pt-2 border-t border-border/50">
                <p className="text-sm font-medium text-foreground">{item.organization}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-gradient-to-br from-[var(--bhamasha-green-soft)] to-white border-[var(--bhamasha-green)]/20">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[var(--bhamasha-green)] flex items-center justify-center">
                <Heart className="size-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Your Impact Feed</CardTitle>
                <CardDescription>
                  See how your donations are making a real difference in people's lives
                </CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="photos">Photos</TabsTrigger>
          <TabsTrigger value="videos">Videos</TabsTrigger>
          <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allItems.map((item, index) => renderImpactItem(item, index))}
          </div>
        </TabsContent>

        <TabsContent value="photos" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((item, index) => renderImpactItem(item, index))}
          </div>
        </TabsContent>

        <TabsContent value="videos" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((item, index) => renderImpactItem(item, index))}
          </div>
        </TabsContent>

        <TabsContent value="testimonials" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item, index) => renderImpactItem(item, index))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
