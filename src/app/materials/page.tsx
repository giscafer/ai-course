import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "材料清单",
  description:
    "家庭科创课材料清单：从记录本、纸杯、纸板到低压电路、Scratch、Python 和 AI 工具，先准备第一组就能开课。",
  alternates: { canonical: "/materials" },
};

const groups: { title: string; items: string[]; href?: string; linkLabel?: string }[] = [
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
    href: "/resources#software",
    linkLabel: "查看官方下载链接",
  },
];

export default function MaterialsPage() {
  return (
    <main id="main-content" className="wrap py-10">
      <p className="kicker">开课前扫一眼</p>
      <h1 className="mt-0 mb-3 text-3xl md:text-4xl">材料清单</h1>
      <p className="mt-0 mb-8 max-w-2xl leading-7 text-ink-soft">
        先准备第一组就能上前几课。电路材料等到「安全小电路」那课再拿出来，并且只使用低压电池盒。大部分材料都能用家里现成的东西替代。
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <section key={group.title} className="paper p-5">
            <h2 className="mt-0 mb-3 text-lg">{group.title}</h2>
            <ul className="mb-0 grid list-none gap-2 p-0 leading-7 text-ink-soft">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-fill" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            {group.href ? (
              <p className="mt-3 mb-0 text-sm">
                <Link href={group.href} className="text-accent hover:underline">
                  {group.linkLabel}
                </Link>
              </p>
            ) : null}
          </section>
        ))}
      </div>

      <section className="paper mt-4 border-l-4 border-l-pop p-5">
        <h2 className="mt-0 mb-3 text-lg">安全使用</h2>
        <p className="mb-0 leading-7 text-ink-soft">
          电池不放进嘴里，导线不咬，实验结束先拆电池；剪刀、打孔器和热熔胶由家长操作。没有专用套件也能上课，
          需要替代方案时可以去
          <Link href="/customize" className="mx-1 text-accent hover:underline">
            定制工坊
          </Link>
          让 AI 帮你列替换清单。
        </p>
      </section>
    </main>
  );
}
