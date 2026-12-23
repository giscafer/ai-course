"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Car,
  Check,
  Cube,
  DeviceMobile,
  GameController,
  PaintBrush,
  PawPrint,
  Rocket,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { buildPlan, interests } from "@/data/customize";
import type { InterestId } from "@/data/types";
import { lessonCover } from "@/lib/covers";

const grades = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"];

const interestIcons = {
  animals: PawPrint,
  cars: Car,
  space: Rocket,
  drawing: PaintBrush,
  games: GameController,
} as const;

const timeOptions = [
  { value: 40, label: "一周 1 课", hint: "约 40 分钟" },
  { value: 80, label: "一周 2 课", hint: "约 80 分钟" },
];

const tabBase = "rounded-md px-3 py-2 text-sm font-medium transition-colors";
const tabSelected = "bg-paper text-ink shadow-sm";
const tabIdle = "text-ink-soft hover:text-ink";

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
  const selectedInterest = interests.find((item) => item.id === interest) ?? interests[0];

  return (
    <div className="grid gap-8">
      <form
        className="paper grid gap-6 p-5 sm:p-6"
        onSubmit={(event) => event.preventDefault()}
        aria-label="定制课程条件"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="grid gap-2">
            <p id="grade-label" className="m-0 text-sm font-medium">
              孩子年级
            </p>
            <div
              role="group"
              aria-labelledby="grade-label"
              className="grid grid-cols-3 gap-1 rounded-lg bg-ground-2 p-1 sm:grid-cols-6"
            >
              {grades.map((item) => {
                const active = grade === item;
                return (
                  <button
                    key={item}
                    type="button"
                    className={`${tabBase} ${active ? tabSelected : tabIdle}`}
                    aria-pressed={active}
                    onClick={() => setGrade(item)}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-2">
            <p id="time-label" className="m-0 text-sm font-medium">
              每周可上课时间
            </p>
            <div
              role="group"
              aria-labelledby="time-label"
              className="grid grid-cols-2 gap-1 rounded-lg bg-ground-2 p-1"
            >
              {timeOptions.map((option) => {
                const active = weeklyMinutes === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`${tabBase} flex flex-col items-start px-4 text-left ${
                      active ? tabSelected : tabIdle
                    }`}
                    aria-pressed={active}
                    onClick={() => setWeeklyMinutes(option.value)}
                  >
                    <span>{option.label}</span>
                    <span className="mt-0.5 text-xs font-normal text-ink-soft">{option.hint}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-2">
          <p id="interest-label" className="m-0 text-sm font-medium">
            最近最感兴趣
          </p>
          <div
            role="group"
            aria-labelledby="interest-label"
            className="grid grid-cols-2 gap-2 sm:grid-cols-5"
          >
            {interests.map((item) => {
              const Icon = interestIcons[item.id];
              const active = interest === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`relative flex min-h-20 flex-col items-start justify-between rounded-lg border p-3 text-left transition-colors ${
                    active
                      ? "border-primary bg-secondary"
                      : "border-line bg-paper hover:bg-ground-2"
                  }`}
                  aria-pressed={active}
                  onClick={() => setInterest(item.id)}
                >
                  <Icon
                    size={20}
                    className={active ? "text-accent" : "text-ink-soft"}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium">{item.label}</span>
                  {active ? (
                    <Check
                      size={15}
                      weight="bold"
                      className="absolute top-3 right-3 text-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
          <p className="m-0 text-sm leading-6 text-ink-soft">
            <span className="font-medium text-ink">{selectedInterest.label}：</span>
            {selectedInterest.theme}
          </p>
        </div>

        <div className="grid gap-2">
          <p id="devices-label" className="m-0 text-sm font-medium">
            家里有什么
          </p>
          <div
            role="group"
            aria-labelledby="devices-label"
            className="grid gap-2 sm:grid-cols-2"
          >
            <button
              type="button"
              role="switch"
              aria-checked={hasTablet}
              className={`flex items-center gap-3 rounded-lg border px-3 py-3 text-left text-sm transition-colors ${
                hasTablet
                  ? "border-primary bg-secondary text-ink"
                  : "border-line bg-paper text-ink-soft hover:text-ink"
              }`}
              onClick={() => setHasTablet((value) => !value)}
            >
              <DeviceMobile size={18} aria-hidden="true" />
              <span>平板或电脑</span>
              <span
                className={`ml-auto grid h-5 w-5 place-items-center rounded-full border ${
                  hasTablet
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-line text-transparent"
                }`}
                aria-hidden="true"
              >
                <Check size={12} weight="bold" />
              </span>
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={hasBlocks}
              className={`flex items-center gap-3 rounded-lg border px-3 py-3 text-left text-sm transition-colors ${
                hasBlocks
                  ? "border-primary bg-secondary text-ink"
                  : "border-line bg-paper text-ink-soft hover:text-ink"
              }`}
              onClick={() => setHasBlocks((value) => !value)}
            >
              <Cube size={18} aria-hidden="true" />
              <span>积木或乐高</span>
              <span
                className={`ml-auto grid h-5 w-5 place-items-center rounded-full border ${
                  hasBlocks
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-line text-transparent"
                }`}
                aria-hidden="true"
              >
                <Check size={12} weight="bold" />
              </span>
            </button>
          </div>
          <p className="m-0 text-xs leading-5 text-ink-soft">
            没有平板或积木也能上，工坊会自动替换成家里常见材料。
          </p>
        </div>
      </form>

      <section className="grid gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="mt-0 mb-2 text-xl font-semibold tracking-tight">4 周安排</h2>
            <p className="m-0 text-sm text-ink-soft" aria-live="polite">
              当前方案：{grade} · 兴趣「{selectedInterest.label}」· 每周 {plan.weeklyLessons} 课，共 4 周
            </p>
          </div>
          <span className="badge">
            {plan.weeklyLessons === 2 ? "一周 2 课" : "一周 1 课"}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {plan.weeks.map((week) => (
            <section key={week.week} className="paper p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="m-0 text-base font-semibold">第 {week.week} 周</h3>
                <span className="text-xs text-ink-soft">{week.lessons.length} 课</span>
              </div>
              {week.lessons.length === 0 ? (
                <p className="m-0 text-sm leading-6 text-ink-soft">这一周先复习记录本，不排新课。</p>
              ) : (
                <ul className="m-0 grid list-none gap-3 p-0">
                  {week.lessons.map((lesson) => (
                    <li key={lesson.slug}>
                      <Link
                        href={`/lessons/${lesson.slug}`}
                        className="flex gap-3 rounded-lg border border-line bg-ground p-3 no-underline transition-colors hover:bg-ground-2"
                      >
                        <span className="hidden shrink-0 overflow-hidden rounded-md border border-line sm:block">
                          <Image
                            src={lessonCover(lesson.slug)}
                            alt=""
                            width={1200}
                            height={750}
                            className="h-14 w-20 object-cover"
                            sizes="80px"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-ink-soft">
                            第 {lesson.number} 课 · {lesson.minutes} 分钟
                          </span>
                          <span className="mt-1 block text-sm font-semibold">{lesson.title}</span>
                          <span className="mt-1 block text-xs leading-5 text-ink-soft">
                            {lesson.oneLiner}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="paper p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="m-0 mb-2 text-lg font-semibold">交给 AI 继续改</h2>
              <p className="m-0 text-sm leading-6 text-ink-soft">
                把下面这段提示词贴到你常用的 AI。它会按年级和兴趣改主题，但应保留每课要练的能力。
              </p>
            </div>
            <CopyButton text={plan.prompt} label="复制 4 周提示词" />
          </div>
          <pre className="mt-4 max-h-80 overflow-auto rounded-lg border border-line bg-ground p-4 text-sm leading-6 whitespace-pre-wrap">
            {plan.prompt}
          </pre>
        </section>
      </section>
    </div>
  );
}
