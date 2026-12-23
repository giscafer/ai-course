import type { Metadata } from "next";
import Link from "next/link";
import { LessonDoneMark } from "@/components/ProgressToggle";
import { lessons } from "@/data/lessons";
import { tracks } from "@/data/tracks";

export const metadata: Metadata = {
  title: "课程路径",
};

export default function PathPage() {
  return (
    <main className="wrap py-10">
      <h1 className="mt-0 mb-3 text-3xl">循序渐进的 24 课</h1>
      <p className="mt-0 mb-8 max-w-2xl text-ink-soft">
        建议一周 1 课。如果孩子兴致高，一周 2 课也可以，但不要跳过开课准备和身体编程。进度记在这台设备的浏览器里。
      </p>

      <div className="grid gap-8">
        {tracks.map((track) => {
          const trackLessons = lessons.filter((lesson) => lesson.track === track.id);
          return (
            <section key={track.id}>
              <div className="mb-3 flex items-end justify-between gap-3">
                <div>
                  <h2 className="m-0 text-xl">{track.title}</h2>
                  <p className="mt-1 mb-0 text-sm text-ink-soft">{track.summary}</p>
                </div>
                <Link href={`/tracks/${track.id}`} className="shrink-0 whitespace-nowrap text-sm text-accent">
                  看这一段
                </Link>
              </div>
              <ol className="m-0 grid list-none gap-3 p-0">
                {trackLessons.map((lesson) => (
                  <li key={lesson.slug}>
                    <Link
                      href={`/lessons/${lesson.slug}`}
                      className="paper flex flex-col gap-2 p-4 no-underline md:flex-row md:items-center md:justify-between"
                    >
                      <span>
                        <span className="text-sm text-ink-soft">第 {lesson.number} 课</span>
                        <span className="mt-1 block text-lg font-semibold">{lesson.title}</span>
                        <span className="mt-1 block text-sm text-ink-soft">{lesson.oneLiner}</span>
                      </span>
                      <span className="flex items-center gap-3 text-sm text-ink-soft">
                        <LessonDoneMark slug={lesson.slug} />
                        {lesson.minutes} 分钟
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </main>
  );
}
