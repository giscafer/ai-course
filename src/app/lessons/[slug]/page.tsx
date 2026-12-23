import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { ProgressToggle } from "@/components/ProgressToggle";
import { getAdjacentLessons, getLesson, lessons } from "@/data/lessons";
import { getTrack } from "@/data/tracks";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  return { title: lesson?.title ?? "课程" };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const track = getTrack(lesson.track);
  const { prev, next } = getAdjacentLessons(lesson.slug);

  return (
    <main className="wrap py-10">
      <p className="kicker">
        第 {lesson.number} 课 · {track?.title}
      </p>
      <h1 className="mt-0 mb-3 text-3xl md:text-4xl">{lesson.title}</h1>
      <p className="mt-0 mb-6 max-w-2xl text-lg leading-8 text-ink-soft">{lesson.oneLiner}</p>

      <div className="mb-8 flex flex-wrap gap-3 text-sm">
        <span className="rounded-full bg-ground-2 px-3 py-1">{lesson.ages}</span>
        <span className="rounded-full bg-ground-2 px-3 py-1">{lesson.minutes} 分钟</span>
        <span className="rounded-full bg-ground-2 px-3 py-1">带走：{lesson.takeaway}</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="paper p-6">
          <h2 className="mt-0">上课流程</h2>
          <ol className="m-0 grid list-none gap-4 p-0">
            {lesson.steps.map((step, index) => (
              <li key={step.title} className="grid gap-1 border-b border-line pb-4 last:border-0 last:pb-0">
                <p className="m-0 font-semibold">
                  {index + 1}. {step.title}
                  <span className="ml-2 text-sm font-normal text-ink-soft">{step.minutes} 分钟</span>
                </p>
                <p className="m-0 leading-7 text-ink-soft">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <aside className="grid gap-4">
          <section className="paper p-5">
            <h2 className="mt-0 text-lg">材料</h2>
            <ul className="mb-0 grid gap-2 pl-5 text-ink-soft">
              {lesson.materials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="paper p-5">
            <h2 className="mt-0 text-lg">课前准备</h2>
            <ul className="mb-0 grid gap-2 pl-5 text-ink-soft">
              {lesson.parentPrep.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <section className="paper mt-4 p-6">
        <h2 className="mt-0">卡住了怎么办</h2>
        <ul className="grid gap-2 pl-5 leading-7 text-ink-soft">
          {lesson.stuck.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mb-0 font-medium">怎样算上完：{lesson.doneWhen}</p>
      </section>

      <section className="paper mt-4 p-6">
        <h2 className="mt-0">用 AI 改这节课</h2>
        <p className="text-ink-soft">
          把年级、兴趣补进提示词，再交给模型。要求它改主题，但不要改掉这一课要练的能力。
        </p>
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl bg-ground p-4 text-sm leading-6">
          {lesson.aiPrompt}
        </pre>
        <CopyButton text={lesson.aiPrompt} />
      </section>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <ProgressToggle slug={lesson.slug} />
        <p className="m-0 text-sm text-ink-soft">{lesson.nextHint}</p>
      </div>

      <nav className="mt-8 flex flex-wrap justify-between gap-3">
        {prev ? (
          <Link href={`/lessons/${prev.slug}`} className="btn btn-ghost">
            上一课：{prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/lessons/${next.slug}`} className="btn btn-primary">
            下一课：{next.title}
          </Link>
        ) : (
          <Link href="/customize" className="btn btn-primary">
            去定制下一阶段
          </Link>
        )}
      </nav>
    </main>
  );
}
