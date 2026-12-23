import type { TrackId } from "@/data/types";

export function lessonCover(slug: string) {
  return `/images/lessons/${slug}.webp`;
}

export const trackCoverSlug: Record<TrackId, string> = {
  start: "home-lab",
  robotics: "paper-bridge",
  coding: "scratch-square",
  science: "safe-circuit",
  ai: "teachable",
  python: "turtle",
  showcase: "home-fair",
};
