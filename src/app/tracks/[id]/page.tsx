import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonDoneMark } from "@/components/ProgressToggle";
import { getLessonsByTrack } from "@/data/lessons";
import { getTrack, tracks } from "@/data/tracks";
import { lessonCover } from "@/lib/covers";

export function generateStaticParams() {
  return tracks.map((track) => ({ id: track.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const track = getTrack(id);
  if (!track) return { title: "课程分段" };
  return {
    title: track.title,
    description: `${track.summary} ${track.forWhom}`,
    alternates: { canonical: `/tracks/${track.id}` },
  };
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const track = getTrack(id);
  if (!track) notFound();

  const trackLessons = getLessonsByTrack(track.id);
  const trackIndex = tracks.findIndex((item) => item.id === track.id);
  const totalMinutes = trackLessons.reduce((sum, lesson) => sum + lesson.minutes, 0);

  return (
    <main id="main-content" className="wrap py-10">
      <nav aria-label="面包屑" className="mb-5 text-sm text-ink-soft">
        <Link href="/path" className="hover:text-ink">
          课程路径
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{track.title}</span>
      </nav>

      <p className="kicker">阶段 {trackIndex + 1} · 课程分段</p>
      <h1 className="mt-0 mb-3 text-3xl md:text-4xl">{track.title}</h1>
      <p className="mt-0 mb-2 max-w-2xl text-lg leading-8 text-ink-soft">{track.summary}</p>
      <p className="mt-0 mb-8 text-sm text-ink-soft">
        {track.forWhom} · 共 {trackLessons.length} 课 · 约 {totalMinutes} 分钟
      </p>

      <ol className="m-0 grid list-none gap-3 p-0">
        {trackLessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link
              href={`/lessons/${lesson.slug}`}
              className="paper paper-hover flex items-center gap-4 p-5 no-underline"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ground-2 text-sm font-semibold">
                {lesson.number}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                  <span>第 {lesson.number} 课</span>
                  <span aria-hidden="true">·</span>
                  <span>{lesson.ages}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lesson.minutes} 分钟</span>
                  <LessonDoneMark slug={lesson.slug} />
                </span>
                <span className="mt-1 block text-lg font-semibold">{lesson.title}</span>
                <span className="mt-1 block leading-7 text-ink-soft">{lesson.oneLiner}</span>
                <span className="mt-2 block text-sm leading-6 text-ink-soft">
                  目标：{lesson.objective}
                </span>
              </span>
              <span className="hidden shrink-0 overflow-hidden rounded-lg border border-line sm:block">
                <Image
                  src={lessonCover(lesson.slug)}
                  alt=""
                  width={1200}
                  height={750}
                  className="h-20 w-32 object-cover"
                  sizes="128px"
                />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
