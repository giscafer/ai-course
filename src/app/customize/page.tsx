import type { Metadata } from "next";
import { CustomizeForm } from "@/components/CustomizeForm";

export const metadata: Metadata = {
  title: "定制工坊",
  description:
    "按孩子年级、兴趣和每周可上课时间，生成 4 周家庭科创课安排和可直接复制给 AI 的定制提示词。",
  alternates: { canonical: "/customize" },
};

export default function CustomizePage() {
  return (
    <main id="main-content" className="wrap py-10">
      <div className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <p className="kicker m-0">定制工坊</p>
          <span className="badge">不用登录</span>
          <span className="badge">只在本机处理</span>
        </div>
        <h1 className="mt-3 mb-3 text-3xl font-semibold tracking-tight md:text-4xl">
          按孩子定制 4 周课
        </h1>
        <p className="m-0 text-base leading-7 text-ink-soft">
          先选年级和兴趣，工坊会排出起步课，并生成一段可复制的提示词。你把它交给 AI，就能把主题改成孩子愿意做的样子。
        </p>
      </div>
      <div className="mt-8">
        <CustomizeForm />
      </div>
    </main>
  );
}
