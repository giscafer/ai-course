"use client";

import { CheckCircle, Circle } from "@phosphor-icons/react";
import { useMemo, useSyncExternalStore } from "react";

const KEY = "ai_course_done";
const EVENT = "ai-course-progress";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(EVENT, onStoreChange);
  };
}

function getSnapshot() {
  return localStorage.getItem(KEY) ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

function parseDone(raw: string) {
  try {
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}

function useDoneList() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => parseDone(raw), [raw]);
}

export function useDoneSlugs() {
  return useDoneList();
}

function writeDone(next: string[]) {
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

export function ProgressToggle({ slug, className = "" }: { slug: string; className?: string }) {
  const done = useDoneList().includes(slug);

  function toggle() {
    const current = parseDone(getSnapshot());
    const next = current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [...current, slug];
    writeDone(next);
  }

  return (
    <button type="button" className={`btn ${done ? "btn-ghost" : "btn-primary"} ${className}`} onClick={toggle}>
      {done ? <CheckCircle size={20} weight="fill" /> : <Circle size={20} />}
      {done ? "这课已上完" : "标记为已上完"}
    </button>
  );
}

export function ProgressSummary({ total }: { total: number }) {
  const count = new Set(useDoneList()).size;
  const percent = total > 0 ? Math.min(100, Math.round((count / total) * 100)) : 0;

  return (
    <div className="max-w-sm">
      <p className="m-0 text-sm text-ink-soft">
        本机进度 <span className="font-semibold text-ink">{count} / {total}</span> 课
      </p>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-ground-2"
        role="progressbar"
        aria-label="课程完成进度"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={Math.min(count, total)}
      >
        <div
          className="h-full rounded-full bg-accent-fill transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export function LessonDoneMark({ slug }: { slug: string }) {
  const done = useDoneList().includes(slug);
  if (!done) return null;
  return <span className="badge badge-accent">已上完</span>;
}
