# 家庭科创课

开源家庭科创教案站。改内容前先读本文件。

## 仓库与发布

- 仓库：https://github.com/giscafer/ai-course
- 站点：https://ai-course.giscafer.com
- 默认分支：`main`
- 发布：推送到 `main` 后由 Vercel 部署
- 每次完成改动并验证后，默认自动 commit 并 push 到 `main`

## 内容约定

- 课程正文在 `src/data/lessons.ts`、`src/data/tracks.ts`；家长提问、误区、分层和课程参考在 `src/data/lessonDetails.ts`、`src/data/sources.ts`
- 新增课必须包含：本课目标（objective）、安全提醒（safety）、材料、步骤、卡住提示、AI 提示词、完成标准（doneWhen）、拓展挑战（extend）、下一课提示（nextHint）
- 新增课必须在 `lessonDetails.ts` 补：关键概念、常见误区、家长提问、低/高年级调整、生活连接，以及 2 条以上 `sources.ts` 中的课程参考
- `lessons` 按 `number` 顺序排列；调整顺序时同步更新相邻课程的 `nextHint`
- 面向家长上课，语气具体，不写空泛鼓励
- 每课配图放 `public/images/lessons/{slug}.webp`
- 实验只使用低压电池和家庭安全材料
- AI 课必须提醒家长陪同，不收集孩子隐私

## 本地

```bash
npm install
npm run dev
npm run build
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
