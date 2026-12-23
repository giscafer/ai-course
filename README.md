# 家庭科创课

给程序员家长的开源家庭科创教案。你可以按孩子的兴趣，用 AI 改主题，再循序渐进地在家上课。

- 站点：https://ai-course.giscafer.com
- 仓库：https://github.com/giscafer/ai-course

## 这套课解决什么

学校科创班常见模块是机器人、编程、项目实践、AI 和展示。这套开源课把同样的能力拆成家里能上的 40 课：

1. 开课准备（4 课）：观察、失败后只改一处、安全规则、像科学家一样记录
2. 机器人与结构（6 课）：输入输出、纸桥、橡皮筋小车、纸板机械臂、杠杆和滑轮、弹射器
3. 编程思维（7 课）：身体编程、Scratch 正方形、循环、条件、事件与广播、调试侦探、接星星小游戏
4. 科创小项目（6 课）：沉浮、安全电路、植物观察、声音传播、影子和太阳钟、家庭小发明
5. AI 启蒙（9 课）：AI 是什么、豆包和 DeepSeek 等 AI 助手、小度式语音助手、分类与猜测、训练分类器、和 AI 讲故事、识别 AI 错误、提示词练习、AI 偏见
6. 代码进阶（5 课）：Python 海龟画图、变量计分、积木到文字、猜数字、函数
7. 展示表达（3 课）：三分钟讲清楚、把作品写成教程、家庭科创展

默认从小学一二年级起步，材料以家里常见物品为主。每课包含：

- 核心内容：本课目标、关键概念、材料、安全提醒、课前准备、分步流程、卡住提示、完成标准、拓展挑战、AI 定制提示词
- 家长支持：可以这样问、常见误区、低年级 / 高年级两种调整、生活里的连接
- 课程出处：每课列出借鉴的国内外课程、可用于核对的标准和资料

## 课程参考

课程参考页：https://ai-course.giscafer.com/references
软件下载、视频资源、开放课程与家长书单：https://ai-course.giscafer.com/resources

- 国内：教育部《义务教育课程方案和课程标准（2022 年版）》、《中小学人工智能通识教育指南（2025 年版）》《中小学生成式人工智能使用指南（2025 年版）》、国家中小学智慧教育平台、中国科普博览、中国数字科技馆
- 国际：CS Unplugged、Code.org CS Fundamentals / AI Education、Scratch Creative Computing Curriculum、ScratchJr、micro:bit、Design Squad、Science Buddies、NGSS、PhET、AI4K12、UNESCO AI 能力框架、PBLWorks、Raspberry Pi Projects、Teachable Machine、Machine Learning for Kids 等

借鉴的是活动结构、认知台阶和评价方式，不照搬教材或品牌套件。每课的具体出处和借鉴点在课程页右侧「本课参考」中。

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

## 内容维护

- 课程正文：`src/data/lessons.ts`
- 家长支持与课程参考：`src/data/lessonDetails.ts`
- 参考来源目录：`src/data/sources.ts`
- 阶段说明：`src/data/tracks.ts`

新增一课时，四个文件都要补，并保持 `number` 顺序与相邻课程的 `nextHint` 一致。课程配图放在 `public/images/lessons/{slug}.webp`。

## 技术

- Next.js App Router
- 课程内容在 `src/data/`
- 站点 logo：`public/logo.svg`、`src/app/icon.svg`
- 上课进度存在浏览器 `localStorage`，键名 `ai_course_done`
- 自动生成 `sitemap.xml`、`robots.txt` 和 Web App manifest

## 开源协议

[MIT](LICENSE)
