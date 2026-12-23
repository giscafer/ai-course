import { lessons } from "./lessons";
import type { CustomizeInput, InterestId, Lesson } from "./types";

export const interests: { id: InterestId; label: string; theme: string }[] = [
  { id: "animals", label: "动物", theme: "把任务换成照顾小动物、观察习性、给宠物做工具" },
  { id: "cars", label: "车和机器", theme: "把任务换成赛车、车库、交通规则和会动的装置" },
  { id: "space", label: "太空", theme: "把任务换成火箭、星球车、信号和探索记录" },
  { id: "drawing", label: "画画", theme: "把任务换成图案、动画、角色和会动的画" },
  { id: "games", label: "游戏", theme: "把任务换成关卡、得分、规则和给家人玩的小游戏" },
];

const interestBoost: Record<InterestId, string[]> = {
  animals: ["plant-log", "home-invent", "teachable", "ai-story", "sound-travel"],
  cars: ["rubber-car", "cardboard-arm", "conditions", "turtle", "catapult", "pulley-lever"],
  space: ["paper-bridge", "body-code", "ai-guess", "explain-3min", "shadow-sundial"],
  drawing: ["scratch-square", "loops", "ai-story", "blocks-to-text", "functions"],
  games: ["body-code", "catch-game", "variables", "home-fair", "debug-detective", "guess-number"],
};

export function buildPlan(input: CustomizeInput) {
  const weeklyLessons = input.weeklyMinutes >= 80 ? 2 : 1;
  const preferred = new Set(interestBoost[input.interest]);

  const ranked = [...lessons].sort((a, b) => {
    const aStart = a.track === "start" ? 0 : 1;
    const bStart = b.track === "start" ? 0 : 1;
    if (aStart !== bStart) return aStart - bStart;
    if (a.track === "start" && b.track === "start") return a.number - b.number;
    const aScore = preferred.has(a.slug) ? 0 : 1;
    const bScore = preferred.has(b.slug) ? 0 : 1;
    if (aScore !== bScore) return aScore - bScore;
    return a.number - b.number;
  });

  const start = ranked.filter((lesson) => lesson.track === "start");
  const rest = ranked.filter((lesson) => lesson.track !== "start");
  const sequence = [...start, ...rest].slice(0, weeklyLessons * 4);

  const weeks = Array.from({ length: 4 }, (_, weekIndex) => {
    const slice = sequence.slice(
      weekIndex * weeklyLessons,
      weekIndex * weeklyLessons + weeklyLessons,
    );
    return {
      week: weekIndex + 1,
      lessons: slice,
    };
  });

  return {
    weeklyLessons,
    weeks,
    prompt: buildPrompt(input, sequence),
  };
}

function buildPrompt(input: CustomizeInput, sequence: Lesson[]) {
  const interest = interests.find((item) => item.id === input.interest);
  const titles = sequence.map((lesson) => `${lesson.number}. ${lesson.title}`).join("；");
  const device = input.hasTablet ? "家里有平板或电脑" : "尽量少依赖屏幕，优先动手";
  const blocks = input.hasBlocks ? "家里有积木或乐高，可以替换部分纸板材料" : "没有专用套件，只用家里常见材料";

  return [
    "你是一名小学家庭科创教练，正在协助一位程序员家长备课。",
    `孩子年级：${input.grade}。兴趣：${interest?.label}。${interest?.theme}。`,
    `每周可上课时间约 ${input.weeklyMinutes} 分钟。${device}。${blocks}。`,
    `请基于这些课重新编排未来 4 周教案：${titles}。`,
    "要求：",
    "1. 每课保留动手任务，不要改成只看视频。",
    "2. 给出家长开场白、孩子任务、卡住时的提问，不要直接给孩子答案。",
    "3. 按兴趣改主题，但不要改变该课原本要练的能力。",
    "4. 如果涉及 AI 工具，提醒家长陪同，不要输入真实姓名、学校和住址。",
    "5. 用中文输出，条目清晰，便于直接照着上课。",
  ].join("\n");
}
