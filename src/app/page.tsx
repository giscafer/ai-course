import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Code,
  Flask,
  Megaphone,
  Notebook,
  Robot,
  TerminalWindow,
} from "@phosphor-icons/react/dist/ssr";
import { LogoMark } from "@/components/Logo";
import { ProgressSummary } from "@/components/ProgressToggle";
import { lessons } from "@/data/lessons";
import { tracks } from "@/data/tracks";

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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "家庭科创课",
  url: "https://ai-course.giscafer.com",
  description: "给程序员家长的开源家庭科创教案，24 节课从动手结构到 AI 启蒙，可按孩子兴趣定制。",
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

      <section className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.08fr_0.92fr] md:py-16">
        <div>
          <p className="kicker">开源家庭科创教案</p>
          <h1 className="mt-0 mb-4 max-w-xl text-4xl leading-[1.15] font-bold tracking-tight md:text-5xl">
            在家把科创课教起来
          </h1>
          <p className="mt-0 mb-6 max-w-xl text-lg leading-8 text-ink-soft">
            给程序员家长的 {lessons.length} 课路径，分 {tracks.length} 个递进阶段：先动手做结构，再学编程，接着做科学小项目，最后认识
            AI。每课 30–50 分钟，材料以家里常见物品为主，还能用 AI 按孩子兴趣改主题。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={`/lessons/${first.slug}`} className="btn btn-primary">
              从第 1 课开始
              <ArrowRight size={18} />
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

        <aside className="paper relative overflow-hidden p-6">
          <div
            className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-accent-fill/10"
            aria-hidden="true"
          />
          <div className="relative flex items-center gap-3">
            <LogoMark className="h-12 w-12 shrink-0" />
            <div>
              <p className="m-0 text-sm font-semibold text-accent">一套能直接照着上的课</p>
              <p className="mt-1 mb-0 text-xl font-bold">
                {lessons.length} 节 · {tracks.length} 个阶段
              </p>
            </div>
          </div>
          <ol className="relative m-0 mt-5 grid list-none gap-3 p-0">
            {tracks.map((track, index) => {
              const count = lessons.filter((lesson) => lesson.track === track.id).length;
              return (
                <li key={track.id} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ground-2 text-xs font-bold">
                    {index + 1}
                  </span>
                  <div>
                    <p className="m-0 text-sm font-semibold">
                      {track.title}
                      <span className="ml-2 text-xs font-normal text-ink-soft">{count} 课</span>
                    </p>
                    <p className="mt-0.5 mb-0 text-sm leading-6 text-ink-soft">{track.summary}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </aside>
      </section>

      <section className="wrap grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="课程概况">
        {stats.map((item) => (
          <div key={item.label} className="paper p-4">
            <p className="m-0 text-2xl font-bold tracking-tight text-accent">{item.value}</p>
            <p className="mt-1 mb-0 text-sm text-ink-soft">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="wrap py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="mt-0 mb-2 text-2xl">{tracks.length} 个阶段，按顺序加</h2>
            <p className="m-0 max-w-2xl text-ink-soft">
              对应常见科创班里的机器人、编程、项目实践、AI 和展示，但改成家里能上的版本：材料好找，每课
              30 到 50 分钟，一次只练一种能力。
            </p>
          </div>
          <Link href="/path" className="shrink-0 text-sm font-medium text-accent hover:underline">
            看全部 {lessons.length} 课 →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {tracks.map((track, index) => {
            const Icon = trackIcons[track.id];
            const count = lessons.filter((lesson) => lesson.track === track.id).length;
            return (
              <Link
                key={track.id}
                href={`/tracks/${track.id}`}
                className="paper paper-hover flex gap-4 p-5 no-underline"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ground-2 text-accent">
                  <Icon size={26} />
                </span>
                <span className="min-w-0">
                  <span className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold tracking-widest text-ink-soft">
                      阶段 {index + 1}
                    </span>
                    <span className="ml-auto shrink-0 text-sm text-ink-soft">{count} 课</span>
                  </span>
                  <span className="mt-1 block text-lg font-semibold">{track.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-ink-soft">{track.forWhom}</span>
                  <span className="mt-2 block text-sm leading-6 text-ink-soft">{track.summary}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap grid gap-4 py-8 md:grid-cols-3">
        <article className="paper p-5">
          <h2 className="mt-0 text-lg">家长怎么站位</h2>
          <p className="mb-0 text-sm leading-7 text-ink-soft">
            你负责安全、提问和记录。孩子负责猜、试、改。做不出来时，先问「你刚才改了哪一处」，不要上手代做。
          </p>
        </article>
        <article className="paper p-5">
          <h2 className="mt-0 text-lg">程序员的优势</h2>
          <p className="mb-0 text-sm leading-7 text-ink-soft">
            你会拆问题，也会用 AI。把教案丢给模型，改成孩子喜欢的车、动物或游戏，但保住这一课要练的能力。
          </p>
        </article>
        <article className="paper p-5">
          <h2 className="mt-0 text-lg">不依赖昂贵套件</h2>
          <p className="mb-0 text-sm leading-7 text-ink-soft">
            纸杯、纸板、橡皮筋、Scratch 和家里的电脑就够起步。有乐高或机器人套件可以替换，没有也能上完。
          </p>
        </article>
      </section>
    </main>
  );
}
