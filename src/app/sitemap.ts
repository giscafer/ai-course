import type { MetadataRoute } from "next";
import { lessons } from "@/data/lessons";
import { tracks } from "@/data/tracks";

const baseUrl = "https://ai-course.giscafer.com";
const lastModified = new Date("2026-12-23T00:00:00Z");

const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/path", priority: 0.9, changeFrequency: "weekly" },
  { path: "/guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/customize", priority: 0.7, changeFrequency: "monthly" },
  { path: "/materials", priority: 0.6, changeFrequency: "monthly" },
  { path: "/resources", priority: 0.7, changeFrequency: "monthly" },
  { path: "/references", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...tracks.map((track) => ({
      url: `${baseUrl}/tracks/${track.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...lessons.map((lesson) => ({
      url: `${baseUrl}/lessons/${lesson.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
