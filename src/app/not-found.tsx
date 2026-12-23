import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <main id="main-content" className="wrap grid min-h-[60vh] place-items-center py-16 text-center">
      <div className="max-w-md">
        <LogoMark className="mx-auto h-16 w-16" />
        <p className="kicker mt-6">404</p>
        <h1 className="mt-0 mb-3 text-3xl">这页找不到</h1>
        <p className="mt-0 mb-6 leading-7 text-ink-soft">
          可能链接写错了，或者这一课已经调整了位置。回到课程路径看看全部 24 课。
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/path" className="btn btn-primary">
            打开课程路径
          </Link>
          <Link href="/" className="btn btn-ghost">
            回到首页
          </Link>
        </div>
      </div>
    </main>
  );
}
