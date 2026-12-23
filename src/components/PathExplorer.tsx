"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, MagnifyingGlass } from "@phosphor-icons/react";
import { useDeferredValue, useMemo, useState } from "react";
import { useDoneSlugs } from "@/components/ProgressToggle";
import type { Lesson, Track } from "@/data/types";
import { lessonCover } from "@/lib/covers";

type StatusFilter = "all" | "todo" | "done";

const statusOptions: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "todo", label: "未上完" },
  { id: "done", label: "已上完" },
];

const chipBase = "rounded-full border px-3 py-1.5 text-sm transition-colors";
const chipActive = "border-accent-fill bg-accent-fill text-accent-ink";
const chipIdle = "border-line bg-paper text-ink-soft hover:border-accent/50 hover:text-ink";

export function PathExplorer({ lessons, tracks }: { lessons: Lesson[]; tracks: Track[] }) {
  const doneSlugs = useDoneSlugs();
  const doneSet = useMemo(() => new Set(doneSlugs), [doneSlugs]);
  const [query, setQuery] = useState("");
  const [trackFilter, setTrackFilter] = useState("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const deferredQuery = useDeferredValue(query);

  const doneCount = lessons.filter((lesson) => doneSet.has(lesson.slug)).length;
  const nextTodo = lessons.find((lesson) => !doneSet.has(lesson.slug));
  const percent = lessons.length > 0 ? Math.round((doneCount / lessons.length) * 100) : 0;

  const filtered = useMemo(() => {
    const keyword = deferredQuery.trim().toLowerCase();

    return lessons.filter((lesson) => {
      if (trackFilter !== "all" && lesson.track !== trackFilter) return false;

      const isDone = doneSet.has(lesson.slug);
      if (status === "todo" && isDone) return false;
      if (status === "done" && !isDone) return false;
      if (!keyword) return true;

      const trackTitle = tracks.find((track) => track.id === lesson.track)?.title ?? "";
      return [lesson.title, lesson.oneLiner, lesson.objective, trackTitle, `第 ${lesson.number} 课`]
        .join(" ")
        .toLowerCase()
        .includes(keyword);
    });
  }, [deferredQuery, doneSet, lessons, status, trackFilter, tracks]);

  const groups = tracks
    .map((track) => ({
      track,
      items: filtered.filter((lesson) => lesson.track === track.id),
    }))
    .filter((group) => group.items.length > 0);

  const hasFilters = query.trim() !== "" || trackFilter !== "all" || status !== "all";

  function resetFilters() {
    setQuery("");
    setTrackFilter("all");
    setStatus("all");
  }

  return (
    <div>
      <section className="paper mb-6 grid gap-5 p-5 md:grid-cols-[1.1fr_auto] md:items-center">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="m-0 text-sm text-ink-soft">本机学习进度</p>
            <p className="m-0 text-sm font-semibold">
              {doneCount} / {lessons.length} 课
            </p>
          </div>
          <div
            className="mt-2 h-2.5 overflow-hidden rounded-full bg-ground-2"
            role="progressbar"
            aria-label="课程完成进度"
            aria-valuemin={0}
            aria-valuemax={lessons.length}
            aria-valuenow={doneCount}
          >
            <div
              className="h-full rounded-full bg-accent-fill transition-[width] duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-2 mb-0 text-xs text-ink-soft">
            进度只保存在这台设备的浏览器里，不会上传。
          </p>
        </div>

        <div className="flex flex-wrap gap-3 md:justify-end">
          {nextTodo ? (
            <Link href={`/lessons/${nextTodo.slug}`} className="btn btn-primary">
              {doneCount > 0 ? `接着上第 ${nextTodo.number} 课` : `从第 ${nextTodo.number} 课开始`}
              <ArrowRight size={18} />
            </Link>
          ) : (
            <Link href="/customize" className="btn btn-primary">
              全部完成，去定制下一轮
              <ArrowRight size={18} />
            </Link>
          )}
        </div>
      </section>

      <div className="mb-6 grid gap-3">
        <label className="relative block">
          <span className="sr-only">搜索课程</span>
          <MagnifyingGlass
            size={18}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-soft"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索课程标题或目标，例如：循环、电路、AI"
            className="search-input min-h-11 w-full rounded-lg border border-line bg-paper pr-4 pl-11 text-sm outline-none focus:border-ring"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="按阶段筛选">
          <span className="mr-1 text-xs font-semibold tracking-wide text-ink-soft">阶段</span>
          <button
            type="button"
            className={`${chipBase} ${trackFilter === "all" ? chipActive : chipIdle}`}
            aria-pressed={trackFilter === "all"}
            onClick={() => setTrackFilter("all")}
          >
            全部
          </button>
          {tracks.map((track) => (
            <button
              key={track.id}
              type="button"
              className={`${chipBase} ${trackFilter === track.id ? chipActive : chipIdle}`}
              aria-pressed={trackFilter === track.id}
              onClick={() => setTrackFilter(track.id)}
            >
              {track.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="按完成状态筛选">
          <span className="mr-1 text-xs font-semibold tracking-wide text-ink-soft">进度</span>
          {statusOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`${chipBase} ${status === option.id ? chipActive : chipIdle}`}
              aria-pressed={status === option.id}
              onClick={() => setStatus(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {hasFilters ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-soft">
          <p className="m-0">
            筛选后显示 <span className="font-semibold text-ink">{filtered.length}</span> / {lessons.length} 课
          </p>
          <button type="button" className="text-accent hover:underline" onClick={resetFilters}>
            清除筛选
          </button>
        </div>
      ) : null}

      {groups.length === 0 ? (
        <section className="paper p-8 text-center">
          <h2 className="mt-0 mb-2 text-lg">没有找到匹配的课程</h2>
          <p className="mb-4 text-ink-soft">换一个关键词，或清除筛选看看全部 {lessons.length} 课。</p>
          <button type="button" className="btn btn-ghost" onClick={resetFilters}>
            清除筛选
          </button>
        </section>
      ) : (
        <div className="grid gap-8">
          {groups.map(({ track, items }) => (
            <section key={track.id} aria-labelledby={`track-${track.id}`}>
              <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 id={`track-${track.id}`} className="m-0 text-xl">
                    {track.title}
                  </h2>
                  <p className="mt-1 mb-0 text-sm text-ink-soft">{track.summary}</p>
                </div>
                <Link
                  href={`/tracks/${track.id}`}
                  className="shrink-0 whitespace-nowrap text-sm font-medium text-accent hover:underline"
                >
                  看这一段 · {items.length} 课
                </Link>
              </div>
              <ol className="m-0 grid list-none gap-3 p-0">
                {items.map((lesson) => {
                  const isDone = doneSet.has(lesson.slug);
                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={`/lessons/${lesson.slug}`}
                        className="paper paper-hover flex items-center gap-4 p-4 no-underline"
                      >
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-sm font-semibold ${
                            isDone ? "bg-accent-fill text-accent-ink" : "bg-ground-2 text-ink"
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle size={18} weight="fill" aria-hidden="true" />
                          ) : (
                            lesson.number
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                            <span>第 {lesson.number} 课</span>
                            <span aria-hidden="true">·</span>
                            <span>{lesson.minutes} 分钟</span>
                            {isDone ? (
                              <span className="badge badge-accent ml-auto">已上完</span>
                            ) : null}
                          </span>
                          <span className="mt-1 block text-base font-semibold">{lesson.title}</span>
                          <span className="mt-1 block text-sm leading-6 text-ink-soft">
                            {lesson.oneLiner}
                          </span>
                        </span>
                        <span className="hidden shrink-0 overflow-hidden rounded-lg border border-line sm:block">
                          <Image
                            src={lessonCover(lesson.slug)}
                            alt=""
                            width={1200}
                            height={750}
                            className="h-16 w-24 object-cover"
                            sizes="96px"
                          />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
