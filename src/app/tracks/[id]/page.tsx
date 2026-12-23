import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLessonsByTrack } from "@/data/lessons";
import { getTrack, tracks } from "@/data/tracks";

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
  return { title: track?.title ?? "课程分段" };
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

  return (
    <main className="wrap py-10">
      <p className="kicker">课程分段</p>
      <h1 className="mt-0 mb-3 text-3xl">{track.title}</h1>
      <p className="mt-0 mb-2 max-w-2xl text-lg leading-8 text-ink-soft">{track.summary}</p>
      <p className="mt-0 mb-8 text-sm text-ink-soft">{track.forWhom}</p>
      <ol className="m-0 grid list-none gap-3 p-0">
        {trackLessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link href={`/lessons/${lesson.slug}`} className="paper block p-5 no-underline">
              <p className="m-0 text-sm text-ink-soft">
                第 {lesson.number} 课 · {lesson.ages} · {lesson.minutes} 分钟
              </p>
              <h2 className="mt-1 mb-2 text-xl">{lesson.title}</h2>
              <p className="m-0 text-ink-soft">{lesson.oneLiner}</p>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
