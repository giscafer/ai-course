import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "家长指南",
  description:
    "家长怎么教家庭科创课：一次只练一种能力，先猜再试只改一处，每课留下一件作品，AI 只当备课助手。",
  alternates: { canonical: "/guide" },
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

const safetyRules = [
  "电路只用低压电池盒和小灯泡，不碰插座、充电电器和家电内部。",
  "剪刀、美工刀、打孔器和热熔胶由家长操作，孩子负责设计和组装。",
  "水盆实验铺毛巾，水不入口；实验结束先擦干手，再碰电器。",
  "AI 课由家长操作账号，不输入真实姓名、学校、住址，不上传孩子正脸照片。",
];

export default function GuidePage() {
  return (
    <main id="main-content" className="wrap py-10">
      <p className="kicker">给家长的备课说明</p>
      <h1 className="mt-0 mb-3 text-3xl md:text-4xl">家长怎么教</h1>
      <p className="mt-0 mb-8 max-w-2xl text-lg leading-8 text-ink-soft">
        你不需要先成为机器人老师。你需要的是稳定的上课节奏，以及忍住不把答案直接做出来。
      </p>

      <section className="grid gap-4 md:grid-cols-2">
        {principles.map((item) => (
          <article key={item.title} className="paper p-5">
            <h2 className="mt-0 mb-2 text-lg">{item.title}</h2>
            <p className="mb-0 leading-7 text-ink-soft">{item.body}</p>
          </article>
        ))}
      </section>

      <section className="paper mt-8 p-6">
        <h2 className="mt-0 mb-3">一节课的标准节奏</h2>
        <ol className="mb-0 grid gap-3 pl-5 leading-7">
          <li>用 3 分钟说清今天只完成哪一件事，并先做一次安全约定。</li>
          <li>让孩子先猜，把猜测记下来。</li>
          <li>动手或上机，家长只在安全问题上叫停。</li>
          <li>卡住时问：「你已经试过什么？还没试过什么？」</li>
          <li>收工前用一句话记下发现，材料归位。</li>
        </ol>
      </section>

      <section className="paper mt-4 p-6">
        <h2 className="mt-0 mb-3">家里的四条安全底线</h2>
        <ul className="mb-0 grid gap-3 leading-7 text-ink-soft md:grid-cols-2">
          {safetyRules.map((rule) => (
            <li key={rule} className="flex gap-2">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pop" aria-hidden="true" />
              {rule}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="paper p-5">
          <h2 className="mt-0 mb-3 text-lg">适合怎样开始</h2>
          <p className="mb-4 leading-7 text-ink-soft">
            一年级先做第 1–8 课的安全、观察和动手任务，再从「科创小项目」里挑沉浮、植物观察来做；Scratch
            和 Python 可以晚一点。二年级按顺序走到 AI 单元，Python 五课如果吃力，可以等三年级再补。
            三年级以上可以压缩前面的入门，把时间放在 Python、AI 和展示表达。每课右上角都有参考来源，
            家长可以按孩子的年龄挑低年级或高年级版本。
          </p>
          <Link href="/path" className="btn btn-primary">
            打开课程路径
          </Link>
        </article>
        <article className="paper p-5">
          <h2 className="mt-0 mb-3 text-lg">怎样用 AI 定制</h2>
          <p className="mb-4 leading-7 text-ink-soft">
            每课页底部都有提示词。也可以去定制工坊，填年级、兴趣和每周时间，生成 4 周安排，再交给 AI
            改写成更贴孩子的版本。
          </p>
          <Link href="/customize" className="btn btn-ghost">
            打开定制工坊
          </Link>
        </article>
      </section>
    </main>
  );
}
