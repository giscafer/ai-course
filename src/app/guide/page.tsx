import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "家长指南",
};

const principles = [
  {
    title: "一次只练一种能力",
    body: "一节课只抓一件事：承重、循环、闭合电路，或核对 AI。作品漂不漂亮放后面。",
  },
  {
    title: "先猜，再试，只改一处",
    body: "让孩子先说出预测。失败后规定只能改一个地方，这样才知道是什么起了作用。",
  },
  {
    title: "每课留下一件东西",
    body: "可以是纸桥、一段程序、一张记录表或三分钟讲解。没有作品，孩子很难感到自己学会了。",
  },
  {
    title: "AI 是备课助手",
    body: "用 AI 改主题、写讲解词、出提示。上课时仍由你提问。涉及孩子隐私的信息不要喂给模型。",
  },
];

export default function GuidePage() {
  return (
    <main className="wrap py-10">
      <h1 className="mt-0 mb-3 text-3xl">家长怎么教</h1>
      <p className="mt-0 mb-8 max-w-2xl text-lg leading-8 text-ink-soft">
        你不需要先成为机器人老师。你需要的是稳定的上课节奏，以及忍住不把答案直接做出来。
      </p>

      <section className="grid gap-4 md:grid-cols-2">
        {principles.map((item) => (
          <article key={item.title} className="paper p-5">
            <h2 className="mt-0 text-lg">{item.title}</h2>
            <p className="mb-0 leading-7 text-ink-soft">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="paper mt-8 p-6">
        <h2 className="mt-0">一节课的标准节奏</h2>
        <ol className="mb-0 grid gap-3 pl-5 leading-7">
          <li>用 3 分钟说清今天只完成哪一件事。</li>
          <li>让孩子先猜，把猜测记下来。</li>
          <li>动手或上机，家长只在安全问题上叫停。</li>
          <li>卡住时问：「你已经试过什么？还没试过什么？」</li>
          <li>收工前用一句话记下发现，材料归位。</li>
        </ol>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="paper p-5">
          <h2 className="mt-0 text-lg">适合怎样开始</h2>
          <p className="leading-7 text-ink-soft">
            一年级从第 1 课走到纸桥、身体编程和沉浮即可，屏幕课可以晚一点。二年级按 24 课顺序走。三年级以上仍建议从身体编程复习，再进入 Python。
          </p>
          <Link href="/path" className="btn btn-primary">
            打开课程路径
          </Link>
        </article>
        <article className="paper p-5">
          <h2 className="mt-0 text-lg">怎样用 AI 定制</h2>
          <p className="leading-7 text-ink-soft">
            每课页底部都有提示词。也可以去定制工坊，填年级、兴趣和每周时间，生成 4 周安排，再交给 AI 改写成更贴孩子的版本。
          </p>
          <Link href="/customize" className="btn btn-ghost">
            打开定制工坊
          </Link>
        </article>
      </section>
    </main>
  );
}
