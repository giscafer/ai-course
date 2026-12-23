"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { buildPlan, interests } from "@/data/customize";
import type { InterestId } from "@/data/types";

export function CustomizeForm() {
  const [grade, setGrade] = useState("二年级");
  const [interest, setInterest] = useState<InterestId>("cars");
  const [weeklyMinutes, setWeeklyMinutes] = useState(40);
  const [hasTablet, setHasTablet] = useState(true);
  const [hasBlocks, setHasBlocks] = useState(false);

  const plan = useMemo(
    () =>
      buildPlan({
        grade,
        interest,
        weeklyMinutes,
        hasTablet,
        hasBlocks,
      }),
    [grade, interest, weeklyMinutes, hasTablet, hasBlocks],
  );
  const selectedInterest = interests.find((item) => item.id === interest);

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <form className="paper grid gap-4 p-5" onSubmit={(event) => event.preventDefault()}>
        <label className="grid gap-2 text-sm font-medium">
          孩子年级
          <select
            className="min-h-11 rounded-xl border border-line bg-ground px-3"
            value={grade}
            onChange={(event) => setGrade(event.target.value)}
          >
            {["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <fieldset className="grid gap-2">
          <legend className="text-sm font-medium">最近最感兴趣</legend>
          <div className="flex flex-wrap gap-2">
            {interests.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`rounded-full border px-3 py-2 text-sm ${
                  interest === item.id
                    ? "border-accent-fill bg-accent-fill text-accent-ink"
                    : "border-line bg-ground"
                }`}
                aria-pressed={interest === item.id}
                onClick={() => setInterest(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="grid gap-2 text-sm font-medium">
          每周可上课时间
          <select
            className="min-h-11 rounded-xl border border-line bg-ground px-3"
            value={weeklyMinutes}
            onChange={(event) => setWeeklyMinutes(Number(event.target.value))}
          >
            <option value={40}>大约 40 分钟，一周 1 课</option>
            <option value={80}>大约 80 分钟，一周 2 课</option>
          </select>
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={hasTablet}
            onChange={(event) => setHasTablet(event.target.checked)}
          />
          家里有平板或电脑
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={hasBlocks}
            onChange={(event) => setHasBlocks(event.target.checked)}
          />
          家里有积木或乐高
        </label>
      </form>

      <div className="grid gap-4">
        <p className="m-0 text-sm text-ink-soft" aria-live="polite">
          当前方案：{grade} · 兴趣「{selectedInterest?.label}」· 每周 {plan.weeklyLessons} 课，共 4 周
        </p>
        {plan.weeks.map((week) => (
          <section key={week.week} className="paper p-5">
            <h2 className="mt-0 mb-3 text-lg">第 {week.week} 周</h2>
            {week.lessons.length === 0 ? (
              <p className="m-0 text-ink-soft">这一周先复习记录本，不排新课。</p>
            ) : (
              <ul className="m-0 grid list-none gap-3 p-0">
                {week.lessons.map((lesson) => (
                  <li key={lesson.slug} className="rounded-xl bg-ground p-4">
                    <p className="m-0 text-sm text-ink-soft">第 {lesson.number} 课</p>
                    <Link href={`/lessons/${lesson.slug}`} className="text-lg font-semibold">
                      {lesson.title}
                    </Link>
                    <p className="mb-0 mt-2 text-sm text-ink-soft">{lesson.oneLiner}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="paper p-5">
          <h2 className="mt-0 text-lg">交给 AI 继续改</h2>
          <p className="text-ink-soft">
            把下面这段提示词贴到你常用的 AI。它会按年级和兴趣改主题，但应保留每课要练的能力。
          </p>
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl bg-ground p-4 text-sm leading-6">
            {plan.prompt}
          </pre>
          <CopyButton text={plan.prompt} label="复制 4 周定制提示词" />
        </section>
      </div>
    </div>
  );
}
