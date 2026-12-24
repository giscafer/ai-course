import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Books, GlobeHemisphereWest } from "@phosphor-icons/react/dist/ssr";
import { lessonDetails } from "@/data/lessonDetails";
import { lessons } from "@/data/lessons";
import { sources, type Source } from "@/data/sources";

export const metadata: Metadata = {
  title: "课程参考与教研依据",
  description:
    "家庭科创课参考了哪些国内课标和国际课程：教育部 2022 课程标准和 2025 AI 指南、Code.org、Scratch 创意编程、CS Unplugged、NGSS、Science Buddies、AI4K12、UNESCO 等。",
  alternates: { canonical: "/references" },
};

const principles = [
  {
    title: "国内课标保底线",
    body: "科学探究、算法与过程控制、信息社会责任和安全用电，对齐教育部 2022 年课程标准和 2025 年 AI 使用指南，确保家庭课不偏离基础教育目标。",
  },
  {
    title: "国际课程借活动结构",
    body: "借鉴 CS Unplugged 的不插电游戏、Code.org 的调试循环、Scratch 的项目式创作、NGSS 的科学实践和设计流程，把它们改写成 30 到 50 分钟的家庭版。",
  },
  {
    title: "不照搬套件和品牌",
    body: "国际课常绑定 micro:bit、机器人套件或付费平台。本站只用低压电池、纸板、Scratch 和免费工具，保留能力目标，替换材料与工具。",
  },
  {
    title: "每课标明出处",
    body: "每一课都有对应的参考来源和借鉴点；课程页面和这里都能看到来源与用途，方便家长查原文或继续延伸。",
  },
];

function usedBy(source: Source) {
  return lessons.filter((lesson) =>
    lessonDetails[lesson.slug]?.references.some((reference) => reference.sourceId === source.id),
  );
}

export default function ReferencesPage() {
  const groups = [
    { region: "国内", label: "国内课标、指南与公共资源" },
    { region: "国际", label: "国际课程、标准与免费工具" },
  ] as const;

  const usedCount = sources.filter((source) => usedBy(source).length > 0).length;

  return (
    <main id="main-content" className="wrap py-10">
      <p className="kicker">不是凭空编的</p>
      <h1 className="mt-0 mb-3 text-3xl md:text-4xl">课程参考与教研依据</h1>
      <p className="mt-0 mb-8 max-w-2xl text-lg leading-8 text-ink-soft">
        这套课借鉴了 {sources.length} 份国内外课程、标准与工具资源，其中 {usedCount} 份直接支撑到具体课程。借鉴的是活动结构、认知台阶和评价方式，不是照搬教材或品牌套件。
      </p>

      <section className="grid gap-4 md:grid-cols-2">
        {principles.map((item) => (
          <article key={item.title} className="paper p-5">
            <h2 className="mt-0 mb-2 text-lg">{item.title}</h2>
            <p className="mb-0 leading-7 text-ink-soft">{item.body}</p>
          </article>
        ))}
      </section>

      {groups.map((group) => {
        const items = sources.filter((source) => source.region === group.region);
        return (
          <section key={group.region} className="mt-10">
            <div className="mb-4 flex items-center gap-2">
              {group.region === "国内" ? (
                <Books size={21} className="text-accent" aria-hidden="true" />
              ) : (
                <GlobeHemisphereWest size={21} className="text-accent" aria-hidden="true" />
              )}
              <h2 className="m-0 text-2xl">{group.label}</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {items.map((source) => {
                const usages = usedBy(source);
                return (
                  <article key={source.id} id={source.id} className="paper p-5">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1 text-lg font-semibold leading-7 text-ink hover:text-accent"
                    >
                      {source.title}
                      <ArrowUpRight size={15} className="mt-1.5 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="mt-0 mb-2 text-xs text-ink-soft">{source.publisher}</p>
                    <p className="mt-0 mb-3 leading-7 text-ink-soft">{source.note}</p>
                    <p className="m-0 text-xs leading-6 text-ink-soft">
                      <span className="font-semibold text-ink">用于：</span>
                      {usages.length > 0 ? (
                        <span className="inline-flex flex-wrap gap-x-2 gap-y-1 align-middle">
                          {usages.map((lesson) => (
                            <Link
                              key={lesson.slug}
                              href={`/lessons/${lesson.slug}`}
                              className="text-accent hover:underline"
                            >
                              第 {lesson.number} 课《{lesson.title}》
                            </Link>
                          ))}
                        </span>
                      ) : (
                        "家长备课背景资料"
                      )}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className="paper mt-10 border-l-4 border-l-accent p-5">
        <h2 className="mt-0 mb-2 text-lg">这些资料怎么用</h2>
        <p className="mb-0 leading-7 text-ink-soft">
          家长不必全部读完。备某一课时，点开课页底部的「本课参考」看 2 到 4 条即可；想给孩子换主题时，先看该课要练的能力，再用本站的
          <Link href="/customize" className="mx-1 text-accent hover:underline">
            定制工坊
          </Link>
          改写。不要把国际课程的活动流程直接搬进家里，先按家里的材料、时间和安全条件做减法。
        </p>
        <p className="mt-3 mb-0 leading-7 text-ink-soft">
          想找软件官方下载入口、国内外开放课程和公益资源，可以继续看
          <Link href="/resources" className="mx-1 text-accent hover:underline">
            资源与开放课程
          </Link>
          。
        </p>
      </section>
    </main>
  );
}
