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
      <p className="kicker">不用登录，实时生成</p>
      <h1 className="mt-0 mb-3 text-3xl md:text-4xl">按孩子定制 4 周课</h1>
      <p className="mt-0 mb-8 max-w-2xl leading-7 text-ink-soft">
        先选年级和兴趣，工坊会排出起步课，并生成一段可复制的提示词。你把它交给 AI，就能把主题改成孩子愿意做的样子。所有选择都只在本机处理。
      </p>
      <CustomizeForm />
    </main>
  );
}
