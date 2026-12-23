import type { Track } from "./types";

export const tracks: Track[] = [
  {
    id: "start",
    title: "开课准备",
    summary: "先把家里的节奏、提问方式和收工习惯立住，后面的动手课才接得上。",
    forWhom: "所有家庭，第一周必上",
  },
  {
    id: "robotics",
    title: "机器人与结构",
    summary: "用纸、夹子、橡皮筋理解机器：输入、结构、传动、稳定。不依赖昂贵套件。",
    forWhom: "一二年级起步，喜欢拆装的孩子",
  },
  {
    id: "coding",
    title: "编程思维",
    summary: "从身体指令到 Scratch，先建立顺序、循环、条件。孩子能看懂、修改并做出能玩的小游戏。",
    forWhom: "能听懂步骤、愿意在屏幕上试错的孩子",
  },
  {
    id: "science",
    title: "科创小项目",
    summary: "沉浮、电路、观察记录、家庭小发明。每课留下一件能拿给家人看的作品。",
    forWhom: "喜欢实验、爱问为什么的孩子",
  },
  {
    id: "ai",
    title: "AI 启蒙",
    summary: "先弄清 AI 是什么，再认识豆包、DeepSeek 这类对话应用和小度这类语音助手，然后看 AI 如何分类、训练、创作和出错。",
    forWhom: "已经会用平板，家长能坐在旁边的家庭",
  },
  {
    id: "python",
    title: "代码进阶",
    summary: "把积木里的顺序、循环、条件迁移到 Python：海龟画图、变量计分，再把旧作品翻译成文字步骤。",
    forWhom: "三年级起更轻松；二年级可由家长打字、孩子下指令",
  },
  {
    id: "showcase",
    title: "展示与表达",
    summary: "把作品讲清楚：做了什么、卡在哪、下次改什么。家庭科创展收束一学期。",
    forWhom: "完成至少 6 课后即可开始",
  },
];

export function getTrack(id: string) {
  return tracks.find((track) => track.id === id);
}
