import type { Metadata, Viewport } from "next";
import { Geist_Mono, Noto_Sans_SC } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { lessons } from "@/data/lessons";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const noto = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = "https://ai-course.giscafer.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "家庭科创课",
  title: {
    default: "家庭科创课 · 给程序员家长的开源科创教案",
    template: "%s · 家庭科创课",
  },
  description:
    `给程序员家长的开源家庭科创教案。${lessons.length} 节可上课的课从动手结构、编程、科学项目到 AI 启蒙和展示表达，可按孩子兴趣定制，材料以家里常见物品为主，每课标明国内外课程参考。`,
  keywords: ["家庭科创课", "科创教案", "少儿编程", "STEM 教育", "家庭实验", "AI 启蒙", "开源教案"],
  authors: [{ name: "giscafer", url: "https://www.giscafer.com/" }],
  creator: "giscafer",
  robots: { index: true, follow: true },
  openGraph: {
    title: "家庭科创课",
    description: `在家把科创课教起来。${lessons.length} 节开源教案，可用 AI 按孩子兴趣定制，每课标明国内外课程参考。`,
    url: siteUrl,
    siteName: "家庭科创课",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "家庭科创课",
    description: `在家把科创课教起来。${lessons.length} 节开源教案，可用 AI 按孩子兴趣定制，每课标明国内外课程参考。`,
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${noto.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <a href="#main-content" className="skip-link">
          跳到主要内容
        </a>
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
