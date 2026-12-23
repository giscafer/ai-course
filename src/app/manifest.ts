import type { MetadataRoute } from "next";
import { lessons } from "@/data/lessons";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "家庭科创课",
    short_name: "家庭科创课",
    description: `给程序员家长的开源家庭科创教案，${lessons.length} 节课从动手结构到 AI 启蒙。`,
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#18181b",
    lang: "zh-CN",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
