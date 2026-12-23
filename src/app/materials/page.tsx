import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "材料清单",
};

const groups = [
  {
    title: "一开始就准备",
    items: ["记录本和铅笔", "托盘或鞋盒", "A4 纸和硬纸板", "胶带、剪刀、尺", "纸杯、瓶盖、橡皮筋"],
  },
  {
    title: "结构和小车",
    items: ["竹签", "棉线", "衣夹", "吸管", "两摞一样高的书", "硬币或积木"],
  },
  {
    title: "实验",
    items: ["一盆水和毛巾", "橡皮泥", "低压电池盒、导线、小灯泡", "两株小苗或两颗蒜"],
  },
  {
    title: "屏幕工具",
    items: ["Scratch 或 ScratchJr", "Python 3", "Teachable Machine", "家长自己的 AI 对话工具"],
  },
];

export default function MaterialsPage() {
  return (
    <main className="wrap py-10">
      <h1 className="mt-0 mb-3 text-3xl">材料清单</h1>
      <p className="mt-0 mb-8 max-w-2xl text-ink-soft">
        先准备第一组就能上前几课。电路材料等到第 13 课再拿出来，并且只使用低压电池盒。
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <section key={group.title} className="paper p-5">
            <h2 className="mt-0 text-lg">{group.title}</h2>
            <ul className="mb-0 grid gap-2 pl-5 leading-7 text-ink-soft">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
