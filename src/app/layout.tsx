import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_SC } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://ai-course.giscafer.com"),
  title: {
    default: "家庭科创课",
    template: "%s · 家庭科创课",
  },
  description:
    "给程序员家长的开源家庭科创教案。从动手结构、编程、科学项目到 AI 启蒙，可按孩子兴趣循序渐进地教。",
  openGraph: {
    title: "家庭科创课",
    description: "在家把科创课教起来。开源教案，可用 AI 按孩子兴趣定制。",
    url: "https://ai-course.giscafer.com",
    siteName: "家庭科创课",
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className={`${noto.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
