import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://ai-course.giscafer.com/sitemap.xml",
    host: "https://ai-course.giscafer.com",
  };
}
