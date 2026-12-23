import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Camera,
  Code,
  DeviceMobile,
  Globe,
  GraduationCap,
  Info,
  Monitor,
  MonitorPlay,
  ShieldCheck,
  TerminalWindow,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import {
  domesticCourseGroups,
  internationalCourseGroups,
  parentCourses,
  parentSupport,
  parentingBooks,
  softwareTools,
  videoGroups,
  type AccessType,
  type CourseResource,
} from "@/data/resources";

export const metadata: Metadata = {
  title: "资源与开放课程",
  description:
    "Scratch、ScratchJr、Python、Teachable Machine 和 AI 工具的官方下载入口，国内外开放课程，科学、编程与家庭教育视频，以及家长课程、公益资源和育儿书单。",
  alternates: { canonical: "/resources" },
};

const sectionLinks = [
  { id: "software", label: "软件下载", count: softwareTools.length },
  {
    id: "open-courses",
    label: "开放课程",
    count: [...domesticCourseGroups, ...internationalCourseGroups].reduce(
      (total, group) => total + group.courses.length,
      0,
    ),
  },
  {
    id: "videos",
    label: "视频资源",
    count: videoGroups.reduce((total, group) => total + group.courses.length, 0),
  },
  { id: "parenting", label: "家长课堂", count: parentCourses.length + parentSupport.length },
  { id: "books", label: "家长书单", count: parentingBooks.length },
];

const usageNotes = [
  {
    icon: ShieldCheck,
    title: "只从官方入口下载",
    body: "软件和 App 都从官网或官方应用商店获取。本站不转载安装包，也不推荐破解版。",
  },
  {
    icon: Info,
    title: "先确认免费范围",
    body: "“免费”指可以免费学习；证书、学分、作业批改等增值服务可能收费，报名前看页面说明。",
  },
  {
    icon: UsersThree,
    title: "家长先学一点",
    body: "课程和书单不是任务清单。挑一门课或一本书，先把一个方法用回每周的亲子相处。",
  },
];

const softwareIcons: Record<string, typeof Code> = {
  scratch: Code,
  scratchjr: DeviceMobile,
  python: TerminalWindow,
  teachable: Camera,
  "ai-assistant": Brain,
  browser: Monitor,
};

function accessBadgeClass(access: AccessType) {
  return access === "免费" ? "badge badge-accent shrink-0" : "badge shrink-0";
}

function bookSearchUrl(title: string) {
  return `https://search.douban.com/book/subject_search?search_text=${encodeURIComponent(title)}`;
}

function CourseList({ items }: { items: CourseResource[] }) {
  return (
    <ul className="paper mx-0 mt-3 mb-0 list-none divide-y divide-line overflow-hidden p-0">
      {items.map((item) => (
        <li
          key={item.name}
          className="grid gap-2 p-4 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)_auto] md:items-start md:gap-5"
        >
          <div className="min-w-0">
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-1 font-semibold text-ink no-underline underline-offset-4 hover:text-accent hover:underline"
              aria-label={`${item.name}（在新窗口打开）`}
            >
              <span>{item.name}</span>
              <ArrowUpRight size={16} className="mt-1 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-1 mb-0 text-xs leading-5 text-ink-soft">{item.provider}</p>
          </div>
          <div className="min-w-0">
            <p className="m-0 text-sm leading-6 text-ink-soft">{item.summary}</p>
            {item.tags.length > 0 ? (
              <p className="mt-1 mb-0 text-xs text-ink-soft">{item.tags.join(" · ")}</p>
            ) : null}
          </div>
          <span className={accessBadgeClass(item.access)}>{item.access}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ResourcesPage() {
  return (
    <main id="main-content" className="wrap py-10">
      <p className="kicker">课后延伸 · 家长支持</p>
      <h1 className="mt-0 mb-4 text-3xl font-semibold tracking-tight md:text-4xl">
        资源与开放课程
      </h1>
      <p className="mt-0 mb-0 max-w-3xl text-lg leading-8 text-ink-soft">
        课程用到的软件官方入口、国内外学校的开放课程、按课程主题挑的视频资源，以及家长自己可以先学的课程和书。
        所有外链都指向来源网站；免费政策和课程内容以对方页面为准。
      </p>

      <nav aria-label="资源分类" className="no-print mt-7 flex flex-wrap gap-2">
        {sectionLinks.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm no-underline transition-colors hover:border-accent/40 hover:bg-ground-2"
          >
            {section.label}
            <span className="text-xs text-ink-soft">{section.count}</span>
          </a>
        ))}
      </nav>

      <section className="mt-8 grid gap-4 md:grid-cols-3" aria-label="使用提醒">
        {usageNotes.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="paper p-5">
              <h2 className="mt-0 mb-2 flex items-center gap-2 text-base font-semibold">
                <Icon size={19} className="shrink-0 text-accent" aria-hidden="true" />
                {item.title}
              </h2>
              <p className="m-0 text-sm leading-6 text-ink-soft">{item.body}</p>
            </article>
          );
        })}
      </section>

      <section id="software" className="mt-16 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">01 · 课程软件</p>
            <h2 className="mt-0 mb-2 text-2xl font-semibold tracking-tight">按课程顺序下载</h2>
            <p className="m-0 max-w-2xl text-sm leading-6 text-ink-soft">
              到编程阶段才用到屏幕工具。每张卡片都写了对应课次；先准备当前要上的那节课就够，不需要一次装齐。
            </p>
          </div>
          <Link
            href="/materials"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            对照材料清单
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {softwareTools.map((tool) => {
            const Icon = softwareIcons[tool.id] ?? Code;
            return (
              <article key={tool.id} className="paper flex flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ground-2 text-ink">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="m-0 text-lg font-semibold">{tool.name}</h3>
                  </div>
                  <span className="badge shrink-0">{tool.kind}</span>
                </div>

                <p className="mt-3 mb-4 text-sm leading-7 text-ink-soft">{tool.summary}</p>

                <dl className="mb-4 grid gap-2 rounded-xl bg-ground p-3 text-sm">
                  <div className="flex gap-2">
                    <dt className="w-16 shrink-0 text-ink-soft">对应课程</dt>
                    <dd className="m-0">{tool.courses}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-16 shrink-0 text-ink-soft">适用环境</dt>
                    <dd className="m-0">{tool.environment}</dd>
                  </div>
                </dl>

                <p className="mt-0 mb-4 flex gap-2 rounded-lg bg-accent-fill/5 p-3 text-xs leading-6 text-ink-soft">
                  <Info size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{tool.note}</span>
                </p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {tool.links.map((link, index) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${
                        index === 0 ? "btn btn-primary" : "btn btn-ghost"
                      } min-h-10 px-3.5 text-sm`}
                      aria-label={`${link.label}（在新窗口打开）`}
                    >
                      {link.label}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-4 flex max-w-3xl gap-2 text-xs leading-6 text-ink-soft">
          <ShieldCheck size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
          <span>
            如果官网暂时打不开，不要转而搜索来源不明的安装包或网盘转载。课程只依赖这些工具，不要求购买付费套件。
          </span>
        </p>
      </section>

      <section id="open-courses" className="mt-16 scroll-mt-24">
        <p className="kicker">02 · 开放课程</p>
        <h2 className="mt-0 mb-2 text-2xl font-semibold tracking-tight">国内外学校与公共平台</h2>
        <p className="m-0 max-w-3xl text-sm leading-7 text-ink-soft">
          开放课程不等于完整教材，也不等于全部免费。像 edX、Coursera 这类平台，常常可以免费旁听，
          但证书、学分和部分作业批改收费；选课前先看页面上的学习权限。
        </p>

        <div className="mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="m-0 flex items-center gap-2 text-xl font-semibold">
              <GraduationCap size={21} className="text-accent" aria-hidden="true" />
              国内开放课程
            </h3>
            <span className="text-sm text-ink-soft">
              {domesticCourseGroups.reduce((total, group) => total + group.courses.length, 0)} 个平台
            </span>
          </div>
          <p className="mt-1 mb-0 max-w-3xl text-sm leading-6 text-ink-soft">
            从国家平台、地方课堂到高校公开课，中文为主；注册通常需要手机号，给孩子的账号由家长管理。
          </p>

          <div className="mt-6 grid gap-8">
            {domesticCourseGroups.map((group) => (
              <div key={group.title}>
                <h4 className="m-0 text-base font-semibold">{group.title}</h4>
                <p className="mt-1 mb-0 max-w-2xl text-sm leading-6 text-ink-soft">
                  {group.description}
                </p>
                <CourseList items={group.courses} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="m-0 flex items-center gap-2 text-xl font-semibold">
              <Globe size={21} className="text-accent" aria-hidden="true" />
              国际开放课程
            </h3>
            <span className="text-sm text-ink-soft">
              {internationalCourseGroups.reduce((total, group) => total + group.courses.length, 0)} 个平台
            </span>
          </div>
          <p className="mt-1 mb-0 max-w-3xl text-sm leading-6 text-ink-soft">
            适合补充英语、学科和项目式学习；部分海外网站在国内访问可能不稳定，先试免费资源，不要一开始就买证书包。
          </p>

          <div className="mt-6 grid gap-8">
            {internationalCourseGroups.map((group) => (
              <div key={group.title}>
                <h4 className="m-0 text-base font-semibold">{group.title}</h4>
                <p className="mt-1 mb-0 max-w-2xl text-sm leading-6 text-ink-soft">
                  {group.description}
                </p>
                <CourseList items={group.courses} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="videos" className="mt-16 scroll-mt-24">
        <p className="kicker">03 · 视频资源</p>
        <h2 className="mt-0 mb-2 text-2xl font-semibold tracking-tight">看一段演示，再动手做一次</h2>
        <p className="m-0 max-w-3xl text-sm leading-7 text-ink-soft">
          习惯先看视频再教的家长，可以从这里找演示和讲解。视频只是备课材料：挑一个 5–15 分钟的片段，
          看完马上回到本周课程动手做一步；不要让孩子把播放列表当成课程本身。
        </p>

        <div className="mt-8 grid gap-8">
          {videoGroups.map((group) => (
            <div key={group.title}>
              <h3 className="m-0 flex items-center gap-2 text-xl font-semibold">
                <MonitorPlay size={21} className="text-accent" aria-hidden="true" />
                {group.title}
              </h3>
              <p className="mt-1 mb-0 max-w-3xl text-sm leading-6 text-ink-soft">{group.description}</p>
              <CourseList items={group.courses} />
            </div>
          ))}
        </div>

        <p className="mt-4 flex max-w-3xl gap-2 text-xs leading-6 text-ink-soft">
          <Info size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
          <span>
            带“需自行筛选”的入口是平台搜索结果，不是固定课程；先看标题、时长和发布时间，再决定是否给孩子看。
            YouTube 在国内通常无法直接访问，不看也不影响完成课程。
          </span>
        </p>
      </section>

      <section id="parenting" className="mt-16 scroll-mt-24">
        <p className="kicker">04 · 家长课堂</p>
        <h2 className="mt-0 mb-2 text-2xl font-semibold tracking-tight">先学怎么提问和回应</h2>
        <p className="m-0 max-w-3xl text-sm leading-7 text-ink-soft">
          你不需要先成为家庭教育专家。下面这些课程和公益资源，用来练三件事：先听孩子说完、描述具体行为、
          在冲突时把问题缩回一处。学完一门就够了，不用同时开工。
        </p>

        <div className="mt-8">
          <h3 className="m-0 flex items-center gap-2 text-xl font-semibold">
            <BookOpen size={21} className="text-accent" aria-hidden="true" />
            系统课程
          </h3>
          <p className="mt-1 mb-0 max-w-3xl text-sm leading-6 text-ink-soft">
            Coursera / edX 的课程通常可以免费旁听，证书和评分作业可能收费；报名时认准页面上的旁听选项。
          </p>
          <CourseList items={parentCourses} />

          <div className="paper mt-4 border-l-4 border-l-accent p-5">
            <h4 className="m-0 mb-2 text-base font-semibold">想听中文课</h4>
            <p className="m-0 text-sm leading-7 text-ink-soft">
              去“国内开放课程”里的国家中小学智慧教育平台看“家庭教育”板块，也可以在中国大学MOOC、
              学堂在线里搜索“家庭教育”“儿童发展心理学”。课程是否开放、是否更新，以平台页面为准。
            </p>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="m-0 flex items-center gap-2 text-xl font-semibold">
            <UsersThree size={21} className="text-accent" aria-hidden="true" />
            免费查阅的公益资源
          </h3>
          <p className="mt-1 mb-0 max-w-3xl text-sm leading-6 text-ink-soft">
            这些不是系统课程，而是按年龄和问题整理的文章、短视频与工具；遇到具体难题时查最有用。
          </p>
          <CourseList items={parentSupport} />
        </div>
      </section>

      <section id="books" className="mt-16 scroll-mt-24">
        <p className="kicker">05 · 家长书单</p>
        <h2 className="mt-0 mb-2 text-2xl font-semibold tracking-tight">挑一本，先读一章</h2>
        <p className="m-0 max-w-3xl text-sm leading-7 text-ink-soft">
          按“家长最容易马上用上”的问题来选，不用按顺序读完。下方链接指向豆瓣搜索，方便核对版本、目录和评价；
          本站不提供电子书下载，请购买或借阅。
        </p>

        <ul className="paper mx-0 mt-6 mb-0 list-none divide-y divide-line overflow-hidden p-0">
          {parentingBooks.map((book) => (
            <li
              key={book.title}
              className="grid gap-2 p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] md:items-start md:gap-5"
            >
              <div className="min-w-0">
                <p className="m-0 flex flex-wrap items-center gap-2">
                  <span className="badge">{book.topic}</span>
                  <span className="font-semibold">《{book.title}》</span>
                </p>
                <p className="mt-1 mb-0 text-xs leading-5 text-ink-soft">{book.author}</p>
              </div>
              <p className="m-0 text-sm leading-6 text-ink-soft">{book.note}</p>
              <a
                href={bookSearchUrl(book.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 self-start text-sm font-medium text-accent no-underline hover:underline md:justify-self-end"
                aria-label={`在豆瓣查找《${book.title}》（在新窗口打开）`}
              >
                豆瓣查找
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="paper mt-14 grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 className="m-0 mb-2 text-xl font-semibold">看完别人的课，回到自己的孩子</h2>
          <p className="m-0 max-w-2xl text-sm leading-7 text-ink-soft">
            资源用来补课，不用来堆计划。家庭科创课每周只做一件事：先猜、再试、只改一处；AI 只当备课助手。
            想看课程为什么这样设计，可以去
            <Link href="/references" className="mx-1 text-accent hover:underline">
              课程参考
            </Link>
            查课标和来源。
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/path" className="btn btn-primary">
            回到课程路径
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/customize" className="btn btn-ghost">
            按兴趣定制
          </Link>
        </div>
      </section>

      <p className="mt-6 flex max-w-3xl gap-2 text-xs leading-6 text-ink-soft">
        <Info size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
        <span>
          外链最近核对：2026 年 12 月。第三方网站的课程、价格和访问方式会调整，如遇失效请以来源网站为准。
        </span>
      </p>
    </main>
  );
}
