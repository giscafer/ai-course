import type { Metadata } from "next";
import { CustomizeForm } from "@/components/CustomizeForm";

export const metadata: Metadata = {
  title: "定制工坊",
};

export default function CustomizePage() {
  return (
    <main className="wrap py-10">
      <h1 className="mt-0 mb-3 text-3xl">按孩子定制 4 周课</h1>
      <p className="mt-0 mb-8 max-w-2xl text-ink-soft">
        先选年级和兴趣，工坊会排出起步课，并生成一段可复制的提示词。你把它交给 AI，就能把主题改成孩子愿意做的样子。
      </p>
      <CustomizeForm />
    </main>
  );
}
