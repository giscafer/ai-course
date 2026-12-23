import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Code,
  Flask,
  Megaphone,
  Notebook,
  Package,
  Robot,
  TerminalWindow,
  UsersThree,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import { ProgressSummary } from "@/components/ProgressToggle";
import { lessons } from "@/data/lessons";
import { tracks } from "@/data/tracks";
import { lessonCover, trackCoverSlug } from "@/lib/covers";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const trackIcons = {
  start: Notebook,
  robotics: Robot,
  coding: Code,
  science: Flask,
  ai: Brain,
  python: TerminalWindow,
  showcase: Megaphone,
};

const stats = [
  { value: `${lessons.length}`, label: "节可上课的教案" },
  { value: `${tracks.length}`, label: "个递进阶段" },
  { value: "30–50", label: "分钟一节课" },
  { value: "0 元", label: "专用套件起步" },
];

const notes = [
  {
    title: "家长怎么站位",
    body: "你负责安全、提问和记录。孩子负责猜、试、改。做不出来时，先问「你刚才改了哪一处」，不要上手代做。",
    icon: UsersThree,
  },
  {
    title: "程序员的优势",
    body: "你会拆问题，也会用 AI。把教案丢给模型，改成孩子喜欢的车、动物或游戏，但保住这一课要练的能力。",
    icon: Wrench,
  },
  {
    title: "不依赖昂贵套件",
    body: "纸杯、纸板、橡皮筋、Scratch 和家里的电脑就够起步。有乐高或机器人套件可以替换，没有也能上完。",
    icon: Package,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "家庭科创课",
  url: "https://ai-course.giscafer.com",
  description: `给程序员家长的开源家庭科创教案，${lessons.length} 节课从动手结构到 AI 启蒙和展示表达，可按孩子兴趣定制。`,
  inLanguage: "zh-CN",
};

export default function HomePage() {
  const first = lessons[0];

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.02fr_0.98fr] md:py-16 lg:gap-14">
        <div>
          <p className="kicker">开源家庭科创教案</p>
          <h1 className="mt-0 mb-4 max-w-xl text-4xl leading-[1.15] font-semibold tracking-tight md:text-5xl">
            在家把科创课教起来
          </h1>
          <p className="mt-0 mb-6 max-w-xl text-base leading-7 text-ink-soft">
            给程序员家长的 {lessons.length} 课路径，分 {tracks.length} 个递进阶段：先动手做结构，再学编程，接着做科学小项目，最后认识
            AI。每课 30–55 分钟，材料以家里常见物品为主，还配有家长提问、常见误区、按年龄调整和国内外课程参考。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={`/lessons/${first.slug}`} className="btn btn-primary">
              从第 1 课开始
              <ArrowRight size={16} />
            </Link>
            <Link href="/path" className="btn btn-ghost">
              看完整课程路径
            </Link>
            <Link href="/customize" className="btn btn-ghost">
              按兴趣定制
            </Link>
          </div>
          <div className="mt-6">
            <ProgressSummary total={lessons.length} />
          </div>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 overflow-hidden rounded-xl border border-line bg-ground-2">
              <Image
                src={lessonCover("paper-bridge")}
                alt="纸桥承重课程示意图"
                width={1200}
                height={750}
                className="aspect-[16/8] w-full object-cover"
                priority
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-line bg-ground-2">
              <Image
                src={lessonCover("safe-circuit")}
                alt="安全小电路课程示意图"
                width={1200}
                height={750}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-line bg-ground-2">
              <Image
                src={lessonCover("ai-story")}
                alt="和 AI 一起讲故事课程示意图"
                width={1200}
                height={750}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
          <p className="mt-3 mb-0 text-sm text-ink-soft">
            {lessons.length} 节动手课，每节配一张步骤示意图。
          </p>
        </div>
      </section>

      <section className="wrap" aria-label="课程概况">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="bg-paper p-5">
              <dt className="text-sm text-ink-soft">{item.label}</dt>
              <dd className="m-0 mt-1 text-2xl font-semibold tracking-tight">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="mt-0 mb-2 text-2xl font-semibold tracking-tight">
              七个阶段，按顺序加
            </h2>
            <p className="m-0 max-w-2xl text-sm leading-6 text-ink-soft">
              对应常见科创班里的机器人、编程、项目实践、AI 和展示，但改成家里能上的版本：材料好找，每课
              30 到 50 分钟，一次只练一种能力。
            </p>
          </div>
          <Link
            href="/path"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            看全部 {lessons.length} 课
            <ArrowRight size={16} />
          </Link>
        </div>

        <ol className="m-0 overflow-hidden rounded-xl border border-line bg-paper p-0">
          {tracks.map((track, index) => {
            const Icon = trackIcons[track.id];
            const count = lessons.filter((lesson) => lesson.track === track.id).length;
            return (
              <li key={track.id} className="border-b border-line last:border-b-0">
                <Link
                  href={`/tracks/${track.id}`}
                  className="group grid gap-4 p-5 no-underline transition-colors hover:bg-ground md:grid-cols-[48px_minmax(0,1fr)_150px_auto] md:items-center"
                >
                  <span className="font-mono text-sm text-ink-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <Icon size={18} className="text-accent" />
                      <span className="text-base font-semibold">{track.title}</span>
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-ink-soft">
                      {track.summary}
                    </span>
                    <span className="mt-1 block text-xs text-ink-soft">{track.forWhom}</span>
                  </span>
                  <span className="hidden overflow-hidden rounded-lg border border-line md:block">
                    <Image
                      src={lessonCover(trackCoverSlug[track.id])}
                      alt=""
                      width={1200}
                      height={750}
                      className="aspect-[16/10] w-full object-cover"
                      sizes="150px"
                    />
                  </span>
                  <span className="flex items-center gap-2 text-sm text-ink-soft">
                    {count} 课
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="wrap py-6">
        <div className="paper flex flex-wrap items-center justify-between gap-5 p-6">
          <div className="max-w-2xl">
            <p className="kicker">课程不是凭空编的</p>
            <h2 className="mt-0 mb-2 text-2xl font-semibold tracking-tight">每课都有出处，也都可以改成你家的版本</h2>
            <p className="m-0 leading-7 text-ink-soft">
              对齐教育部 2022 年课程标准和 2025 年 AI 指南，借鉴 Code.org、Scratch 创意编程、CS Unplugged、NGSS、
              Science Buddies、AI4K12 和 UNESCO 等资源的活动结构与评价方式。只借思路，不照搬品牌套件。
            </p>
          </div>
          <Link href="/references" className="btn btn-ghost">
            看全部课程参考
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="wrap grid gap-10 py-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
        <div>
          <p className="kicker">家长指南</p>
          <h2 className="mt-0 mb-4 text-2xl leading-tight font-semibold tracking-tight md:text-3xl">
            你负责安全、提问和记录。
          </h2>
          <p className="mt-0 mb-6 max-w-md leading-7 text-ink-soft">
            孩子负责猜、试、改。做不出来时，先问「你刚才改了哪一处」，不要上手代做。你会拆问题，也会用
            AI，这就是最大的优势。
          </p>
          <Link
            href="/guide"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            看家长指南
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="border-t border-line">
          {notes.map((note) => {
            const Icon = note.icon;
            return (
              <article
                key={note.title}
                className="grid gap-3 border-b border-line py-5 sm:grid-cols-[40px_1fr]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-ground-2 text-ink">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="m-0 text-base font-semibold">{note.title}</h3>
                  <p className="mt-1 mb-0 text-sm leading-6 text-ink-soft">{note.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
