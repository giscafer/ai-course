export type TrackId =
  | "start"
  | "robotics"
  | "coding"
  | "science"
  | "ai"
  | "python"
  | "showcase";

export type InterestId = "animals" | "cars" | "space" | "drawing" | "games";

export type LessonStep = {
  title: string;
  minutes: number;
  detail: string;
};

export type Lesson = {
  slug: string;
  number: number;
  track: TrackId;
  title: string;
  oneLiner: string;
  objective: string;
  ages: string;
  minutes: number;
  materials: string[];
  safety: string[];
  takeaway: string;
  parentPrep: string[];
  steps: LessonStep[];
  stuck: string[];
  aiPrompt: string;
  doneWhen: string;
  extend: string;
  nextHint: string;
};

export type Track = {
  id: TrackId;
  title: string;
  summary: string;
  forWhom: string;
};

export type CustomizeInput = {
  grade: string;
  interest: InterestId;
  weeklyMinutes: number;
  hasTablet: boolean;
  hasBlocks: boolean;
};
