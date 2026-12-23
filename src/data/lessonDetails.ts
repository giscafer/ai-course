import type { LessonDetail } from "./types";

export const lessonDetails: Record<string, LessonDetail> = {
  "home-lab": {
    concepts: ["观察先于拆开", "工作台分区：材料区 / 作品区 / 待修区", "把问题记下来"],
    misconceptions: ["科创就是做出漂亮作品——第一课先建立观察和记录习惯", "孩子的问题必须大人马上回答——先记下来，再一起找办法"],
    questions: [
      "这个物件你第一眼看到什么？",
      "摸起来和看起来一样吗？",
      "你猜它原来是做什么用的？",
      "如果只能留下一个问题，你最想问什么？",
    ],
    differentiation: {
      younger: "孩子口述，家长代笔；不会写的词用画代替。",
      older: "让孩子给 8 件物品分类，并给每一类写一句理由。",
    },
    realWorld: "工程师和科学家都会先观察、记录，再决定怎么动手。",
    references: [
      { sourceId: "science-buddies", note: "观察和提问是科学探究的起点" },
      { sourceId: "design-squad", note: "工程设计从了解问题和用户开始" },
      { sourceId: "moe-2022", note: "科学探究与信息意识的基础要求" },
    ],
  },
  "try-again": {
    concepts: ["猜—试—改的迭代", "一次只改一个条件", "把失败变成信息"],
    misconceptions: ["失败代表不行——失败能告诉我们下一次改哪里", "改得越多越好——一次只改一处才看得出原因"],
    questions: [
      "你原来猜会发生什么？",
      "这次和上次哪里不一样？",
      "如果只能再改一处，你改哪里？",
      "倒了这件事说明了什么？",
    ],
    differentiation: {
      younger: "家长帮孩子复述和画图，只要求改一处再试。",
      older: "让孩子记录两次尝试，并写一句「我改了什么、结果怎样」。",
    },
    realWorld: "软件修 bug、飞机和桥梁设计，都要经历反复测试和改进。",
    references: [
      { sourceId: "design-squad", note: "设计流程中的测试与改进" },
      { sourceId: "science-buddies", note: "实验记录和公平比较" },
      { sourceId: "moe-2022", note: "科学思维与态度责任" },
    ],
  },
  "safety-first": {
    concepts: ["工具三色分级", "用电、用水、用 AI 的底线", "遇到危险的停—退—叫大人"],
    misconceptions: ["安全就是什么都不碰——规则是为了能安全地动手", "孩子记住了就永远不会忘——每次开工前口头复核一遍"],
    questions: [
      "这件东西应该放进哪一色？为什么？",
      "如果插座冒烟或电线发热，第一步做什么？",
      "哪些信息不能告诉 AI？",
      "你发现家人哪里可能做得不安全？",
    ],
    differentiation: {
      younger: "用实物和图片做三色分类，只要求跟读三条底线。",
      older: "让孩子当安全员，检查工作台并写下家里的三条补充规则。",
    },
    realWorld: "实验室、工地和软件公司都先做风险评估，再开始工作。",
    references: [
      { sourceId: "commonsense-ai", note: "数字安全与隐私的基本规则" },
      { sourceId: "moe-2022", note: "科学实验安全与信息社会责任" },
      { sourceId: "moe-ai-2025", note: "生成式 AI 的隐私保护要求" },
    ],
  },
  "science-notebook": {
    concepts: ["事实与猜测要分开", "记录要有日期、图和数据", "证据来自你实际看到的"],
    misconceptions: ["写得越长越好——一页里能分开事实和猜测就有价值", "猜测错了就没有意义——猜测能帮我们决定下一步观察什么"],
    questions: [
      "这句话是你看到的，还是你想到的？",
      "你怎么知道是这个颜色、这个大小？",
      "你的猜测可以用什么办法验证？",
      "明天再来看，你希望记录什么？",
    ],
    differentiation: {
      younger: "用画图和贴纸记录，家长只代写日期和一句猜测。",
      older: "自己设计记录表头，连续几天的记录保持同一格式。",
    },
    realWorld: "实验日志、工程笔记和事故调查都要求把事实和推断分开记。",
    references: [
      { sourceId: "science-buddies-notebook", note: "实验记录本的标准结构" },
      { sourceId: "ngss", note: "获取、评价和交流信息的科学实践" },
      { sourceId: "moe-2022", note: "科学探究与实践要求" },
    ],
  },
  "input-output": {
    concepts: ["输入—处理—输出", "开关是一个输入", "看不见的处理也可以描述"],
    misconceptions: ["只有机器人算机器——许多家电也有输入和处理", "机器像人一样懂意思——它按规则把输入变成输出"],
    questions: [
      "你按了什么？它做了什么？",
      "如果不按，它还会动吗？",
      "中间看不见的地方可能在做什么？",
      "家里还有什么东西也有输入和输出？",
    ],
    differentiation: {
      younger: "只填手电筒和遥控器两个例子，处理一格可以用画画代替。",
      older: "再找三个家电例子，画成三格并比较它们的输入有什么不同。",
    },
    realWorld: "洗衣机、红绿灯、自动门和游戏手柄都在接收输入并产生输出。",
    references: [
      { sourceId: "microbit", note: "输入设备、处理与输出设备的实体项目" },
      { sourceId: "moe-2022", note: "信息科技课程中的过程与控制" },
      { sourceId: "code-org-csf", note: "用指令让角色响应输入" },
      { sourceId: "smart-edu", note: "国内信息科技过程与控制单元的课程资源" },
    ],
  },
  "paper-bridge": {
    concepts: ["形状影响承重", "折痕让纸更硬", "用数字比较结构"],
    misconceptions: ["纸越厚越强——同样材料换形状也能改变承重", "实验是比谁放得多——规则变了结果就不可比"],
    questions: [
      "你猜哪种折法更强？",
      "同样的纸，为什么结果不同？",
      "桥最先塌的是哪个位置？",
      "下次只改哪里？",
    ],
    differentiation: {
      younger: "只比较平放和对折两种，记录硬币数字。",
      older: "自己设计第四种折法，先预测再测，并画出受力位置。",
    },
    realWorld: "瓦楞纸箱、桥梁和屋顶用波浪或三角形结构增加强度。",
    references: [
      { sourceId: "design-squad", note: "用原型测试验证设计" },
      { sourceId: "ngss", note: "分析测试数据并改进模型" },
      { sourceId: "moe-2022", note: "物质科学中的结构与稳定性" },
    ],
  },
  "rubber-car": {
    concepts: ["橡皮筋储存和释放能量", "轮子把转动变成前进", "控制变量比较距离"],
    misconceptions: ["橡皮筋越多一定越好——轮子打滑或车身歪斜也会影响", "车走直是运气——轮距、轴和松紧要尽量一致"],
    questions: [
      "你拧了几圈？车走了多远？",
      "圈数变了，什么也跟着变了？",
      "车打转时，哪一边更紧？",
      "怎样让它走得更直？",
    ],
    differentiation: {
      younger: "家长打孔，孩子负责套装、拧圈和测量。",
      older: "自己设计记录表，比较橡皮筋圈数或轮子大小两种变量。",
    },
    realWorld: "发条玩具、自行车和电动汽车都在把一种能量变成运动。",
    references: [
      { sourceId: "design-squad", note: "轮子与动力的小车挑战" },
      { sourceId: "science-buddies", note: "用控制变量做公平测试" },
      { sourceId: "moe-2022", note: "能量与运动的基础经验" },
    ],
  },
  "cardboard-arm": {
    concepts: ["关节让结构转弯", "拉线与橡皮筋传力", "夹取需要对齐和合适的力度"],
    misconceptions: ["机械臂越复杂越好——先把一个关节做稳", "夹不起来是力气小——角度、摩擦和松开机构都可能导致失败"],
    questions: [
      "哪一块纸板像手指？",
      "拉线时哪里在动？",
      "夹不起来时，是太松还是抬得太快？",
      "只改一处，你改什么？",
    ],
    differentiation: {
      younger: "用现成夹子做夹爪，孩子只负责固定和拉线。",
      older: "加一根拉杆或第二个关节，观察动作范围怎么变化。",
    },
    realWorld: "工厂机械臂、挖掘机和夹娃娃机都用关节和连杆传力。",
    references: [
      { sourceId: "design-squad", note: "用常见材料做可动模型" },
      { sourceId: "microbit", note: "机械结构与程序控制的结合" },
      { sourceId: "moe-2022", note: "技术设计与制作" },
    ],
  },
  "pulley-lever": {
    concepts: ["杠杆有支点", "移动支点会改变用力大小和距离", "定滑轮可以改变用力方向"],
    misconceptions: ["所有滑轮都省力——一个定滑轮只改变方向，不减小力", "省力就是白白得到力——手往往要走更长的距离"],
    questions: [
      "支点在哪里？",
      "手按的位置离支点远近不同，感觉有什么变化？",
      "定滑轮让手往哪个方向拉？",
      "哪边更轻？你能少用力还是多走路？",
    ],
    differentiation: {
      younger: "只做支点在中间的杠杆和定滑轮，记住「支点」这个词。",
      older: "改变支点位置，记录手压的距离和感觉，画出示意图。",
    },
    realWorld: "扳手、跷跷板、旗杆顶上的滑轮和起重机都在利用杠杆或滑轮。",
    references: [
      { sourceId: "design-squad", note: "简单机械挑战的设计过程" },
      { sourceId: "phet", note: "用模拟观察杠杆平衡" },
      { sourceId: "moe-2022", note: "物质科学中的简单机械" },
    ],
  },
  "catapult": {
    concepts: ["弹性势能可以变成运动", "公平比较只改一个条件", "多次测量减少偶然"],
    misconceptions: ["扔得最远的一次就代表结果——需要多测几次看稳定性", "改变高度和橡皮筋一起改——那样不知道是谁起的作用"],
    questions: [
      "你改的是哪一个条件？",
      "另外哪些条件要保持一样？",
      "三次落点一样吗？为什么不一样？",
      "这个装置怎样能更稳定？",
    ],
    differentiation: {
      younger: "固定发射角度和纸团，只比较橡皮筋圈数，测三次。",
      older: "自己选一个变量（圈数、勺柄长度或角度），控制其他条件并画数据表。",
    },
    realWorld: "投石机、弓箭和发射架都把储存的能量转化成物体的运动。",
    references: [
      { sourceId: "design-squad", note: "投掷器和弹射类工程设计挑战" },
      { sourceId: "science-buddies", note: "公平测试与变量控制" },
      { sourceId: "ngss", note: "观察运动、设计并测试装置" },
    ],
  },
  "body-code": {
    concepts: ["程序是指令的顺序", "机器人只执行说清楚的指令", "用更少指令到达目标"],
    misconceptions: ["机器人会猜人的意思——它只执行写下来的指令", "左右不分是笨——用标记可以帮助自己"],
    questions: [
      "这一步是谁指挥的？",
      "机器人走错了，是哪张卡的问题？",
      "能不能用更少的卡片？",
      "哪里在重复？",
    ],
    differentiation: {
      younger: "只用前进和左右转箭头卡，目标不超过 3 步。",
      older: "加入「重复两次」卡，并设计一条 6 步以上的路线让家人执行。",
    },
    realWorld: "电梯、扫地机器人和导航软件都按指令和规则行动。",
    references: [
      { sourceId: "cs-unplugged", note: "用身体和卡片理解算法" },
      { sourceId: "code-org-csf", note: "顺序、循环和事件的基础活动" },
      { sourceId: "moe-2022", note: "信息科技课程中的算法意识" },
    ],
  },
  "scratch-square": {
    concepts: ["事件启动程序", "顺序执行", "转角和图形的关系"],
    misconceptions: ["正方形是画出来的——它由前进和转角按顺序生成", "转角随便写也行——角度不对就走不回来"],
    questions: [
      "先做什么，后做什么？",
      "右转多少度才能拐直角？",
      "如果重复四次会怎样？",
      "身体走正方形时也是这样吗？",
    ],
    differentiation: {
      younger: "用 ScratchJr，只操作前进和右转两个积木。",
      older: "改边长、换角色或加画笔，画出不同大小的正方形。",
    },
    realWorld: "绘图软件、机器人和游戏角色都用坐标与角度移动。",
    references: [
      { sourceId: "scratch-curriculum", note: "顺序与图形项目活动" },
      { sourceId: "scratchjr", note: "低龄图形化编程的起始项目" },
      { sourceId: "code-org-csf", note: "用方块指令控制角色" },
    ],
  },
  "loops": {
    concepts: ["识别重复模式", "循环次数控制重复次数", "循环让代码更短更清楚"],
    misconceptions: ["循环让电脑跑得更快——它首先让代码更简洁", "次数写多少都一样——次数决定图形或动作重复几次"],
    questions: [
      "哪几块积木在重复？",
      "循环了几次？",
      "改成 5 次会发生什么？",
      "生活里还有哪里在重复？",
    ],
    differentiation: {
      younger: "只用「重复 4 次」积木，不解释变量。",
      older: "用变量控制循环次数，先预测图形再运行。",
    },
    realWorld: "做操、流水线和程序里的批量处理都会用到重复。",
    references: [
      { sourceId: "code-org-csf", note: "循环概念的基础活动" },
      { sourceId: "scratch-curriculum", note: "发现重复并用循环改写" },
      { sourceId: "moe-2022", note: "算法中的重复结构" },
    ],
  },
  "conditions": {
    concepts: ["如果……那么……", "条件检查的是什么", "条件改变会改变行为"],
    misconceptions: ["条件会自己一直检查——通常要放进重复执行里才会不断检查", "条件和循环是一回事——条件决定做不做，循环决定做几次"],
    questions: [
      "程序在检查什么？",
      "如果没碰到边缘，它会转弯吗？",
      "把条件换掉会怎样？",
      "生活里你还会怎么用「如果」？",
    ],
    differentiation: {
      younger: "只做「碰到边缘就反弹」，口述如果那么。",
      older: "增加颜色或分数条件，做成两个条件的程序。",
    },
    realWorld: "电梯到楼层才开门、手机电量低才提醒，都是条件判断。",
    references: [
      { sourceId: "code-org-csf", note: "条件判断活动" },
      { sourceId: "scratch-curriculum", note: "用条件让角色响应情境" },
      { sourceId: "moe-2022", note: "算法中的分支结构" },
    ],
  },
  "events": {
    concepts: ["事件是程序的触发开关", "按键、点击和广播都能触发动作", "广播让多个角色配合"],
    misconceptions: ["按下按键只是改变一个变量——在 Scratch 里它是一个事件", "广播只是换角色——它传递的是消息，接收角色决定做什么"],
    questions: [
      "什么情况会让这段程序开始？",
      "没按空格时，它会动吗？",
      "收到消息后，哪个角色会反应？",
      "生活里的门铃、红绿灯和闹钟分别是什么事件？",
    ],
    differentiation: {
      younger: "只用一个角色：当按下空格时说一句话或换造型。",
      older: "用两个角色做红绿灯或接力场景，至少用一个广播消息。",
    },
    realWorld: "手机通知、门铃和网页按钮都在等待事件发生后再执行动作。",
    references: [
      { sourceId: "code-org-csf", note: "事件模块的基础活动" },
      { sourceId: "scratch-curriculum", note: "用事件和广播组织多角色项目" },
      { sourceId: "microbit", note: "按钮事件与输入触发" },
    ],
  },
  "debug-detective": {
    concepts: ["bug 是程序里可定位的问题", "先观察现象，再猜原因", "一次只改一处并重新运行"],
    misconceptions: ["调试就是重写——先定位再修改，更能知道原因", "程序出错说明我不行——调试是编程的正常部分"],
    questions: [
      "你看到的错误结果是什么？",
      "你猜是哪一行让它这样的？",
      "只改这一处，结果变了吗？",
      "如果你是小猫，你会怎么执行这段程序？",
    ],
    differentiation: {
      younger: "只处理顺序错和次数错两类 bug，家长帮忙运行。",
      older: "自己制作一份带 bug 的作品给家人修改，并写出正确版本。",
    },
    realWorld: "程序员用测试和调试让系统可靠；航天和医疗软件更是离不开反复核对。",
    references: [
      { sourceId: "code-org-csf", note: "调试活动：找错、修正、再测试" },
      { sourceId: "scratch-curriculum", note: "测试与调试是项目的一部分" },
      { sourceId: "moe-2022", note: "算法与程序的验证意识" },
      { sourceId: "csta", note: "计算思维实践中的测试与调试" },
    ],
  },
  "catch-game": {
    concepts: ["把游戏规则拆成变量和事件", "重复生成掉落物", "先做最小可玩版本"],
    misconceptions: ["功能越多越好玩——先保证规则成立，再加装饰", "加东西就会变好——每次只加一个规则并试玩"],
    questions: [
      "游戏的三条规则是什么？",
      "谁负责移动？谁负责得分？",
      "家人哪里玩不懂？",
      "还缺什么才能更公平？",
    ],
    differentiation: {
      younger: "只做碗左右移动、一颗星星掉落和得分显示。",
      older: "加时间限制、速度变化、第二关或简单的音效。",
    },
    realWorld: "游戏设计师常先做最小可玩版本，再通过试玩反复修改。",
    references: [
      { sourceId: "scratch-curriculum", note: "以项目为中心的游戏创作" },
      { sourceId: "code-org-csf", note: "把循环、条件、事件合成作品" },
      { sourceId: "moe-2022", note: "用程序解决简单问题" },
    ],
  },
  "sink-float": {
    concepts: ["沉浮不只由轻重决定", "形状改变排开的水", "先预测再实验"],
    misconceptions: ["重的都沉、轻的都浮——同样重量的橡皮泥形状不同结果可能不同", "浮起来的东西没有重量——浮力与重力达到平衡"],
    questions: [
      "你猜它会沉还是浮？",
      "捏成碗以后哪里变了？",
      "为什么瓶盖能装硬币？",
      "结果和你的猜测一样吗？",
    ],
    differentiation: {
      younger: "只比较三样物品和泥球、泥碗两种形状。",
      older: "记录不同形状和载重，做一张沉浮表并解释原因。",
    },
    realWorld: "轮船、救生衣和潜水艇都利用浮力和排水来设计。",
    references: [
      { sourceId: "science-buddies", note: "浮力与沉浮的家庭实验" },
      { sourceId: "phet", note: "浮力模拟帮助验证观察" },
      { sourceId: "ngss", note: "观察物体在水中的行为" },
    ],
  },
  "safe-circuit": {
    concepts: ["闭合电路", "开关控制接通与断开", "只用低压电池做实验"],
    misconceptions: ["灯亮是电被用完了——电要走完一圈形成回路", "家里插座和电池一样——电压不同，插座不能拿来做实验"],
    questions: [
      "灯亮的路经过哪里？",
      "为什么拿掉一根线灯就灭？",
      "开关在电路里起什么作用？",
      "哪些电源可以碰，哪些不能碰？",
    ],
    differentiation: {
      younger: "用带开关的电池盒，只点亮一个灯泡。",
      older: "画电路图，尝试用两个小灯做串联或并联（仍只用低压）。",
    },
    realWorld: "手电筒、台灯和门铃都靠闭合电路工作；家里插座电压高，不能自己碰。",
    references: [
      { sourceId: "phet", note: "电路模拟帮助理解通路与断路" },
      { sourceId: "microbit", note: "低压电子与实体计算" },
      { sourceId: "moe-2022", note: "电与安全用电的课程要求" },
    ],
  },
  "plant-log": {
    concepts: ["对照实验", "持续观察和记录", "从证据得到结论"],
    misconceptions: ["植物没有感觉——它会因缺水出现可观察的变化", "实验一天就结束——持续记录才能看出趋势", "不浇水是不爱植物——这是有意的对照，结束后要恢复照顾"],
    questions: [
      "两株哪里一样，哪里不一样？",
      "今天和昨天相比有什么变化？",
      "你猜一周后会怎样？",
      "怎样才算公平比较？",
    ],
    differentiation: {
      younger: "每天只画叶子或量高度，家长代写日期。",
      older: "记录浇水、光照等信息，尝试画简单的折线图。",
    },
    realWorld: "农民、园艺师和科学家用对照与记录判断植物需要什么。",
    references: [
      { sourceId: "science-buddies", note: "植物生长实验和记录表" },
      { sourceId: "ngss", note: "观察植物生长所需的条件" },
      { sourceId: "bbc-bitesize", note: "植物需要水和光的儿童科普" },
      { sourceId: "moe-2022", note: "生命科学的观察与记录" },
      { sourceId: "kepu", note: "植物生长与观察的中文科普资料" },
    ],
  },
  "sound-travel": {
    concepts: ["声音来自振动", "声音需要传播的物体", "用对比条件测试"],
    misconceptions: ["声音是空气自己跑过来的——是振动在空气或物体中传播", "线越松传声越好——绷直的线才能有效传振动"],
    questions: [
      "你摸到杯子动了吗？",
      "绷直和放松时听到的声音有什么不同？",
      "手捏住线以后为什么听不清？",
      "声音还能通过什么传到耳朵？",
    ],
    differentiation: {
      younger: "只比较绷直和放松两种情况，用“清楚/不清楚”记录。",
      older: "比较不同线材或桌面传声，自己设计记录表。",
    },
    realWorld: "听诊器、拉线和隔音材料的设计都跟声音传播有关。",
    references: [
      { sourceId: "ngss", note: "声音来自振动、传播需要介质的科学实践" },
      { sourceId: "science-buddies", note: "土电话实验的步骤与变量" },
      { sourceId: "bbc-bitesize", note: "儿童版的声现象解释" },
      { sourceId: "moe-2022", note: "物质科学中的声音" },
    ],
  },
  "shadow-sundial": {
    concepts: ["影子和光源的位置相反", "太阳位置随时间变化", "用连续观察找规律"],
    misconceptions: ["影子是物体自己发出的——它是光被挡住后形成的", "太阳和影子一起移动——是太阳位置变了，影子跟着变"],
    questions: [
      "你猜影子现在朝哪边？",
      "隔一段时间影子哪里变了？",
      "太阳在你的哪一边？",
      "用手电筒从不同方向照，影子会怎样？",
    ],
    differentiation: {
      younger: "只做晴天版，画两次影子并说出方向变化。",
      older: "连续一上午记录三次，试着标出对应的钟点。",
    },
    realWorld: "古人用日晷计时，现代建筑也会考虑一天中阴影的变化。",
    references: [
      { sourceId: "ngss", note: "观察太阳、影子与日照规律" },
      { sourceId: "nasa-sun", note: "太阳与日照的权威科普" },
      { sourceId: "moe-2022", note: "地球与宇宙科学的观察" },
    ],
  },
  "home-invent": {
    concepts: ["从真实问题出发", "用原型快速验证想法", "用户反馈推动改进"],
    misconceptions: ["发明要像商店里的产品——先做满足一个需求的原型", "好看就行——先看能不能用", "一次就要成功——先定标准，试用后再改"],
    questions: [
      "谁在什么时候遇到这个麻烦？",
      "现在他是怎么解决的？",
      "你的办法和原来的办法比，哪里更好？",
      "试用的人卡在哪里？",
    ],
    differentiation: {
      younger: "把问题缩小到找东西、收纳或提醒三类，家长代写方案。",
      older: "采访一位家人，记录用户反馈，并说明第二版要改什么。",
    },
    realWorld: "设计思维和产品开发都从真实用户的问题开始。",
    references: [
      { sourceId: "design-squad", note: "以用户问题为起点的工程设计" },
      { sourceId: "pblworks", note: "真实问题和持续改进的项目式学习" },
      { sourceId: "moe-2022", note: "技术与工程实践" },
    ],
  },
  "ai-what": {
    concepts: ["AI 是人工智能的简称", "AI 从例子里找规律，普通机器按固定规则做事", "AI 根据线索做判断或生成，结果可能出错"],
    misconceptions: ["带屏幕或会动的东西就是 AI——还要看它能不能根据新线索做判断", "AI 像人一样理解世界——它更多是在找规律和猜答案", "AI 永远正确——例子、光线和提问方式都会影响结果"],
    questions: [
      "它拿到了什么线索？",
      "它是按固定按钮，还是从例子里学的？",
      "这个答案它是怎么猜出来的？",
      "它有没有可能猜错？",
    ],
    differentiation: {
      younger: "只看四个例子，用「照做 / 会判断」两堆分类，口述自己的定义。",
      older: "自己找三个家里或路上的 AI 例子，画出输入到输出，并找出一个可能的错误。",
    },
    realWorld: "人脸解锁、相册搜索、推荐视频、导航和扫地机器人都在使用模式识别和预测。",
    references: [
      { sourceId: "code-org-ai", note: "面向儿童的 AI 原理入门" },
      { sourceId: "ai4k12", note: "感知、推理与学习的大概念" },
      { sourceId: "cs-unplugged", note: "不插电的规则与分类活动" },
    ],
  },
  "ai-apps": {
    concepts: ["AI 聊天应用是访问大模型的工具", "回答由文字规律生成，不是真人", "要核对事实、保护隐私、由人做决定"],
    misconceptions: ["豆包、DeepSeek 是真人客服——它们是程序在生成回答", "AI 说得很顺就是对的——流畅不等于正确", "把问题交给 AI 就完成了作业——它只能帮忙起草和找思路，最后要自己理解和核对"],
    questions: [
      "它是从哪里知道这些的？",
      "它知道我家里的事吗？",
      "哪一句可能是编的？我们怎么查？",
      "哪些话不能告诉它？",
    ],
    differentiation: {
      younger: "只完成一次提问和一次核对，用图卡区分「能帮 / 不能替」。",
      older: "同一个问题问两个助手，记录相同和不同，标出需要来源的地方。",
    },
    realWorld: "豆包、DeepSeek、Kimi、文心一言、通义等都属于 AI 对话应用；写邮件、查资料、做计划、改作文草稿都会用到，但重要事实仍要查证。",
    references: [
      { sourceId: "moe-ai-2025", note: "中小学阶段生成式 AI 的使用边界" },
      { sourceId: "commonsense-ai", note: "生成式 AI 的负责任使用" },
      { sourceId: "ai4k12", note: "自然交互与人的责任" },
    ],
  },
  "ai-voice": {
    concepts: ["语音助手把一句话拆成唤醒、识别、理解、执行、回答", "它依赖麦克风、网络和提前绑定的设备", "听错、理解错、查错都会导致答非所问"],
    misconceptions: ["音箱里住着一个人——它是麦克风、喇叭和联网程序", "音箱能直接控制所有家电——设备要联网并提前配对", "说一声就一定能做成——噪音、含糊说法和网络都会让某一步失败"],
    questions: [
      "它先听到了哪几个字？",
      "它把这句话变成了什么文字？",
      "它猜你想做什么？",
      "这次失败发生在哪一步？",
    ],
    differentiation: {
      younger: "只记「听—懂—做—说」四步，用角色扮演完成一句指令。",
      older: "画出五步流程图，设计一个故意失败的实验并记录失败环节。",
    },
    realWorld: "小度、小爱同学、Siri 这类语音助手都走类似流程；手机语音输入、客服电话、车载导航和智能家居也用到语音识别与语音合成，同时带来录音隐私和人工复核问题。",
    references: [
      { sourceId: "ai4k12", note: "自然交互的大概念" },
      { sourceId: "moe-ai-2025", note: "人工智能通识教育与使用规范" },
      { sourceId: "commonsense-ai", note: "数字设备与隐私保护" },
    ],
  },
  "ai-guess": {
    concepts: ["分类就是根据线索做判断", "AI 从例子里找模式", "AI 不一定真正理解"],
    misconceptions: ["AI 什么都懂——它根据所见例子做预测", "AI 认错是因为笨——角度、光线和数据都会影响它"],
    questions: [
      "它看了什么线索？",
      "换一个角度还会对吗？",
      "它知道“猫”是什么吗？",
      "人会不会也认错？",
    ],
    differentiation: {
      younger: "只看两三个例子，说出一句“它在猜”，不要求写定义。",
      older: "设计一张容易混淆的测试图，记录 AI 错在哪里。",
    },
    realWorld: "语音助手、推荐系统和垃圾邮件过滤都在做模式识别。",
    references: [
      { sourceId: "code-org-ai", note: "适合儿童理解的机器学习入门" },
      { sourceId: "ai4k12", note: "感知与推理、学习的大概念" },
      { sourceId: "cs-unplugged", note: "不插电的分类与数据活动" },
    ],
  },
  "teachable": {
    concepts: ["训练数据决定分类器表现", "例子要有多样性", "用新例子测试"],
    misconceptions: ["多拍几张就一定准——角度、光线和背景都要有变化", "模型学到了物品的本质——它也可能学到背景和位置", "训练完就结束了——还要用没见过的例子测试"],
    questions: [
      "你给了它多少种角度？",
      "它把什么当成了线索？",
      "测试时错在什么地方？",
      "如果背景换了会怎样？",
    ],
    differentiation: {
      younger: "只分两类、每类 10 张，家长负责训练和运行。",
      older: "自己设计平衡与不平衡的数据，做完再比较准确率。",
    },
    realWorld: "医疗影像、语音识别和内容审核都需要高质量、多样的数据。",
    references: [
      { sourceId: "teachable-machine", note: "浏览器里训练分类器的工具" },
      { sourceId: "machine-learning-kids", note: "面向孩子的机器学习项目" },
      { sourceId: "ai4k12", note: "学习与训练数据的大概念" },
    ],
  },
  "ai-story": {
    concepts: ["人做作者，AI 当助手", "扩写与改写", "保留自己的表达"],
    misconceptions: ["AI 写的就是我的作品——主角和最终决定在孩子", "AI 写得更流畅就不用改——故事的想法要来自孩子", "AI 写的都对——情节和事实也需要核对"],
    questions: [
      "这三句话里主角是谁？",
      "AI 哪一句不像你会说的话？",
      "你想怎么改？",
      "哪一句必须保留？",
    ],
    differentiation: {
      younger: "家长输入，孩子口述并挑一句修改。",
      older: "孩子自己写三句话，标出想保留的句子，再和 AI 版本比较。",
    },
    realWorld: "编剧和作家会用 AI 找灵感、改草稿，但最终判断和署名属于人。",
    references: [
      { sourceId: "commonsense-ai", note: "生成式 AI 的负责任使用" },
      { sourceId: "unesco-ai", note: "以人为本、人机协作的能力框架" },
      { sourceId: "moe-ai-2025", note: "中小学生成式 AI 的使用边界" },
    ],
  },
  "ai-mistakes": {
    concepts: ["流畅不等于正确", "核对答案和信息来源", "人做最终决定"],
    misconceptions: ["AI 说得流畅就可信——流畅和正确是两回事", "AI 会错就不用它——可以把它当草稿和思路工具，关键事实要核对"],
    questions: [
      "AI 这样说的依据是什么？",
      "我们能从哪里查证？",
      "它错在哪里？",
      "下次用 AI 时，我们的规则是什么？",
    ],
    differentiation: {
      younger: "只核对一道算术题和一个家里能验证的事实。",
      older: "再加一条查找来源的规则，学会用书本、搜索或询问核实。",
    },
    realWorld: "新闻、作业、医疗建议和代码都需要核对，AI 不能代替人的判断。",
    references: [
      { sourceId: "commonsense-ai", note: "识别 AI 错误与负责任使用" },
      { sourceId: "moe-ai-2025", note: "生成式 AI 使用中的核查要求" },
      { sourceId: "ai4k12", note: "AI 的社会影响与人的责任" },
    ],
  },
  "ai-prompt": {
    concepts: ["提示词是给 AI 的任务说明", "把目标、对象、长度、限制说清楚", "输出仍需要人核对"],
    misconceptions: ["提示词越长越好——关键是要求清楚、彼此不矛盾", "AI 没做到就是笨——先检查自己的要求是否说清楚了", "提示词能保证结果一定正确——它只能增加符合要求的可能"],
    questions: [
      "这条提示词有没有说清做什么？",
      "要给谁看、写多长？",
      "有什么是不希望出现的？",
      "AI 的回答哪一点没做到？",
    ],
    differentiation: {
      younger: "只练“做什么 + 多长”两个要素，口述改写。",
      older: "自己写含四个要素的提示词，并做 A/B 对比记录。",
    },
    realWorld: "写需求文档、给同事布置任务和向 AI 提问，都需要把话说明白。",
    references: [
      { sourceId: "moe-ai-2025", note: "中小学阶段生成式 AI 的使用方式" },
      { sourceId: "openai-prompt", note: "提示词写清目标、约束与格式的思路" },
      { sourceId: "ai4k12", note: "自然交互的大概念" },
    ],
  },
  "ai-bias": {
    concepts: ["AI 学到的是数据里的规律", "例子不均衡会造成表现不均衡", "补足数据并检查结果是人的责任"],
    misconceptions: ["AI 偏心是它性格不好——它只是学到了训练数据的不平衡", "只要模型更聪明就公平了——数据和测试也要一起检查", "结果不一样就说明某类东西更难认——还要排除角度和背景的影响"],
    questions: [
      "哪一类例子给得少？",
      "测试时少的那类错得多吗？",
      "补了例子以后结果变了吗？",
      "我们怎样检查它有没有忽略某些人？",
    ],
    differentiation: {
      younger: "只做 20 张对 4 张的两类实验，用“多见/少见”解释。",
      older: "设计更均衡的训练集，记录两次准确率，并考虑测试图片的背景差异。",
    },
    realWorld: "内容审核、语音识别和招聘筛选都可能因为数据偏斜而漏掉某些群体，需要人工监督和审计。",
    references: [
      { sourceId: "ai4k12", note: "社会影响与数据偏见" },
      { sourceId: "unesco-ai", note: "公平、包容和负责任使用 AI" },
      { sourceId: "moe-ai-2025", note: "人工智能通识教育中的价值判断" },
    ],
  },
  "turtle": {
    concepts: ["海龟按指令移动和转向", "循环和转角", "积木和文字代码对应"],
    misconceptions: ["代码只能大人写——孩子可以改数字和预测", "代码必须一次写对——运行、观察、再改就好", "窗口一闪是坏了——程序结束后窗口会关闭"],
    questions: [
      "这行会让海龟做什么？",
      "转多少度才是一个直角？",
      "把数字改大会怎样？",
      "哪一行和 Scratch 的积木一样？",
    ],
    differentiation: {
      younger: "家长打字，孩子改数字并预测图形。",
      older: "孩子自己敲代码，完成三角形和六边形。",
    },
    realWorld: "程序员用代码控制机器人、绘图和动画，积木里的想法同样适用。",
    references: [
      { sourceId: "python-turtle", note: "海龟绘图的标准指令" },
      { sourceId: "raspberry-pi", note: "分步 Python 图形项目" },
      { sourceId: "code-org-csf", note: "从积木到文本的编程概念迁移" },
    ],
  },
  "variables": {
    concepts: ["变量是有名字的盒子", "赋值与更新", "用条件改变分数"],
    misconceptions: ["变量就是数字本身——它是有名字的容器", "显示分数和更新分数是一回事——更新值后还要显示出来", "开始时设不设为 0 无所谓——初始值会影响整个计分"],
    questions: [
      "分数盒子现在装着几？",
      "答对时谁把分数加一？",
      "开始时为什么要设成 0？",
      "答错时分数会变吗？",
    ],
    differentiation: {
      younger: "先用 Scratch 变量积木完成，再口述 Python 版本。",
      older: "用 Python 写五题计分器，并增加最高分记录。",
    },
    realWorld: "游戏得分、购物车数量和进度条都用变量记录状态。",
    references: [
      { sourceId: "scratch-curriculum", note: "用变量记录项目和游戏状态" },
      { sourceId: "code-org-csf", note: "变量与计分项目" },
      { sourceId: "moe-2022", note: "数据与变量意识" },
    ],
  },
  "blocks-to-text": {
    concepts: ["同一逻辑可以用积木或文字表达", "顺序、循环、条件不变", "把程序写成步骤"],
    misconceptions: ["不同编程语言完全不同——核心想法可以对应", "翻译要逐字逐句——先保证主流程正确", "代码越短越好——清楚、可读更重要"],
    questions: [
      "这段中文对应哪块积木？",
      "循环在哪里？",
      "如果换成条件，会怎么写？",
      "哪种写法你更容易懂？",
    ],
    differentiation: {
      younger: "只翻译一个作品的主流程，用中文，不写代码。",
      older: "对照写 Python 代码，自己运行验证。",
    },
    realWorld: "食谱、实验步骤和项目说明书也讲究顺序、重复和条件。",
    references: [
      { sourceId: "scratch-curriculum", note: "从积木理解程序结构" },
      { sourceId: "code-org-csf", note: "程序概念的跨语言迁移" },
      { sourceId: "moe-2022", note: "算法与程序的基础概念" },
    ],
  },
  "guess-number": {
    concepts: ["随机数让程序出题", "条件判断给出提示", "循环让游戏继续"],
    misconceptions: ["程序会读心——它只是生成随机数并比较", "猜错就是失败——每次提示都在缩小范围", "无限循环没关系——需要限制次数或允许退出"],
    questions: [
      "程序心里想的数是怎么来的？",
      "太大了时，下一个数应该往哪边猜？",
      "猜了几次这个数字存在哪里？",
      "怎样让游戏结束？",
    ],
    differentiation: {
      younger: "先用 Scratch 实现，或只改 Python 里的数字范围。",
      older: "自己写完整代码，并加“只许猜 5 次”或“重新开始”功能。",
    },
    realWorld: "验证码、抽奖和游戏随机事件都需要随机数；二分查找也能帮我们更快猜中。",
    references: [
      { sourceId: "code-club-guess", note: "用 random 和条件判断做猜数字游戏" },
      { sourceId: "code-org-csf", note: "循环与条件在游戏中的组合" },
      { sourceId: "moe-2022", note: "算法与程序的实现" },
    ],
  },
  "functions": {
    concepts: ["函数是给一段命令起名字", "定义一次、调用多次", "参数让函数更灵活"],
    misconceptions: ["函数只有大项目才用——它也是减少重复的工具", "定义了函数它就自动运行——要调用才会执行", "参数是多余的东西——它让同一个函数能画不同大小"],
    questions: [
      "这段画图的命令重复了几次？",
      "函数叫什么名字？",
      "调用时括号里的数字起什么作用？",
      "换一个数字，图形会怎样？",
    ],
    differentiation: {
      younger: "只定义 square() 并调用两次，先不传参数。",
      older: "给函数加 size 参数，画出一排大小不同的正方形。",
    },
    realWorld: "程序里的函数、积木里的“自制积木”和工厂的固定工序，都是把重复工作封装起来。",
    references: [
      { sourceId: "python-turtle", note: "用函数组织海龟绘图" },
      { sourceId: "raspberry-pi", note: "分步 Python 项目中的函数练习" },
      { sourceId: "code-org-csf", note: "函数与复用" },
    ],
  },
  "explain-3min": {
    concepts: ["问题—做法—结果—改进", "按听众删减细节", "诚实面对没解决的问题"],
    misconceptions: ["讲解就是把自己做的全说一遍——按四段结构只讲重点", "被问住很丢脸——可以说“这个我还没试，接下来会测”", "背稿才专业——看卡片讲也可以"],
    questions: [
      "你的作品解决了谁的什么问题？",
      "你改过哪里？",
      "结果是怎么知道的？",
      "如果再做一次，你先改哪里？",
    ],
    differentiation: {
      younger: "讲 1 分钟，只看三张卡片，家长当第一位听众。",
      older: "加入对比数据或现场演示，回答两个提问。",
    },
    realWorld: "项目答辩、技术分享和开源项目介绍都需要讲清问题、做法和结果。",
    references: [
      { sourceId: "pblworks", note: "公开讲解成果是项目学习的一环" },
      { sourceId: "scratch-curriculum", note: "展示作品并接受同伴反馈" },
      { sourceId: "moe-2022", note: "交流、反思与科学表达" },
    ],
  },
  "make-tutorial": {
    concepts: ["教程要让读者照着做成功", "一步一个动作", "根据试做者的卡点修改"],
    misconceptions: ["写给我自己看就行——教程要站在读者的知识水平上", "写不清楚是读者笨——换一个人试做能暴露步骤漏洞", "越详细越好——抓住关键动作和容易出错的地方更重要"],
    questions: [
      "这篇教程是写给谁的？",
      "每一步是不是只有一个动作？",
      "家人卡在哪一步？",
      "要补图、补材料清单，还是改顺序？",
    ],
    differentiation: {
      younger: "用画画和口述做一本四格教程，家长帮忙记录。",
      older: "自己拍照、排版，请一位没学过的同学或家人试做并记录反馈。",
    },
    realWorld: "开源项目的 README、产品说明书和教学视频都是按“别人能不能照做”来检验的。",
    references: [
      { sourceId: "pblworks", note: "让学习成果面向真实受众" },
      { sourceId: "scratch-curriculum", note: "记录和分享创作过程" },
      { sourceId: "moe-2022", note: "信息交流与表达" },
    ],
  },
  "home-fair": {
    concepts: ["展示和讲解", "接受提问和反馈", "制定下一步学习计划"],
    misconceptions: ["展览越热闹越好——让每件作品能被看懂和玩到更重要", "只能展成功的作品——修改过程也值得展示", "被问住说明没学会——不知道可以说出来，再一起找答案"],
    questions: [
      "哪件作品你最想讲好？",
      "参观的人需要知道什么才能玩？",
      "被问住了，你下次想查什么？",
      "下学期最想继续哪个方向？",
    ],
    differentiation: {
      younger: "展出 2 到 3 件作品，家长陪在身边一起讲解。",
      older: "自己邀请参观者、设计标签和反馈卡，做一次正式一点的布展。",
    },
    realWorld: "科学展、设计展和产品发布会都通过展示交流获得反馈。",
    references: [
      { sourceId: "pblworks", note: "公开成果与观众反馈" },
      { sourceId: "science-buddies", note: "科学展的展示与交流方式" },
      { sourceId: "design-squad", note: "改进作品需要真实反馈" },
      { sourceId: "moe-2022", note: "科技实践与表达交流" },
      { sourceId: "cdstm", note: "科技馆展品与参观延伸" },
    ],
  },
};

export function getLessonDetail(slug: string) {
  return lessonDetails[slug];
}
