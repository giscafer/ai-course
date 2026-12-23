"use client";

import { CheckCircle, Circle } from "@phosphor-icons/react";
import { useSyncExternalStore } from "react";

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
  return parseDone(raw);
}

function writeDone(next: string[]) {
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

export function ProgressToggle({ slug }: { slug: string }) {
  const done = useDoneList().includes(slug);

  function toggle() {
    const current = parseDone(getSnapshot());
    const next = current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [...current, slug];
    writeDone(next);
  }

  return (
    <button type="button" className={`btn ${done ? "btn-ghost" : "btn-primary"}`} onClick={toggle}>
      {done ? <CheckCircle size={20} weight="fill" /> : <Circle size={20} />}
      {done ? "这课已上完" : "标记为已上完"}
    </button>
  );
}

export function ProgressSummary({ total }: { total: number }) {
  const count = useDoneList().length;

  return (
    <p className="m-0 text-sm text-ink-soft">
      本机进度 {count} / {total} 课
    </p>
  );
}

export function LessonDoneMark({ slug }: { slug: string }) {
  const done = useDoneList().includes(slug);
  if (!done) return null;
  return <span className="text-ok text-sm font-semibold">已上完</span>;
}
