import type { Metadata } from "next";
import { PathExplorer } from "@/components/PathExplorer";
import { lessons } from "@/data/lessons";
import { tracks } from "@/data/tracks";

export const metadata: Metadata = {
  title: "课程路径",
  description:
    "家庭科创课 37 节完整路径。按阶段查看课程、搜索主题、筛选未完成课程，并在本机记录学习进度。",
  alternates: { canonical: "/path" },
};

export default function PathPage() {
  return (
    <main id="main-content" className="wrap py-10">
      <p className="kicker">课程地图</p>
      <h1 className="mt-0 mb-3 text-3xl md:text-4xl">循序渐进的 {lessons.length} 课</h1>
      <p className="mt-0 mb-8 max-w-2xl leading-7 text-ink-soft">
        建议按顺序一周 1 课。开课准备和身体编程不要跳过；如果孩子兴致高，一周 2 课也可以。进度记在这台设备的浏览器里。
      </p>
      <PathExplorer lessons={lessons} tracks={tracks} />
    </main>
  );
}
