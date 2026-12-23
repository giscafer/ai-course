export type ResourceLink = {
  label: string;
  href: string;
};

export type SoftwareTool = {
  id: string;
  name: string;
  kind: string;
  summary: string;
  environment: string;
  courses: string;
  links: ResourceLink[];
  note: string;
};

export type AccessType = "免费" | "免费为主" | "部分免费" | "免费旁听";

export type CourseResource = {
  name: string;
  provider: string;
  summary: string;
  href: string;
  access: AccessType;
  tags: string[];
};

export type CourseGroup = {
  title: string;
  description: string;
  courses: CourseResource[];
};

export type BookResource = {
  title: string;
  author: string;
  topic: string;
  note: string;
};

export const softwareTools: SoftwareTool[] = [
  {
    id: "scratch",
    name: "Scratch",
    kind: "在线 + 离线",
    summary:
      "图形化编程主工具：用积木拼出顺序、循环和条件，做角色动画和小游戏。在线版打开就能用；离线版适合想断网练习或网络不稳的家庭。",
    environment: "Windows、macOS、Chromebook；网页版支持常见浏览器",
    courses: "第 12–17 课；第 34–35 课可选",
    links: [
      { label: "打开 Scratch 在线版", href: "https://scratch.mit.edu/" },
      { label: "下载离线编辑器", href: "https://scratch.mit.edu/download" },
    ],
    note: "在线保存作品需要账号，请用家长账号；不要公开真实姓名、学校和住址。安装包只从官网下载。",
  },
  {
    id: "scratchjr",
    name: "ScratchJr",
    kind: "平板 App",
    summary:
      "给 5 岁起孩子的简化版 Scratch，积木更少、目标更小。课程里主要作为一年级第 12 课的替代；孩子熟练后仍建议回到 Scratch。",
    environment: "iPad、Android 平板、Chromebook",
    courses: "第 12 课（一年级替代）",
    links: [{ label: "打开 ScratchJr 官网下载", href: "https://www.scratchjr.org/" }],
    note: "官网按设备跳转到 App Store、Google Play 等商店；不要在第三方下载站找安装包。",
  },
  {
    id: "python",
    name: "Python 3",
    kind: "下载安装",
    summary:
      "真正的文字编程。官方安装包自带 IDLE，第 33–37 课只需要它；不用先装代码编辑器，也不用买课程。",
    environment: "Windows、macOS、Linux",
    courses: "第 33–37 课",
    links: [{ label: "下载 Python 3", href: "https://www.python.org/downloads/" }],
    note: "Windows 安装时勾选「Add python.exe to PATH」；装完由家长在终端确认 python3 --version（Windows 可试 python --version）。",
  },
  {
    id: "teachable",
    name: "Teachable Machine",
    kind: "网页工具",
    summary:
      "在浏览器里采集图像样本、训练二分类模型，再拿实物测试。第 28 课用它看见“例子怎样影响结果”，第 32 课做公平性实验。",
    environment: "电脑或平板浏览器 + 摄像头；无需安装",
    courses: "第 28、32 课",
    links: [{ label: "打开 Teachable Machine", href: "https://teachablemachine.withgoogle.com/" }],
    note: "只拍物品，不拍孩子和家人的脸；摄像头权限由家长开启，用完关闭页面。",
  },
  {
    id: "ai-assistant",
    name: "AI 对话助手",
    kind: "网页 / App",
    summary:
      "课程没有指定品牌。用家长已有账号的合规 AI 助手即可：改提示词、扩写故事、核对答案。下面任选一个，不必都装。",
    environment: "浏览器或手机 App；使用家长账号",
    courses: "第 25、29–31 课；各课 AI 提示词",
    links: [
      { label: "DeepSeek 官网", href: "https://www.deepseek.com/" },
      { label: "豆包官网", href: "https://www.doubao.com/" },
      { label: "ChatGPT 下载", href: "https://openai.com/chatgpt/download/" },
    ],
    note: "不输入真实姓名、学校、住址，不上传孩子正脸照片；先约定家规，AI 只做草稿，最后由孩子核对和决定。",
  },
  {
    id: "browser",
    name: "浏览器",
    kind: "系统工具",
    summary:
      "Scratch 网页版、Teachable Machine 和 AI 网页版都在浏览器里运行。Safari 或 Edge 等系统浏览器保持更新即可；如果摄像头或声音打不开，先检查浏览器权限。",
    environment: "Windows、macOS、Android、iOS",
    courses: "第 12–17、24–32 课",
    links: [
      { label: "下载 Edge", href: "https://www.microsoft.com/edge/download" },
      { label: "下载 Chrome", href: "https://www.google.com/chrome/" },
      { label: "下载 Firefox", href: "https://www.mozilla.org/firefox/new/" },
    ],
    note: "课程不限定浏览器。用系统自带浏览器也可以；不要在网页里输入银行卡、验证码或孩子隐私信息。",
  },
];

export const domesticCourseGroups: CourseGroup[] = [
  {
    title: "中小学与科普",
    description: "中文、按学段组织，适合直接补充校内课程或作为实验课后的延伸。",
    courses: [
      {
        name: "国家中小学智慧教育平台",
        provider: "教育部",
        summary:
          "小学到高中的课程、科普和家庭教育资源；按年级、学科找课，也可以先看“家庭教育”板块。",
        href: "https://basic.smartedu.cn/",
        access: "免费",
        tags: ["小学到高中", "中文"],
      },
      {
        name: "上海微校（上海智慧教育平台）",
        provider: "上海市教委",
        summary: "上海中小学的在线课堂和“空中课堂”资源，适合作为校内课程的补充。",
        href: "https://smile.shec.edu.cn/",
        access: "免费",
        tags: ["上海", "中小学"],
      },
      {
        name: "之江汇互联网学校",
        provider: "浙江省教育技术中心",
        summary: "浙江中小学的课程、微课和专题资源，按学段和学科查找。",
        href: "https://yun.zjer.cn/",
        access: "免费",
        tags: ["浙江", "中小学"],
      },
      {
        name: "中国科普博览",
        provider: "中国科学院",
        summary: "中科院的科普内容，有视频、文章和专题，适合在实验课前后一起看。",
        href: "https://www.kepu.net.cn/",
        access: "免费",
        tags: ["科普", "中文"],
      },
      {
        name: "中国数字科技馆",
        provider: "中国科学技术馆",
        summary: "中国科技馆的线上科普和展品资源，适合作为科学课后的参观延伸。",
        href: "https://www.cdstm.cn/",
        access: "免费",
        tags: ["科技馆", "中文"],
      },
    ],
  },
  {
    title: "高校与公开课",
    description: "想提前接触大学课程，或者家长自己先学，可以从这些学校平台开始。",
    courses: [
      {
        name: "国家高等教育智慧教育平台",
        provider: "教育部",
        summary:
          "高校课程的公共入口，覆盖计算机、数学、通识和工程等；可以先在这里找一门感兴趣的大学课。",
        href: "https://higher.smartedu.cn/",
        access: "免费为主",
        tags: ["大学", "中文"],
      },
      {
        name: "中国大学MOOC",
        provider: "高等教育出版社、网易",
        summary: "大学公开课集中地，很多课可以免费旁听；证书和认证可能收费。",
        href: "https://www.icourse163.org/",
        access: "部分免费",
        tags: ["大学", "中文"],
      },
      {
        name: "学堂在线",
        provider: "清华大学",
        summary: "大学在线课程平台，计算机、人工智能和基础学科较多，部分课可免费旁听。",
        href: "https://www.xuetangx.com/",
        access: "部分免费",
        tags: ["大学", "中文"],
      },
      {
        name: "华文慕课",
        provider: "北京大学",
        summary: "北大等高校的开放课程，以大学基础课和通识课为主。",
        href: "https://www.chinesemooc.org/",
        access: "免费为主",
        tags: ["大学", "中文"],
      },
      {
        name: "优课在线",
        provider: "全国地方高校 UOOC 联盟",
        summary: "地方高校共建的在线课程平台，提供学校课程和学分课程；个人能否免费学以页面为准。",
        href: "https://www.uooc.net.cn/",
        access: "部分免费",
        tags: ["大学", "中文"],
      },
      {
        name: "智慧树",
        provider: "智慧树网",
        summary: "高校学分课和公开课平台，课程是否对公众开放、是否收费以页面为准。",
        href: "https://www.zhihuishu.com/",
        access: "部分免费",
        tags: ["大学", "中文"],
      },
      {
        name: "爱课程（中国大学精品开放课程）",
        provider: "高等教育出版社",
        summary: "教育部精品开放课程和资源共享课，能找到不少完整的高校课程视频。",
        href: "https://www.icourses.cn/",
        access: "免费",
        tags: ["大学", "中文"],
      },
      {
        name: "网易公开课",
        provider: "网易",
        summary: "国内外的公开课、纪录片和演讲，很多带中文字幕；适合家长先看，再挑适合孩子的片段。",
        href: "https://open.163.com/",
        access: "免费",
        tags: ["公开课", "中文"],
      },
    ],
  },
];

export const internationalCourseGroups: CourseGroup[] = [
  {
    title: "中小学与科学",
    description: "适合补充英语、数学、科学和编程；不少课程有中文界面或中文字幕。",
    courses: [
      {
        name: "Khan Academy",
        provider: "可汗学院",
        summary:
          "从幼儿园到高中的数学、科学、计算机等课程，带练习和进度；部分内容有中文，其他为英文。低龄另有 Khan Academy Kids。",
        href: "https://www.khanacademy.org/",
        access: "免费",
        tags: ["K-12", "英文/部分中文"],
      },
      {
        name: "Code.org",
        provider: "Code.org",
        summary:
          "K-12 编程课程，从积木、网页到人工智能，按年龄和课时组织，也有不插电活动。",
        href: "https://code.org/",
        access: "免费",
        tags: ["K-12", "编程"],
      },
      {
        name: "PhET 互动模拟",
        provider: "科罗拉多大学博尔德分校",
        summary:
          "物理、化学、生物、地球科学和数学的互动模拟，可切换中文；适合“先猜再试”的家庭实验。",
        href: "https://phet.colorado.edu/",
        access: "免费",
        tags: ["科学实验", "多语言"],
      },
      {
        name: "Oak National Academy",
        provider: "英国 Oak National Academy",
        summary: "英国中小学的免费课程、视频和练习，按学科和年级组织，英文授课。",
        href: "https://www.thenational.academy/",
        access: "免费",
        tags: ["K-12", "英文"],
      },
    ],
  },
  {
    title: "大学与开放教材",
    description: "给想提前接触大学课程、或自己继续学习的家长；部分平台提供免费旁听。",
    courses: [
      {
        name: "MIT OpenCourseWare",
        provider: "麻省理工学院",
        summary:
          "MIT 课程的公开资料库：教学大纲、讲义、作业、考试和部分视频；不是完整互动课，更适合家长先看课程结构。",
        href: "https://ocw.mit.edu/",
        access: "免费",
        tags: ["大学", "英文"],
      },
      {
        name: "CS50x",
        provider: "哈佛大学",
        summary:
          "哈佛计算机科学导论，从 C 语言到 Python、算法和 Web；有完整视频和作业，可选证书。",
        href: "https://cs50.harvard.edu/x/",
        access: "免费",
        tags: ["高中以上", "英文"],
      },
      {
        name: "edX",
        provider: "edX",
        summary:
          "大学和机构课程聚合，许多课程可免费旁听；证书、学分和部分作业批改收费。",
        href: "https://www.edx.org/",
        access: "部分免费",
        tags: ["大学", "英文"],
      },
      {
        name: "Coursera",
        provider: "Coursera",
        summary: "大学和公司课程聚合，部分课程可免费旁听；证书和专项课程通常收费。",
        href: "https://www.coursera.org/",
        access: "部分免费",
        tags: ["大学", "英文"],
      },
      {
        name: "Stanford Online",
        provider: "斯坦福大学",
        summary: "斯坦福的线上课程，一部分可以免费学习，许多课程和证书需要付费。",
        href: "https://online.stanford.edu/",
        access: "部分免费",
        tags: ["大学", "英文"],
      },
      {
        name: "OpenLearn",
        provider: "英国开放大学",
        summary:
          "免费短课程和文章，覆盖教育、心理、科学和家庭主题；每门课标注预计学习时长。",
        href: "https://www.open.edu/openlearn/",
        access: "免费",
        tags: ["成人", "英文"],
      },
      {
        name: "OpenStax",
        provider: "莱斯大学",
        summary:
          "同行评审的开放教材，覆盖数学、科学、计算机、经济等；可作为高年级或成人自学的配套读物。",
        href: "https://openstax.org/",
        access: "免费",
        tags: ["开放教材", "英文"],
      },
    ],
  },
];

export const videoGroups: CourseGroup[] = [
  {
    title: "配合课程：科学、编程与 AI",
    description:
      "中文视频为主。先想清楚是家长自己学怎么带，还是和孩子一起看一个步骤；一次看 5–15 分钟就够，看完马上动手。",
    courses: [
      {
        name: "国家中小学智慧教育平台 · 课程教学",
        provider: "教育部",
        summary:
          "按年级和学科找科学、信息科技、劳动等课程的微课和课堂实录；找与本课同主题的一节，看老师怎样开场、示范和收尾。",
        href: "https://basic.smartedu.cn/syncClassroom",
        access: "免费",
        tags: ["微课", "小学到高中", "中文"],
      },
      {
        name: "科普中国",
        provider: "中国科协",
        summary:
          "大量 1–5 分钟的科普短视频，适合课前一问或课后延伸；用关键词搜索，不要让孩子一路连播。",
        href: "https://www.kepuchina.cn/",
        access: "免费",
        tags: ["科普短视频", "中文"],
      },
      {
        name: "中国科普博览",
        provider: "中国科学院",
        summary: "中科院的科普视频和专题，实验演示和科学史内容较多；适合先看现象，再回家做一遍。",
        href: "https://www.kepu.net.cn/",
        access: "免费",
        tags: ["实验演示", "中文"],
      },
      {
        name: "《我的牛顿教练》",
        provider: "央视网",
        summary:
          "用体育项目讲力、速度、惯性和重心。做纸桥、橡皮筋小车、杠杆和弹射器（第 6–10 课）时看相关片段，再回到自己的作品。",
        href: "https://search.cctv.com/search.php?qtext=%E6%88%91%E7%9A%84%E7%89%9B%E9%A1%BF%E6%95%99%E7%BB%83",
        access: "免费",
        tags: ["物理", "纪录片", "中文"],
      },
      {
        name: "《门捷列夫很忙》",
        provider: "央视网",
        summary:
          "用生活故事讲元素和材料；孩子对“东西由什么组成”感兴趣时挑相关一集，不必按顺序看。",
        href: "https://search.cctv.com/search.php?qtext=%E9%97%A8%E6%8D%B7%E5%88%97%E5%A4%AB%E5%BE%88%E5%BF%99",
        access: "免费",
        tags: ["化学", "纪录片", "中文"],
      },
      {
        name: "《被数学选中的人》",
        provider: "央视网",
        summary: "讲数学怎样进入测量、计时和工程问题，适合高年级孩子或家长先看。",
        href: "https://search.cctv.com/search.php?qtext=%E8%A2%AB%E6%95%B0%E5%AD%A6%E9%80%89%E4%B8%AD%E7%9A%84%E4%BA%BA",
        access: "免费",
        tags: ["数学", "纪录片", "中文"],
      },
      {
        name: "Bilibili 搜索：Scratch 少儿编程",
        provider: "Bilibili",
        summary:
          "视频教程更新快，先挑 5 分钟以内、只讲一个积木的片段；看完让孩子在 Scratch 里做同一步（第 12–17 课），而不是照着视频抄完整个作品。",
        href: "https://search.bilibili.com/all?keyword=Scratch%E5%B0%91%E5%84%BF%E7%BC%96%E7%A8%8B",
        access: "免费",
        tags: ["编程", "中文", "需自行筛选"],
      },
      {
        name: "Bilibili 搜索：ScratchJr 教程",
        provider: "Bilibili",
        summary: "给一年级或更小的孩子找短教程，家长先看一遍，再决定给孩子看哪一段。",
        href: "https://search.bilibili.com/all?keyword=ScratchJr%20%E6%95%99%E7%A8%8B",
        access: "免费",
        tags: ["低龄", "中文", "需自行筛选"],
      },
      {
        name: "Bilibili 搜索：Teachable Machine 教程",
        provider: "Bilibili",
        summary:
          "第 28、32 课想先看别人怎样采集样本、训练和测试时用；注意区分图像模型和声音模型，别把两者步骤混在一起。",
        href: "https://search.bilibili.com/all?keyword=Teachable%20Machine%20%E6%95%99%E7%A8%8B",
        access: "免费",
        tags: ["AI", "中文", "需自行筛选"],
      },
      {
        name: "Bilibili 搜索：小学科学实验 教学",
        provider: "Bilibili",
        summary:
          "看老师怎样示范“先猜、再做、记录”（第 18–22 课），重点看提问和收尾，不只看实验成功的那一下。",
        href: "https://search.bilibili.com/all?keyword=%E5%B0%8F%E5%AD%A6%E7%A7%91%E5%AD%A6%20%E5%AE%9E%E9%AA%8C%20%E6%95%99%E5%AD%A6",
        access: "免费",
        tags: ["科学实验", "中文", "需自行筛选"],
      },
    ],
  },
  {
    title: "家长先看：怎么陪、怎么问",
    description: "不用看完系列课，挑一个 5–15 分钟的片段，回到本周课程里试着用一次。",
    courses: [
      {
        name: "国家中小学智慧教育平台 · 家庭教育",
        provider: "教育部",
        summary: "家庭教育公开课和微视频，按主题找一个短片，看完只在本周用一个小做法。",
        href: "https://basic.smartedu.cn/family",
        access: "免费",
        tags: ["家庭教育", "中文"],
      },
      {
        name: "Bilibili 搜索：如何陪孩子做科学实验",
        provider: "Bilibili",
        summary: "看别的家长和老师怎样准备材料、提问和收拾；只借一个做法，不照搬整套流程。",
        href: "https://search.bilibili.com/all?keyword=%E5%A6%82%E4%BD%95%E9%99%AA%E5%AD%A9%E5%AD%90%E5%81%9A%E7%A7%91%E5%AD%A6%E5%AE%9E%E9%AA%8C",
        access: "免费",
        tags: ["家庭实验", "中文", "需自行筛选"],
      },
      {
        name: "Bilibili 搜索：亲子沟通 正面管教",
        provider: "Bilibili",
        summary:
          "找 5–15 分钟的家庭教育讲座片段；先看讲者怎么描述具体场景，再判断是否适合自己家，不急着报课买书。",
        href: "https://search.bilibili.com/all?keyword=%E4%BA%B2%E5%AD%90%E6%B2%9F%E9%80%9A%20%E6%AD%A3%E9%9D%A2%E7%AE%A1%E6%95%99",
        access: "免费",
        tags: ["亲子沟通", "中文", "需自行筛选"],
      },
    ],
  },
  {
    title: "英文视频节目（需能访问 YouTube）",
    description:
      "适合想顺便练英语或找更多实验演示的家庭。没有字幕时由家长先看，挑出能讲清楚的一小段。",
    courses: [
      {
        name: "SciShow Kids",
        provider: "SciShow",
        summary: "面向 4–8 岁孩子的短科学视频，每集讲一个小问题，英文发音清楚。",
        href: "https://www.youtube.com/@SciShowKids",
        access: "免费",
        tags: ["英文", "低龄", "需访问 YouTube"],
      },
      {
        name: "Crash Course Kids",
        provider: "Complexly",
        summary: "小学科学系列动画，覆盖地球、生物、力和工程，单集较短。",
        href: "https://www.youtube.com/@crashcoursekids",
        access: "免费",
        tags: ["英文", "小学科学", "需访问 YouTube"],
      },
      {
        name: "TED-Ed",
        provider: "TED",
        summary: "动画讲解科学、数学和思维问题，单集 5 分钟左右；按兴趣挑题，适合高年级或家长先看。",
        href: "https://www.youtube.com/@TEDEd",
        access: "免费",
        tags: ["英文", "动画讲解", "需访问 YouTube"],
      },
      {
        name: "Code.org",
        provider: "Code.org",
        summary: "编程概念和 AI 主题的动画与短片，可配合不插电活动看。",
        href: "https://www.youtube.com/@codeorg",
        access: "免费",
        tags: ["英文", "编程", "需访问 YouTube"],
      },
      {
        name: "Scratch Team",
        provider: "Scratch 基金会",
        summary: "Scratch 官方频道，教程和活动视频；操作步骤以 Scratch 站内编辑器为准。",
        href: "https://www.youtube.com/@ScratchTeam",
        access: "免费",
        tags: ["英文", "Scratch", "需访问 YouTube"],
      },
    ],
  },
];

export const parentCourses: CourseResource[] = [
  {
    name: "Everyday Parenting: The ABCs of Child Rearing",
    provider: "耶鲁大学 · Coursera",
    summary:
      "用行为科学讲夸奖、指令、规则和后果，重点是怎样让好行为更容易再次发生。",
    href: "https://www.coursera.org/learn/everyday-parenting",
    access: "免费旁听",
    tags: ["亲子行为", "英文"],
  },
  {
    name: "The Science of Parenting",
    provider: "加州大学圣地亚哥分校 · edX",
    summary: "用发展心理学和研究证据讨论教养方式、情绪、规则和孩子差异。",
    href: "https://www.edx.org/learn/parenting/the-university-of-california-san-diego-the-science-of-parenting",
    access: "免费旁听",
    tags: ["发展心理", "英文"],
  },
  {
    name: "Introduction to Family Engagement in Education",
    provider: "哈佛大学 · edX",
    summary:
      "讲家庭和学校怎样合作支持学习，适合家长重新想清楚“在家到底能帮什么”。",
    href: "https://www.edx.org/learn/teacher-training/harvard-university-introduction-to-family-engagement-in-education",
    access: "免费旁听",
    tags: ["家校合作", "英文"],
  },
  {
    name: "Injury Prevention for Children & Teens",
    provider: "密歇根大学 · edX",
    summary:
      "儿童和青少年常见伤害的预防，包括家庭、运动和交通场景；和家里的安全约定一起看。",
    href: "https://www.edx.org/learn/child-development/the-university-of-michigan-injury-prevention-for-children-teens",
    access: "免费旁听",
    tags: ["儿童安全", "英文"],
  },
  {
    name: "Autism and Neurodiversity: Building Your Child's Strengths",
    provider: "科廷大学 · edX",
    summary:
      "面向神经多样性孩子的家长，理解自闭症、优势视角与支持方法；按需要选看。",
    href: "https://www.edx.org/learn/child-development/curtin-university-autism-and-neurodiversity-building-your-child-s-strengths",
    access: "免费旁听",
    tags: ["按需", "英文"],
  },
];

export const parentSupport: CourseResource[] = [
  {
    name: "国家中小学智慧教育平台 · 家庭教育",
    provider: "教育部",
    summary:
      "国内免费的家庭教育公开课和育儿资源，中文为主，适合先从“家庭教育”板块看起。",
    href: "https://basic.smartedu.cn/",
    access: "免费",
    tags: ["国内", "中文"],
  },
  {
    name: "UNICEF Parenting",
    provider: "联合国儿童基金会",
    summary: "按年龄和主题整理的育儿建议，覆盖喂养、睡眠、玩耍、安全和情绪。",
    href: "https://www.unicef.org/parenting",
    access: "免费",
    tags: ["按年龄", "英文"],
  },
  {
    name: "Harvard Center on the Developing Child",
    provider: "哈佛大学",
    summary:
      "儿童早期发展、压力与韧性的科普文章和短视频，适合理解“为什么这样回应孩子”。",
    href: "https://developingchild.harvard.edu/",
    access: "免费",
    tags: ["发展科学", "英文"],
  },
  {
    name: "CDC Positive Parenting Tips",
    provider: "美国疾控中心",
    summary: "按年龄段列出儿童发展里程碑、正向教养和安全提醒，适合快速查阅。",
    href: "https://www.cdc.gov/child-development/positive-parenting-tips/index.html",
    access: "免费",
    tags: ["里程碑", "英文"],
  },
  {
    name: "Raising Children Network",
    provider: "澳大利亚政府资助",
    summary: "从怀孕到青春期的循证育儿文章和视频，按年龄和主题组织，内容具体。",
    href: "https://raisingchildren.net.au/",
    access: "免费",
    tags: ["0-18 岁", "英文"],
  },
  {
    name: "Zero to Three",
    provider: "Zero to Three",
    summary: "0–3 岁婴幼儿的睡眠、依恋、语言和情绪发展资源。",
    href: "https://www.zerotothree.org/",
    access: "免费",
    tags: ["0-3 岁", "英文"],
  },
  {
    name: "中国儿童中心",
    provider: "中国儿童中心",
    summary: "儿童发展和家庭教育的公益机构，网站有研究、活动和科普内容。",
    href: "https://www.ccc.org.cn/",
    access: "免费",
    tags: ["国内", "中文"],
  },
];

export const parentingBooks: BookResource[] = [
  {
    title: "如何说孩子才会听，怎么听孩子才肯说",
    author: "阿黛尔·法伯、伊莱恩·玛兹丽施",
    topic: "沟通",
    note: "把命令和说教换成具体对话，适合处理每天的小冲突。",
  },
  {
    title: "P.E.T. 父母效能训练",
    author: "托马斯·戈登",
    topic: "沟通",
    note: "积极倾听、我信息和冲突解决，适合想改善亲子对话的家长。",
  },
  {
    title: "正面管教",
    author: "简·尼尔森",
    topic: "规则",
    note: "和善而坚定地立规则，用家庭会议处理冲突，不靠惩罚和奖励控制。",
  },
  {
    title: "自驱型成长",
    author: "威廉·斯蒂克斯鲁德、奈德·约翰逊",
    topic: "自主",
    note: "如何减少控制、给孩子自主感，同时保持支持和边界。",
  },
  {
    title: "全脑教养法",
    author: "丹尼尔·西格尔、蒂娜·佩恩·布莱森",
    topic: "情绪",
    note: "用脑科学解释情绪爆发，告诉你孩子失控时怎么回应。",
  },
  {
    title: "游戏力",
    author: "劳伦斯·科恩",
    topic: "连接",
    note: "用游戏进入孩子的世界，修复对抗和无力感。",
  },
  {
    title: "园丁与木匠",
    author: "艾莉森·高普尼克",
    topic: "养育观",
    note: "从儿童学习研究出发，解释为什么少“雕刻”、多提供土壤。",
  },
  {
    title: "父母的语言",
    author: "达娜·萨斯金德",
    topic: "语言",
    note: "日常对话的数量和质量如何影响早期语言与学习。",
  },
  {
    title: "终身成长",
    author: "卡罗尔·德韦克",
    topic: "思维",
    note: "理解固定型与成长型思维，多夸过程和策略，少贴标签。",
  },
  {
    title: "认知天性",
    author: "彼得·布朗、亨利·罗迪格、马克·麦克丹尼尔",
    topic: "学习",
    note: "关于学习与记忆的研究，帮助家长少用无效重复。",
  },
  {
    title: "非暴力沟通",
    author: "马歇尔·卢森堡",
    topic: "情绪",
    note: "观察、感受、需要、请求四步，先处理情绪再解决问题。",
  },
  {
    title: "孩子：挑战",
    author: "鲁道夫·德雷克斯、薇姬·索尔兹",
    topic: "规则",
    note: "经典阿德勒派育儿书，讨论规则、鼓励和家庭位置。",
  },
];
