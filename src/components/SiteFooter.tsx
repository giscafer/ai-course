import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line py-10 text-sm text-ink-soft">
      <div className="wrap flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="m-0">家庭科创课：给程序员家长的开源教案，可按孩子兴趣改。</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/guide" className="hover:text-ink">
            怎么教
          </Link>
          <a
            href="https://github.com/giscafer/ai-course"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            GitHub
          </a>
          <a
            href="https://www.giscafer.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            giscafer.com
          </a>
        </div>
      </div>
    </footer>
  );
}
