import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChatCircleDots,
  CheckCircle,
  ClipboardText,
  Lightbulb,
  ListChecks,
  ListNumbers,
  Package,
  Robot,
  ShieldCheck,
  Target,
  Warning,
} from "@phosphor-icons/react/dist/ssr";
import { CopyButton } from "@/components/CopyButton";
import { ProgressToggle } from "@/components/ProgressToggle";
import { getAdjacentLessons, getLesson, lessons } from "@/data/lessons";
import { getLessonDetail } from "@/data/lessonDetails";
import { getSource } from "@/data/sources";
import { getTrack } from "@/data/tracks";
import { lessonCover } from "@/lib/covers";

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
  if (!lesson) return { title: "课程" };

  const track = getTrack(lesson.track);
  return {
    title: lesson.title,
    description: `${lesson.oneLiner} ${lesson.objective}`,
    keywords: [lesson.title, track?.title ?? "", "家庭科创课", "科创教案"].filter(Boolean),
    alternates: { canonical: `/lessons/${lesson.slug}` },
    openGraph: {
      title: `${lesson.title} · 第 ${lesson.number} 课`,
      description: `${lesson.oneLiner} ${lesson.objective}`,
    },
  };
}

const tocItems = [
  { href: "#steps", label: "上课流程" },
  { href: "#stuck", label: "卡住了" },
  { href: "#questions", label: "家长提问" },
  { href: "#adjust", label: "按孩子调整" },
  { href: "#ai-prompt", label: "AI 提示词" },
  { href: "#references", label: "课程参考" },
];

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const track = getTrack(lesson.track);
  const detail = getLessonDetail(lesson.slug);
  const { prev, next } = getAdjacentLessons(lesson.slug);
  const visibleToc = tocItems.filter(
    (item) =>
      item.href !== "#questions" && item.href !== "#adjust" && item.href !== "#references"
        ? true
        : Boolean(detail),
  );

  return (
    <main id="main-content" className="wrap py-6 sm:py-10">
      <div className="mx-auto w-full max-w-4xl">
        <nav aria-label="面包屑" className="no-print mb-4 text-sm text-ink-soft sm:mb-5">
          <Link href="/path" className="hover:text-ink">
            课程路径
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          {track ? (
            <>
              <Link href={`/tracks/${track.id}`} className="hover:text-ink">
                {track.title}
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
            </>
          ) : null}
          <span aria-current="page">第 {lesson.number} 课</span>
        </nav>

        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8">
          <div>
            <p className="kicker">
              第 {lesson.number} 课 · {track?.title}
            </p>
            <h1 className="mt-0 mb-3 text-3xl font-semibold tracking-tight md:text-4xl">
              {lesson.title}
            </h1>
            <p className="mt-0 mb-5 max-w-2xl text-base leading-7 text-ink-soft sm:text-lg sm:leading-8">
              {lesson.oneLiner}
            </p>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="badge badge-accent">{lesson.ages}</span>
              <span className="badge">{lesson.minutes} 分钟</span>
              <span className="badge">带走：{lesson.takeaway}</span>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-line bg-ground-2">
            <Image
              src={lessonCover(lesson.slug)}
              alt={`${lesson.title}示意图`}
              width={1200}
              height={750}
              className="aspect-[16/8] w-full object-cover sm:aspect-[16/10]"
              sizes="(min-width: 1024px) 420px, 92vw"
              priority
            />
          </div>
        </div>

        <section className="paper mt-6 mb-4 flex gap-3 border-l-4 border-l-accent p-4 sm:mt-8 sm:p-5">
          <Target size={24} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
          <div className="min-w-0">
            <h2 className="mt-0 mb-1 text-base font-semibold">本课目标</h2>
            <p className="m-0 leading-7 text-ink-soft">{lesson.objective}</p>
            {detail ? (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-ink-soft">本课概念</span>
                {detail.concepts.map((concept) => (
                  <span key={concept} className="badge">
                    {concept}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <section id="prep" aria-labelledby="prep-title" className="paper mb-4 p-4 sm:p-5">
          <h2 id="prep-title" className="card-title">
            <ClipboardText size={21} className="text-accent" aria-hidden="true" />
            课前准备
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <h3 className="mt-0 mb-2 flex items-center gap-1.5 text-sm font-semibold">
                <Package size={17} className="text-accent" aria-hidden="true" />
                材料
              </h3>
              <ul className="m-0 grid list-none gap-1.5 p-0 text-ink-soft">
                {lesson.materials.map((item) => (
                  <li key={item} className="flex gap-2 leading-7">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-fill"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mt-0 mb-2 flex items-center gap-1.5 text-sm font-semibold">
                <ListChecks size={17} className="text-accent" aria-hidden="true" />
                家长先做
              </h3>
              <ul className="m-0 grid list-none gap-1.5 p-0 text-ink-soft">
                {lesson.parentPrep.map((item) => (
                  <li key={item} className="flex gap-2 leading-7">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-fill"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-pop/20 bg-pop/5 p-4">
              <h3 className="mt-0 mb-2 flex items-center gap-1.5 text-sm font-semibold">
                <ShieldCheck size={17} className="text-pop" aria-hidden="true" />
                安全提醒
              </h3>
              <ul className="m-0 grid list-none gap-1.5 p-0 text-ink-soft">
                {lesson.safety.map((item) => (
                  <li key={item} className="leading-7">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <nav
          aria-label="本页目录"
          className="no-print scrollbar-none -mx-4 mb-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 text-sm sm:mx-0 sm:flex-wrap sm:px-0"
        >
          <span className="shrink-0 pr-1 text-xs font-semibold text-ink-soft">本页</span>
          {visibleToc.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex shrink-0 items-center rounded-full border border-line bg-paper px-3 py-1.5 text-ink-soft no-underline transition-colors hover:border-accent/40 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="grid gap-4">
          <section id="steps" className="paper p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ListNumbers size={21} className="text-accent" aria-hidden="true" />
                <h2 className="m-0 text-lg font-semibold">上课流程</h2>
              </div>
              <span className="text-sm text-ink-soft">共 {lesson.minutes} 分钟</span>
            </div>
            <ol className="m-0 grid list-none gap-4 p-0">
              {lesson.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-3 border-b border-line pb-4 last:border-0 last:pb-0"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ground-2 text-sm font-bold">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="m-0 text-base font-semibold">{step.title}</h3>
                      <span className="shrink-0 text-xs text-ink-soft">{step.minutes} 分钟</span>
                    </div>
                    <p className="mt-1 mb-0 leading-7 text-ink-soft">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex gap-2 rounded-xl border border-accent-fill/25 bg-accent-fill/5 p-4">
              <CheckCircle size={21} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <p className="m-0 leading-7">
                <span className="font-semibold">怎样算上完：</span>
                {lesson.doneWhen}
              </p>
            </div>
          </section>

          <section id="stuck" className="paper p-4 sm:p-6">
            <h2 className="card-title">
              <Warning size={21} className="text-pop" aria-hidden="true" />
              卡住了怎么办
            </h2>
            <ul className="m-0 grid list-none gap-3 p-0">
              {lesson.stuck.map((item) => (
                <li key={item} className="rounded-xl bg-ground p-3 leading-7 text-ink-soft">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {detail ? (
            <section id="questions" className="paper p-4 sm:p-6">
              <h2 className="card-title">
                <ChatCircleDots size={21} className="text-accent" aria-hidden="true" />
                家长可以这样问
              </h2>
              <ul className="m-0 grid list-none gap-2 p-0 leading-7 text-ink-soft">
                {detail.questions.map((question) => (
                  <li key={question} className="flex gap-2">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-fill"
                      aria-hidden="true"
                    />
                    {question}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-line pt-4">
                <h3 className="m-0 mb-2 text-sm font-semibold">可能出现的误区</h3>
                <ul className="m-0 grid list-none gap-2 p-0 leading-7 text-ink-soft">
                  {detail.misconceptions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          {detail ? (
            <section id="adjust" className="paper p-4 sm:p-6">
              <h2 className="card-title">
                <BookOpen size={21} className="text-accent" aria-hidden="true" />
                按孩子调整
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-ground p-4">
                  <p className="m-0 mb-1 text-sm font-semibold">低年级这样上</p>
                  <p className="m-0 leading-7 text-ink-soft">{detail.differentiation.younger}</p>
                </div>
                <div className="rounded-xl bg-ground p-4">
                  <p className="m-0 mb-1 text-sm font-semibold">高年级加一点</p>
                  <p className="m-0 leading-7 text-ink-soft">{detail.differentiation.older}</p>
                </div>
              </div>
              <p className="mt-4 mb-0 rounded-xl border border-line p-4 leading-7 text-ink-soft">
                <span className="font-semibold text-ink">生活里的连接：</span>
                {detail.realWorld}
              </p>
            </section>
          ) : null}

          <section className="paper p-4 sm:p-6">
            <h2 className="card-title">
              <Lightbulb size={21} className="text-accent" aria-hidden="true" />
              学有余力再挑战
            </h2>
            <p className="m-0 leading-7 text-ink-soft">{lesson.extend}</p>
          </section>

          <section id="ai-prompt" className="paper p-4 sm:p-6">
            <h2 className="card-title">
              <Robot size={21} className="text-accent" aria-hidden="true" />
              用 AI 改这节课
            </h2>
            <p className="mt-0 mb-3 leading-7 text-ink-soft">
              把年级、兴趣补进提示词，再交给模型。要求它改主题，但不要改掉这一课要练的能力。
            </p>
            <pre className="overflow-x-auto rounded-xl bg-ground p-4 text-sm leading-7 break-words whitespace-pre-wrap">
              {lesson.aiPrompt}
            </pre>
            <div className="mt-4">
              <CopyButton text={lesson.aiPrompt} className="w-full sm:w-auto" />
            </div>
          </section>
        </div>

        <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <ProgressToggle slug={lesson.slug} className="w-full sm:w-auto" />
          <p className="m-0 text-sm leading-6 text-ink-soft">{lesson.nextHint}</p>
        </div>

        <nav
          className="no-print mt-6 grid gap-3 sm:mt-8 sm:flex sm:items-center sm:justify-between"
          aria-label="课程翻页"
        >
          {prev ? (
            <Link href={`/lessons/${prev.slug}`} className="btn btn-ghost w-full min-w-0 sm:w-auto">
              <ArrowLeft size={17} className="shrink-0" />
              上一课：{prev.title}
            </Link>
          ) : (
            <Link href="/path" className="btn btn-ghost w-full min-w-0 sm:w-auto">
              <ArrowLeft size={17} className="shrink-0" />
              返回课程路径
            </Link>
          )}
          {next ? (
            <Link href={`/lessons/${next.slug}`} className="btn btn-primary w-full min-w-0 sm:w-auto">
              下一课：{next.title}
              <ArrowRight size={17} className="shrink-0" />
            </Link>
          ) : (
            <Link href="/customize" className="btn btn-primary w-full min-w-0 sm:w-auto">
              去定制下一阶段
              <ArrowRight size={17} className="shrink-0" />
            </Link>
          )}
        </nav>

        {detail ? (
          <section
            id="references"
            aria-labelledby="references-title"
            className="mt-8 border-t border-line pt-6 sm:mt-10"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2
                id="references-title"
                className="m-0 flex items-center gap-2 text-base font-semibold text-ink-soft"
              >
                <BookOpen size={18} aria-hidden="true" />
                本课参考
              </h2>
              <Link
                href="/references"
                className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-accent hover:underline"
              >
                查看全部课程参考
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
              {detail.references.map((reference) => {
                const source = getSource(reference.sourceId);
                if (!source) return null;
                return (
                  <li
                    key={reference.sourceId}
                    className="rounded-xl border border-line bg-ground-2/40 p-4"
                  >
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1 text-sm leading-6 font-medium text-ink hover:text-accent"
                    >
                      {source.title}
                      <ArrowUpRight size={14} className="mt-1 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="mt-1 mb-1 text-xs text-ink-soft">
                      {source.region} · {source.publisher}
                    </p>
                    <p className="m-0 text-sm leading-6 text-ink-soft">{reference.note}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </div>
    </main>
  );
}
