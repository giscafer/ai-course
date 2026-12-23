# 家庭科创课

给程序员家长的开源家庭科创教案。你可以按孩子的兴趣，用 AI 改主题，再循序渐进地在家上课。

- 站点：https://ai-course.giscafer.com
- 仓库：https://github.com/giscafer/ai-course

## 这套课解决什么

学校科创班常见模块是机器人、编程、项目实践、AI 和展示。这套开源课把同样的能力拆成家里能上的 24 课：

1. 开课准备：观察、记录、失败后只改一处
2. 机器人与结构：输入输出、纸桥、橡皮筋小车、纸板机械臂
3. 编程思维：身体编程、Scratch、循环、条件、小游戏
4. 科创小项目：沉浮、安全电路、植物观察、家庭小发明
5. AI 启蒙：分类、训练、一起讲故事、核对错误
6. 代码进阶：Python 海龟画图、变量计分、积木到文字
7. 展示表达：三分钟讲解和家庭科创展

默认从小学一二年级起步，材料以家里常见物品为主。每课都有本课目标、安全提醒、逐步流程、卡住提示、AI 定制提示词、完成标准和拓展挑战。

## 本地运行

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

```bash
npm run build
npm start
```

## 怎么用 AI 定制

- 每课页底部有提示词，可复制到常用 AI。
- [定制工坊](https://ai-course.giscafer.com/customize) 可按年级、兴趣、每周时间生成 4 周安排。
- 改主题时保住该课要练的能力，例如循环课仍然要练循环。

## 技术

- Next.js App Router
- 课程内容在 `src/data/`
- 站点 logo：`public/logo.svg`、`src/app/icon.svg`
- 上课进度存在浏览器 `localStorage`，键名 `ai_course_done`
- 自动生成 `sitemap.xml`、`robots.txt` 和 Web App manifest

## 开源协议

[MIT](LICENSE)
