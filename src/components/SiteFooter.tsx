import Link from "next/link";
import { GithubLogo, Globe, Scales, XLogo } from "@phosphor-icons/react/dist/ssr";
import { Brand } from "@/components/Logo";
import { lessons } from "@/data/lessons";

const externalLinkClass =
  "grid h-11 w-11 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-ground-2 hover:text-ink";

const courseLinks = [
  { href: "/path", label: "课程路径" },
  { href: "/guide", label: "家长指南" },
  { href: "/customize", label: "定制工坊" },
  { href: "/materials", label: "材料清单" },
  { href: "/resources", label: "资源与下载" },
  { href: "/references", label: "课程参考" },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line py-10 text-sm text-ink-soft">
      <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-block rounded-xl no-underline" aria-label="家庭科创课 首页">
            <Brand />
          </Link>
          <p className="mt-4 mb-0 max-w-sm leading-7">
            给程序员家长的开源家庭科创教案。{lessons.length} 节课从动手结构到 AI 启蒙和展示表达，每课都能用 AI 按孩子兴趣改。
          </p>
        </div>

        <nav aria-label="页脚课程链接">
          <p className="mt-1 mb-3 font-semibold text-ink">课程</p>
          <ul className="m-0 grid list-none gap-2 p-0">
            {courseLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="相关信息">
          <p className="mt-1 mb-3 font-semibold text-ink">相关信息</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            <li>
              <a
                href="https://www.giscafer.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkClass}
                aria-label="作者博客 giscafer.com"
                title="博客 · giscafer.com"
              >
                <Globe size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/giscafer/ai-course"
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkClass}
                aria-label="GitHub 源码"
                title="GitHub 源码"
              >
                <GithubLogo size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://x.com/nicky_lao"
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkClass}
                aria-label="作者 X：@nicky_lao"
                title="作者 X：@nicky_lao"
              >
                <XLogo size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/giscafer/ai-course/blob/main/LICENSE"
                target="_blank"
                rel="noopener noreferrer"
                className={externalLinkClass}
                aria-label="MIT 开源协议"
                title="MIT 开源协议"
              >
                <Scales size={20} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="wrap mt-8 border-t border-line pt-5 text-xs">
        <p className="m-0">© 2026 家庭科创课 · 开源、可改、可复制给每个愿意陪孩子动手的家庭。</p>
      </div>
    </footer>
  );
}
