import Link from "next/link";
import { ArrowRight, Notebook, Robot, Code, Flask, Brain, Megaphone } from "@phosphor-icons/react/dist/ssr";
import { ProgressSummary } from "@/components/ProgressToggle";
import { lessons } from "@/data/lessons";
import { tracks } from "@/data/tracks";

const trackIcons = {
  start: Notebook,
  robotics: Robot,
  coding: Code,
  science: Flask,
  ai: Brain,
  showcase: Megaphone,
};

export default function HomePage() {
  const first = lessons[0];

  return (
    <main>
      <section className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-16">
        <div>
          <p className="kicker">开源家庭教案</p>
          <h1 className="mt-0 mb-4 max-w-xl text-4xl leading-tight font-bold tracking-tight md:text-5xl">
            在家把科创课教起来
          </h1>
          <p className="mt-0 mb-6 max-w-lg text-lg leading-8 text-ink-soft">
            给程序员家长的 24 课路径。先动手，再编程，再认识 AI。每课都能用 AI 按孩子兴趣改。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={`/lessons/${first.slug}`} className="btn btn-primary">
              从第一课开始
              <ArrowRight size={18} />
            </Link>
            <Link href="/customize" className="btn btn-ghost">
              按兴趣定制
            </Link>
          </div>
          <div className="mt-5">
            <ProgressSummary total={lessons.length} />
          </div>
        </div>

        <aside className="paper p-6">
          <p className="mt-0 mb-4 text-sm font-semibold text-accent">一学期怎么走</p>
          <ol className="m-0 grid list-none gap-3 p-0">
            {tracks.map((track, index) => (
              <li key={track.id} className="flex gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ground-2 text-sm font-bold">
                  {index + 1}
                </span>
                <div>
                  <p className="m-0 font-semibold">{track.title}</p>
                  <p className="mt-1 mb-0 text-sm leading-6 text-ink-soft">{track.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </section>

      <section className="wrap py-8">
        <h2 className="mt-0 mb-2 text-2xl">六段能力，按顺序加</h2>
        <p className="mt-0 mb-6 max-w-2xl text-ink-soft">
          对应常见科创班里的机器人、编程、项目实践、AI 和展示，但改成家里能上的版本：材料好找，每课 30 到 50 分钟。
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {tracks.map((track) => {
            const Icon = trackIcons[track.id];
            const count = lessons.filter((lesson) => lesson.track === track.id).length;
            return (
              <Link
                key={track.id}
                href={`/tracks/${track.id}`}
                className="paper flex gap-4 p-5 no-underline transition hover:-translate-y-0.5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ground-2 text-accent">
                  <Icon size={26} />
                </span>
                <span>
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-lg font-semibold">{track.title}</span>
                    <span className="text-sm text-ink-soft">{count} 课</span>
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-ink-soft">{track.forWhom}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap grid gap-4 py-10 md:grid-cols-3">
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
