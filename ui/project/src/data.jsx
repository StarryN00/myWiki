// Static content for all five screens. Real Chinese copy, no placeholders.

const KNOWLEDGE_BASES = [
  { id: "health",  emoji: "💪", name: "健康",      desc: "睡眠、运动、身体信号",      cards: 18, active: true },
  { id: "ai",      emoji: "🧠", name: "AI 工程",    desc: "模型、推理、工程实践",       cards: 42 },
  { id: "reading", emoji: "📖", name: "阅读笔记",   desc: "书籍、长文、播客",          cards: 27 },
  { id: "startup", emoji: "🚀", name: "创业思考",   desc: "产品、市场、决策",          cards: 11 },
];

const RECENT_CHATS = [
  { id: "c1", title: "我最近老是睡不深", time: "3 分钟前", active: true },
  { id: "c2", title: "Transformer 注意力的几种变体", time: "昨天" },
  { id: "c3", title: "重读《卡片笔记法》第 4 章", time: "前天" },
  { id: "c4", title: "PMF 之前应该招几个人", time: "上周" },
];

// Chat thread on the desktop main view
const CHAT = {
  title: "我最近老是睡不深",
  kb: "health",
  messages: [
    {
      role: "user",
      time: "14:02",
      text: "我最近老是睡不深，凌晨三四点会醒一次，再睡进去就比较浅了。可能是什么原因？",
    },
    {
      role: "ai",
      time: "14:02",
      // Inline citations point to cards #1 (深度睡眠) and #2 (咖啡因代谢)
      blocks: [
        { kind: "p", text: "凌晨醒来再难深睡，最常见的几个原因可以从你之前记录里推一推：" },
        { kind: "list", items: [
          { lead: "皮质醇节律提早。", body: "压力水平偏高时，凌晨 3–5 点皮质醇会提早爬升，把你从慢波睡眠里拉到浅睡。", cite: 1 },
          { lead: "下午之后摄入咖啡因。", body: "咖啡因半衰期 5–6 小时，午后一杯到凌晨仍有约 1/4 的剂量在循环，足以扰动 N3 期。", cite: 2 },
          { lead: "卧室温度偏高。", body: "成年人 N3 期对温度敏感，18–20°C 是经验区间。" },
        ]},
        { kind: "p", text: "你上周记的 HRV 数据里，从周三开始连续四天偏低 — 这通常和前两点更相关。" },
        { kind: "p", text: "想先从哪一条着手？" },
      ],
    },
  ],
};

// Cards used in this chat (right pane)
const CHAT_CITED_CARDS = [
  { id: "k1", emoji: "💪", kb: "健康", title: "深度睡眠",   summary: "N3 期是夜间记忆固化与免疫修复的主要阶段；占比下降通常先于主观疲劳被察觉。", num: 1 },
  { id: "k2", emoji: "💪", kb: "健康", title: "咖啡因代谢", summary: "半衰期约 5 小时，受 CYP1A2 多态性影响显著；午后摄入对 N3 影响大于入睡时长。", num: 2 },
];

// Onboarding suggested KBs
const ONBOARD_SUGGESTIONS = [
  { id: "health",  emoji: "💪", name: "健康",       desc: "睡眠、运动、HRV、饮食信号", picked: true  },
  { id: "ai",      emoji: "🧠", name: "AI 工程",     desc: "模型架构、推理优化、工程心得", picked: true  },
  { id: "reading", emoji: "📖", name: "阅读笔记",    desc: "书籍、长文、播客的提炼",      picked: true  },
  { id: "startup", emoji: "🚀", name: "创业思考",    desc: "产品判断、节奏、人和决策",    picked: true  },
  { id: "life",    emoji: "🕯️", name: "生活随笔",    desc: "日常观察与零碎想法",         picked: false },
];

// Archive preview drawer content
const ARCHIVE_PREVIEW = {
  kb: { emoji: "💪", name: "健康", desc: "睡眠、运动、身体信号" },
  changes: [
    { kind: "new",    type: "主题卡", title: "深度睡眠" },
    { kind: "new",    type: "主题卡", title: "咖啡因代谢" },
    { kind: "update", type: "总览卡", title: "我的健康现状" },
    { kind: "new",    type: "来源卡", title: "2026-04-28 关于睡眠的对话" },
  ],
  summary: [
    "用户出现凌晨易醒、再难深睡现象，已持续约一周。",
    "可能机制：皮质醇节律提早、午后咖啡因残留、卧室温度偏高。",
    "近期 HRV 数据呈下行趋势，与前两项假设方向一致。",
    "下一步建议：限制 13:00 后咖啡因摄入；测量卧室夜间温度。",
  ],
};

// Wiki — current viewing card
const WIKI_CARD = {
  emoji: "💪",
  kb: "健康",
  title: "深度睡眠",
  abstract: "N3 期是夜间记忆固化与免疫修复的主要阶段。占比的下降通常先于主观疲劳被察觉，因此值得作为长期跟踪指标。",
  meta: { kb: "健康", updated: "3 分钟前", citedBy: 4 },
  body: [
    { kind: "h", text: "为什么 N3 重要" },
    { kind: "p", text: "深度睡眠（N3 期、慢波睡眠）在每晚的前三分之一最集中。这个阶段大脑代谢清除、记忆固化和生长激素分泌共同发生，因此 N3 缺失带来的疲劳感不是「睡得不够久」，而是「修得不够深」。" },
    { kind: "p", text: "这也是为什么有时候睡了八小时仍然觉得没缓过来 — 总时长正常，但 N3 占比下降。可参考相关卡：[心率变异性] 与 [咖啡因代谢]。", links: ["心率变异性", "咖啡因代谢"] },
    { kind: "h", text: "影响因素" },
    { kind: "list", items: [
      "环境温度偏高（>22°C）会显著缩短 N3。",
      "皮质醇水平在凌晨 3–5 点的爬升若提前，会把人从 N3 拉至浅睡。",
      "酒精入睡更快，但下半夜 N3 会被反向压缩。",
      "下午之后的咖啡因摄入对 N3 影响大于对入睡时长的影响。",
    ]},
    { kind: "h", text: "我自己的观察" },
    { kind: "p", text: "凌晨 3:40 左右醒来的频率，和前一天午后是否喝拿铁高度相关。下周尝试把咖啡停在 13:00 之前，记一周再看。" },
  ],
};

const WIKI_TREE = [
  { group: "主题",  items: [
    { id: "t1", title: "深度睡眠", current: true },
    { id: "t2", title: "心率变异性" },
    { id: "t3", title: "咖啡因代谢" },
    { id: "t4", title: "运动负荷与恢复" },
  ]},
  { group: "总览",  items: [
    { id: "o1", title: "我的健康现状" },
  ]},
  { group: "来源",  items: [
    { id: "s1", title: "2026-04-28 关于睡眠的对话" },
    { id: "s2", title: "2026-04-21 HRV 周复盘" },
    { id: "s3", title: "《Why We Sleep》摘抄" },
  ]},
];

const WIKI_BACKLINKS = [
  { id: "b1", title: "我的健康现状", kb: "健康", excerpt: "…N3 占比是核心跟踪指标之一…" },
  { id: "b2", title: "心率变异性",   kb: "健康", excerpt: "…HRV 与深度睡眠呈中等正相关…" },
  { id: "b3", title: "咖啡因代谢",   kb: "健康", excerpt: "…午后摄入对 N3 影响显著…" },
];

const WIKI_MENTIONS = [
  { id: "m1", title: "我最近老是睡不深",       time: "3 分钟前" },
  { id: "m2", title: "重看 HRV 这周的曲线",     time: "昨天" },
];

// Mini graph nodes & edges
const WIKI_GRAPH = {
  nodes: [
    { id: "self",  x: 110, y: 70, label: "深度睡眠", current: true },
    { id: "hrv",   x: 38,  y: 38, label: "HRV" },
    { id: "caff",  x: 188, y: 42, label: "咖啡因" },
    { id: "ovw",   x: 60,  y: 110, label: "总览" },
    { id: "ex",    x: 168, y: 116, label: "运动" },
  ],
  edges: [
    ["self","hrv"], ["self","caff"], ["self","ovw"], ["self","ex"], ["hrv","ovw"],
  ],
};

// Cmd-K palette content
const CMDK_RESULTS = {
  cards: [
    { emoji: "💪", title: "深度睡眠",       kb: "健康",      excerpt: "N3 期是夜间记忆固化与免疫修复的主要阶段。",          freshness: 0.96 },
    { emoji: "💪", title: "心率变异性",     kb: "健康",      excerpt: "HRV 反映自主神经的张力变化，是恢复程度的代理指标。", freshness: 0.78 },
    { emoji: "🧠", title: "Transformer 注意力机制", kb: "AI 工程", excerpt: "Q/K/V 投影 + softmax + 加权求和；MQA 与 GQA 是显存折中。", freshness: 0.45 },
    { emoji: "📖", title: "第一性原理",     kb: "创业思考",  excerpt: "把问题分解到不可再分的事实层，再向上重建结论。",     freshness: 0.12 },
  ],
  chats: [
    { title: "我最近老是睡不深",          time: "3 分钟前" },
    { title: "Transformer 注意力的几种变体", time: "昨天" },
    { title: "重读《卡片笔记法》第 4 章",   time: "前天" },
  ],
  kbs: [
    { emoji: "💪", name: "健康",      cards: 18 },
    { emoji: "🧠", name: "AI 工程",    cards: 42 },
    { emoji: "📖", name: "阅读笔记",   cards: 27 },
  ],
  actions: [
    { icon: "plus",    label: "新建卡片",       hint: "N" },
    { icon: "spark",   label: "切换模型",       hint: "M" },
    { icon: "archive", label: "导出 wiki 为 Markdown", hint: "E" },
    { icon: "settings",label: "打开偏好设置",   hint: "," },
  ],
};

Object.assign(window, {
  KNOWLEDGE_BASES, RECENT_CHATS, CHAT, CHAT_CITED_CARDS,
  ONBOARD_SUGGESTIONS, ARCHIVE_PREVIEW, WIKI_CARD, WIKI_TREE,
  WIKI_BACKLINKS, WIKI_MENTIONS, WIKI_GRAPH, CMDK_RESULTS,
});
