# 个人知识库式 AI 对话产品 — 项目规划设计

> 一个把 [Karpathy 的 LLM Wiki 模式](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) 产品化、面向普通用户的多模型对话与知识沉淀工具。
>
> 文档版本：v0.1（规划阶段）｜更新于 2026-04-28

---

## 0. 一句话定位

> **"和 AI 聊完，一键把这次聊天变成你私人 wiki 的一部分；下次再聊，AI 已经认识你。"**

面向非技术用户、跨端可用的对话式个人知识中枢。用户负责"问"、"输入素材"，AI 负责"归档、整理、互链、检索"。

---

## 1. 问题与机会

### 1.1 用户痛点

- 每次换 session 上下文清零，AI 不"认识"自己。
- 同一类问题反复问，AI 每次都从零回答，没有累积。
- 资料分散在聊天记录、收藏夹、笔记 app 里，找不回来。
- Obsidian + Claude Code + git 这套"程序员的解法"对普通人门槛太高。

### 1.2 核心洞察（沿用 Karpathy）

> **RAG 在每次查询时从原始素材重新拼凑；Wiki 是一个 LLM 持续维护、不断变厚的中间层。**

价值不在于"检索更准"，而在于"知识真的在累积"。LLM 当编辑，人当主编。

### 1.3 与现有产品的差异

| 现有形态 | 局限 | 本产品差异 |
|---|---|---|
| ChatGPT / Claude 网页 | 单 session、知识不沉淀 | 自动归档为持久 wiki |
| NotebookLM / 文件 RAG | 每次现查，无累积 | LLM 主动维护、跨条目互链 |
| Obsidian + Claude Code | 仅适合开发者 | 零配置、跨端、可视化 |
| Mem / Reflect | 笔记导向，对话能力弱 | 对话即素材，归档自动化 |

---

## 2. MVP 范围与非目标

### 2.1 In Scope（MVP）

- 多模型对话（Kimi / MiniMax / Claude / DeepSeek 至少 2 家）
- **文字 + 文件（PDF/MD/DOCX/TXT）+ 图片** 三种输入
- 一键归档（含 preview + 用户确认）
- AI 自动建议分类 + 用户可改
- 基于知识库的问答（带引用回链到 wiki 页）
- 首次使用 onboarding：5~7 个问题 → AI 推荐 3~5 个初始知识库
- 响应式 web（桌面/移动同套代码）
- BYOK（用户自带 API key）

### 2.2 Out of Scope（V2 及之后）

- 语音输入（接 ASR）
- 团队协作 / 多人共享 wiki
- 浏览器插件 / 移动原生 app
- Marp 幻灯片导出 / Dataview 风格查询
- Embedding 向量检索（先用 LLM-managed index，规模到了再加）
- 统一计费（先 BYOK，验证留存后再上）
- 定期自动 lint（先靠用户手动触发）

### 2.3 显式不做

- ❌ 替代笔记 app（不做手动结构化编辑的复杂功能）
- ❌ 替代 Notion/飞书（不做表格、看板、协作文档）
- ❌ 自动爬取互联网（用户主动喂素材）

---

## 3. 核心概念与信息架构

### 3.1 名词系统（对外友好版 ↔ 内部技术名）

| 用户看到的 | 内部名 | 对应 Karpathy |
|---|---|---|
| 工作空间 | Workspace | 整个 wiki |
| 知识库 | Category | 顶层分类目录 |
| 卡片 / 文档 | Page | wiki 中的一个 .md 文件 |
| 对话归档 | Source Page | 来自外部素材的页 |
| 主题 / 概念 | Topic Page / Entity Page | 抽象出的实体页 |
| 总览 | Synthesis Page | 该分类的整体认知 |
| 时间线 | Log | log.md |
| 目录 | Index | index.md |

> 给用户讲：**"你的工作空间里有几个知识库，每个知识库里是一张张相互关联的卡片。AI 帮你写卡片、连卡片、维护目录。"**

### 3.1.1 ⭐ 设计原则：中英双字段（i18n-aware）

> **凡是"用户可见 + AI 需要识别/操作"的标签性字段，一律设计为「中文显示名 + 英文 ai_key」双字段。**

理由：
- 用户母语是中文，界面上不应该出现 `health` / `tags` / `synthesis` 这种英文字符串。
- LLM 在 prompt 里使用稳定的英文 key，跨模型表现更一致（中文同义/近义判断不稳）；分类、互链、检索都更可靠。
- 英文 key 同时承担 URL slug、日志归一、未来多语言扩展的角色。

**适用范围**：

| 字段 | 中文（用户可见） | 英文 ai_key（不显示） | 是否双字段 |
|---|---|---|---|
| 知识库名 | `name`：健康 | `ai_key`：health | ✅ 必须 |
| 知识库描述 | `description`：关于身体、运动、睡眠 | — | ❌ 中文即可，AI 能读 |
| 标签 | `name`：深度睡眠 | `ai_key`：deep_sleep | ✅ 必须 |
| 页面类型 | UI 标签：来源 / 主题 / 总览 / 目录 | enum：source / topic / synthesis / index | ✅（UI 渲染负责映射） |
| 页面标题 | `title`：我的睡眠习惯 | — | ❌ 自由文本，无需 |
| 系统消息 / 按钮 | 全中文 | — | ❌ 走 i18n 文案表 |
| 用户名、邮箱、ID | — | — | ❌ 与语言无关 |

**英文 ai_key 的生成规则**：
1. 用户创建中文项时，由 AI（便宜小模型，DeepSeek-Chat 即可）一次性生成英文 key。
2. AI 生成原则：snake_case、≤24 字符、语义贴近、避免缩写、唯一（同 workspace 内不重复，重名加后缀 `_2`）。
3. 用户可在"高级"折叠面板里手动改 ai_key（默认折叠，普通用户无感）。
4. ai_key 一经使用不轻易改（涉及历史 prompt、互链）；要改时同步刷写所有引用。

> ⚠️ **不要把这个设计扩散到所有字段**。只用在"用户可见 + 进入 AI prompt"的标签性字段。普通元数据（id、时间戳、计数）保持英文/技术名即可。

### 3.2 工作空间结构（逻辑视图）

```
Workspace（每个用户一个）
├── Category: 健康  (ai_key: health)
│   ├── 📑 目录（AI 自动维护这个知识库的索引）
│   ├── 📰 来源: 2026-04-26 关于睡眠周期的对话
│   ├── 📰 来源: 上传的体检报告.pdf
│   ├── 🧩 主题: 深度睡眠   (ai_key: deep_sleep)
│   ├── 🧩 主题: 心率变异性  (ai_key: hrv)
│   └── 🧠 总览: 我目前的健康现状
├── Category: AI 工程  (ai_key: ai_engineering)
│   ├── 📑 目录
│   ├── 📰 来源: ...
│   └── 🧩 主题: ...
├── 📜 时间线（全局，append-only）
└── ⚙️  归档规则（系统 prompt，初期 hardcode + 用户可见）
```

> 用户在 UI 上**永远只看到左列中文**；ai_key（括号里的英文）只在数据库 / LLM prompt / URL 里出现。

### 3.3 页面类型（Page Types）

| 类型 | 来源 | LLM 写 | 用户可改 | 互链方向 |
|---|---|---|---|---|
| Source | 对话/上传 | ✅ 全部 | ❌（只能看原文） | 出向 → Topic |
| Topic / Entity | 从 Source 抽取 | ✅ 全部 | ⚠️ 标题/标签 | 双向 ↔ Source/Topic |
| Synthesis | 周期性合成 | ✅ 全部 | ⚠️ 评论/置顶 | 入向 ← 多 Topic |
| Index | 自动维护 | ✅ 全部 | ❌ | 入向 ← 全 Category |

### 3.4 元数据（每页 frontmatter）

按 §3.1.1 的中英双字段原则，技术字段用英文 key，**值**里区分"用户可见"和"AI 用"。

```yaml
---
# === 技术字段（用户不可见） ===
id: pg_xxx
type: source            # enum: source / topic / synthesis / index
ai_key: deep_sleep      # 英文标识，用于 AI 互链与 prompt 注入；同 workspace 内唯一
category_id: cat_xxx
slug: deep-sleep        # URL 用，由 ai_key 派生
created_at: 2026-04-28T10:00:00Z
updated_at: 2026-04-28T10:00:00Z
source_count: 3         # topic 页：被多少个 source 引用
confidence: 0.85        # AI 对该页内容的置信度

# === 用户可见字段（中文） ===
title: 深度睡眠           # 卡片标题，用户看
summary: 关于深度睡眠... # 一句话摘要，用于卡片预览

# === 双字段标签 ===
tags:
  - { name: 睡眠,   ai_key: sleep }
  - { name: 神经科学, ai_key: neuroscience }

# === 互链（存 page id，UI 渲染时查中文 title） ===
links_in:  [pg_aaa, pg_bbb]
links_out: [pg_ccc]
---
```

**UI 上对应的展示**：
- 页面类型 `source` → "来源"；`topic` → "主题"；`synthesis` → "总览"；`index` → "目录"。前端有一张固定映射表。
- `tags` 渲染时只显示 `name`（中文）；hover 或开发者模式才看到 `ai_key`。
- `links_in / links_out` 渲染为反向链接卡片，显示对方页的 `title`（中文）。

---

## 4. 核心用户流程

### 4.1 首次使用（Onboarding，目标 < 90 秒进入主界面）

1. **登录 / 注册**（仅两种方式，**不接入第三方 OAuth**）
   - 邮箱 + 密码
   - 用户名 + 密码（用户名全局唯一，可用作显示名）
   - 注册后可在设置里绑定备用邮箱用于找回密码（用户名注册路径下，邮箱选填但强烈建议）
2. **三步 onboarding 引导：**
   - **Step 1 自我介绍**："想让我先认识下你吗？"（多选）
     - 我是 [学生/职场人/研究者/创作者/家长/其他]
     - 我希望 AI 帮我整理 [工作笔记 / 个人成长 / 学习课程 / 兴趣爱好 / 健康 / 商业洞察]
   - **Step 2 问题示例**：3~5 个开放问题（如"最近一个月你最常思考的问题是什么"），用户可填可跳。
   - **Step 3 知识库建议**：AI 基于以上回答，**生成 3~5 个建议分类**，每个分类同时返回 `name`（中文）+ `ai_key`（英文）+ `description`（中文）+ `icon`（emoji）。UI 只展示中文与 emoji；ai_key 落库不显示。用户可：
     - 一键全部接受
     - 删除某个、新增自定义（用户输入中文名，**AI 在后台静默生成 ai_key**，全程无感）
     - 跳过（默认创建一个 "收件箱"（ai_key: `inbox`）万能分类）
3. 进入主界面，第一条 AI 消息："你的工作空间已经搭好。试着问我点什么，或上传一个文件。"

### 4.2 日常对话流程

```
[用户进入] → 选择/新建对话 → 选择模型 →
  [输入：文字 / 拖入文件 / 粘贴图片] →
  [LLM 流式回答，带"参考了你这些卡片"小图标] →
  [对话结束 / 用户主动点击] →
  [一键归档] → [Preview] → [确认入库]
```

### 4.3 一键归档详细管道（关键 UX 时刻）

按下"归档"按钮后：

| 步骤 | 用什么模型 | 输出 | 用户看到 |
|---|---|---|---|
| 1. **抽取** | 便宜小模型（DeepSeek-Chat / Kimi-8k） | `{要点列表, 涉及实体, 主题标签, 摘要, 建议分类}` | 加载条 + "正在阅读你们的对话..." |
| 2. **分类建议** | 同上 | `category_id` + 置信度 + 备选 | **Preview 卡片**："建议归到《健康》→ 是 / 改 / 新建" |
| 3. **影响范围分析** | 同上 | 列出本次会更新/新建的页（如：新建 source 页 1 个，更新 topic 页 2 个，新建 entity 页 1 个） | "本次将影响 4 张卡片" + 折叠列表 |
| 4. **用户确认** | — | — | "确认归档" / "稍后再说" |
| 5. **批量写入** | 主模型 | 实际生成/编辑各页内容 | 进度条 + 完成后 toast：跳转到新建的卡片 |
| 6. **更新 Index 与 Log** | 同上 | index.md 多一行；log.md 追加一条 | — |

> ⚠️ **设计原则**：归档是用户对 AI 表达"信任"的关键时刻。**永远不要在用户没看到 preview 之前默默改动 wiki**。

### 4.4 提问 / 检索流程（基于知识库回答）

1. 用户提问。
2. 系统先做 **检索**：
   - 默认从所有 Category 的 **Index 页 + Topic 页**召回 top-K（K=8~15）
   - MVP 阶段：关键词 + 标签 + 标题匹配（无需 embedding）
   - V2 阶段：开 pgvector 做 hybrid（BM25 + vector + LLM rerank）
3. LLM 读召回的页 → 生成回答 → 带 inline 引用（点击跳转到对应卡片）。
4. 答完后底部出现："**把这个回答也存进知识库？**" 按钮（Karpathy 提到的 "good answers can be filed back as new pages"）。

### 4.5 浏览 / 编辑 wiki

- 主界面左侧：分类 + 卡片树
- 中间：当前卡片渲染（block-based，类 Notion 风格，但极简）
- 右侧：反向链接 + 提及该卡片的对话
- 顶部 search：关键词全局搜
- 隐藏入口：图谱视图（V1.5）、原始 markdown（开发者模式）

---

## 5. 系统架构

### 5.1 技术栈推荐

| 层 | 选型 | 理由 |
|---|---|---|
| 前端 | **Next.js 15 (App Router) + TypeScript** | SSR/RSC 一把梭，移动桌面同套代码 |
| UI | Tailwind + shadcn/ui + Radix | 快、可访问性好、风格中性 |
| 富文本 | Tiptap（block-based） | 支持 markdown 互转，未来扩展空间大 |
| 后端 | **同 Next.js Route Handlers + Server Actions** | MVP 阶段不分前后端，部署最简 |
| 数据库 | **Supabase（Postgres + Auth + Storage + Realtime）** | 一套服务覆盖 4 个需求；pgvector 内置 |
| 向量 | **pgvector**（V1.5 才启用） | 不引入额外依赖 |
| LLM 抽象 | **Vercel AI SDK** | 统一 provider，流式、tool calling 都封装好 |
| 后台任务 | Inngest 或 Trigger.dev | 归档管道是异步多步，需要可观测的 job runner |
| 文件解析 | unpdf / mammoth / unified | PDF/DOCX/MD 解析 |
| 部署 | Vercel + Supabase Cloud | 一键、免运维 |
| 监控 | Sentry + Vercel Analytics + PostHog | 错误、性能、行为 |

> **替代方案**：若团队 Python 背景更强 → FastAPI 后端 + Next.js 前端 + 同样的 Postgres/pgvector。但会多一份部署 + CORS 配置成本，MVP 阶段**不推荐**。

### 5.2 系统模块（高层）

```
┌─────────────────────────────────────────────────────────┐
│  Web App（Next.js, RSC）                                │
│  ├─ Onboarding   ├─ Chat   ├─ Wiki Browser   ├─ Search │
└─────────────┬──────────────────────┬────────────────────┘
              │                      │
       Server Actions          Route Handlers (streaming)
              │                      │
┌─────────────▼──────────────────────▼────────────────────┐
│  Application Services                                   │
│  ┌──────────┐  ┌────────────┐  ┌────────────────────┐  │
│  │ LLMRouter│  │ Ingest Jobs│  │ Retrieval Service  │  │
│  └────┬─────┘  └─────┬──────┘  └────────┬───────────┘  │
└───────┼──────────────┼──────────────────┼──────────────┘
        │              │                  │
┌───────▼──────────────▼──────────────────▼──────────────┐
│  Data Layer                                            │
│  Postgres (rows)  •  pgvector  •  Storage (files)      │
└────────────────────────────────────────────────────────┘
        │              │                  │
┌───────▼──────────────▼──────────────────▼──────────────┐
│  External                                              │
│  Kimi · MiniMax · Claude · DeepSeek · (V2: Whisper)    │
└────────────────────────────────────────────────────────┘
```

### 5.3 LLM 路由（LLMRouter）

```ts
type LLMProvider = 'kimi' | 'minimax' | 'claude' | 'deepseek'

interface LLMTask {
  kind: 'chat' | 'extract' | 'classify' | 'summarize' | 'rewrite_page'
  budget: 'cheap' | 'balanced' | 'best'
  needsVision?: boolean
  maxTokens?: number
}
```

**默认路由策略**：

| 任务 | 默认模型 | 理由 |
|---|---|---|
| Chat（用户可见） | 用户选择，默认 Claude / Kimi | 体验决定留存 |
| 归档抽取 / 分类 | DeepSeek-Chat | 成本最低、JSON mode 稳定 |
| 页面改写 | Claude Haiku 或 Kimi-32k | 中等成本、长上下文 |
| 视觉识别 | Claude / Kimi-Vision | 自动选 |

> 用户在设置里可覆盖每个任务用哪个模型。

### 5.4 归档管道（Ingest Pipeline）实现要点

异步队列驱动，每条会话归档生成一个 `ingest_job`，状态机：

```
queued → extracting → classifying → previewed
       ↓ (用户取消)            ↓ (用户确认)
   cancelled               applying → done
                              ↓ (失败)
                            failed (可重试)
```

**幂等性**：每个 step 写中间结果到 `ingest_job.steps_jsonb`，失败可从最近成功的 step 恢复，避免重复扣 token。

**速率与成本控制**：
- 每个用户每天 ingest 次数有上限（即便是 BYOK，也防止误用）
- 单次 ingest 涉及的页数 cap = 20，超出按重要性截断
- 所有 LLM 调用打 trace（OpenTelemetry / Vercel AI SDK 自带）

---

## 6. 数据模型（Postgres，MVP 版）

```sql
-- 用户与工作空间（MVP 1:1，但留扩展）
users(
  id,
  username VARCHAR UNIQUE,    -- 用户名注册用（全局唯一）；邮箱注册时由系统生成
  email VARCHAR UNIQUE NULL,  -- 邮箱注册必填；用户名注册可选（用于找回密码）
  password_hash,              -- bcrypt / argon2
  display_name,               -- 用户在产品里展示给自己看的中文名（默认 = username）
  email_verified_at NULL,
  created_at
)
-- 注：MVP 不接入任何第三方 OAuth（无 Google / 微信 / Apple）。

workspaces(id, owner_id, name, created_at)

user_settings(
  user_id,
  default_model,
  byok_keys_jsonb,    -- 加密存储：{ kimi: "...", claude: "...", deepseek: "..." }
  locale DEFAULT 'zh-CN',
  ...
)

-- 知识库分类（中英双字段）
categories(
  id,
  workspace_id,
  name TEXT NOT NULL,         -- ⭐ 中文展示名（"健康"），用户可见
  ai_key TEXT NOT NULL,       -- ⭐ 英文标识符（"health"），仅 AI prompt / URL 使用
  description TEXT,           -- 中文描述，用户可见
  icon TEXT,                  -- emoji，如 "💪"
  sort_order INT,
  archived_at TIMESTAMP NULL,
  UNIQUE(workspace_id, ai_key)  -- 同 workspace 下英文 key 唯一
)
-- name 不强制唯一（用户可能想叫两个"笔记"，靠 ai_key 区分）

-- 标签（独立表，便于跨页统计与重命名）
tags(
  id,
  workspace_id,
  name TEXT NOT NULL,         -- ⭐ 中文（"深度睡眠"）
  ai_key TEXT NOT NULL,       -- ⭐ 英文（"deep_sleep"）
  created_at,
  UNIQUE(workspace_id, ai_key)
)
page_tags(page_id, tag_id, PRIMARY KEY(page_id, tag_id))

-- 对话
conversations(id, workspace_id, title, primary_category_id NULL, model, created_at, archived_to_pages_jsonb)
messages(id, conversation_id, role, content_md, attachments_jsonb, tokens_in, tokens_out, model, created_at)
attachments(id, conversation_id, kind, storage_path, parsed_text, created_at)

-- Wiki 页
pages(
  id, workspace_id, category_id,
  type ENUM('source','topic','synthesis','index'),
  ai_key TEXT,               -- ⭐ topic/synthesis 页有英文 key（"deep_sleep"）；source/index 页可为 NULL
  slug TEXT,                 -- URL 用，由 ai_key 派生
  title TEXT,                -- ⭐ 中文标题，用户可见
  summary TEXT,              -- 中文一句话摘要（卡片预览用）
  content_md TEXT,           -- 中文正文（AI 也能直接阅读中文）
  frontmatter_jsonb JSONB,
  source_conversation_id NULL,
  confidence FLOAT DEFAULT 1.0,
  created_at, updated_at,
  UNIQUE(workspace_id, ai_key) WHERE ai_key IS NOT NULL
)
page_links(from_page_id, to_page_id, kind ENUM('mentions','part_of','contradicts','supersedes'))
page_revisions(id, page_id, content_md, frontmatter_jsonb, edited_by ENUM('llm','user'), created_at)

-- 检索（V1.5 启用）
page_chunks(id, page_id, chunk_text, embedding VECTOR(1024), token_count)

-- 异步任务
ingest_jobs(id, conversation_id, status, steps_jsonb, error, created_at, finished_at)

-- 时间线
log_entries(id, workspace_id, kind ENUM('ingest','query','lint','manual'), payload_jsonb, ts)
```

**关键索引**：
- `users(username)`、`users(email)` UNIQUE
- `pages(workspace_id, category_id, type)`、`pages(workspace_id, ai_key)` UNIQUE WHERE ai_key IS NOT NULL
- `categories(workspace_id, ai_key)`、`tags(workspace_id, ai_key)` UNIQUE
- `page_links` 双向索引
- `page_chunks` IVFFlat / HNSW（V1.5）

**ai_key 生成与维护**：
- 用户每创建/重命名一个 category 或 tag，触发一次小模型调用生成 ai_key。
- 调用 prompt 大致："为以下中文标签生成一个 snake_case 英文 key（≤24 字符，语义贴近，不重复以下已用 key：…）"。
- 重名冲突：自动加 `_2 / _3` 后缀。
- 用户重命名中文 `name` 时，**默认不动 ai_key**（因为已被历史 prompt 引用）；只在用户在"高级"里显式改才动，且会触发一次后台扫描更新所有引用。

---

## 7. Schema 文件（系统 prompt 设计）

> Karpathy 强调：CLAUDE.md / AGENTS.md 是让 LLM 当**有纪律的 wiki 维护者**而不是普通 chatbot 的关键。

我们把 schema 拆成 4 段，**hardcode + 用户可见 + 用户可补充**：

1. **Role**："你是用户的专属知识库编辑。"
2. **Wiki 约定**：页类型、frontmatter、互链规则（参考 §3）
3. **Workflows**：ingest / query / lint 各自的步骤（参考 §4）
4. **User Customization**：用户可以在设置里加几行（如"工作相关都归到《工作》而不是《项目》"）

每次 LLM 调用都注入这份 schema 的相关片段（chat 时注入最小集，ingest 时注入完整版）。

---

## 8. 多模态策略

### 8.1 MVP 包含

| 输入 | 实现 | 备注 |
|---|---|---|
| 文字 | 直接送模型 | — |
| 文件（PDF/DOCX/MD/TXT） | 上传 → 服务端解析为文本 → 截断或分块 → 送模型 | PDF 用 unpdf；DOCX 用 mammoth；图像 PDF V2 再做 OCR |
| 图片 | 上传 → 透传给原生支持视觉的模型（Claude/Kimi/MiniMax） | 不支持视觉的模型（DeepSeek-Chat）走"用 vision 模型先转描述，再交给 chat 模型"的回退路径 |

### 8.2 V2 增加

- **语音输入**：浏览器 MediaRecorder → Whisper API（或讯飞 / Deepgram）→ 转文字 → 进入对话
- **OCR 图片 PDF**：Tesseract 或 Mistral OCR
- **音视频文件**：先转字幕再处理

---

## 9. 隐私、安全与合规

### 9.1 数据隔离

- 行级安全（RLS）：Supabase 内建，每行 `workspace_id` 严格绑定
- BYOK 的 API key：**仅服务端使用**，加密存（KMS / Supabase Vault），永不返回前端

### 9.2 用户主权

- 设置里有"导出我的全部 wiki"（zip of markdown + media）
- "彻底删除我的工作空间"按钮（30 天软删 → 硬删）

### 9.3 合规

- 中国可访问：内容过滤层（先用模型自带的，不另起，避免误杀）
- GDPR / CCPA：标准条款 + 数据导出 + 删除接口
- 未成年人保护：注册时年龄声明

### 9.4 不做的事

- 不在用户数据上训练模型
- 不把跨用户数据用作 retrieval 上下文
- 不读取用户没主动喂进来的素材

---

## 10. 成本与商业模型（前置思考）

### 10.1 MVP 阶段：BYOK + 免费

- 用户用自己的 key，平台不承担 token 成本
- 平台只承担：托管（Vercel ≈ $20/月起）、Supabase（$25/月起）、监控
- 每用户边际成本 < ¥1/月

### 10.2 V2 起：订阅 + 平台 key

- 免费档：BYOK 不变；上限 N 个 source 页 / 月
- Pro 档：平台 key + 月度 token 包 + 无限页 + 高级模型
- 假设 ¥39/月，token 成本控制在 ¥10 内即可健康

### 10.3 单次归档成本估算

| 项 | tokens | 模型 | 估算成本 |
|---|---|---|---|
| 抽取 | ~3000 in + 800 out | DeepSeek-Chat | ¥0.005 |
| 改写 5 个页 | ~15000 in + 5000 out | Claude Haiku | ¥0.06 |
| 更新 Index | ~2000 in + 500 out | DeepSeek-Chat | ¥0.003 |
| **合计** | | | **≈ ¥0.07 / 次归档** |

> 一个轻度用户每月归档 20 次，月成本 ≈ ¥1.4。Pro 订阅完全 cover 得住。

---

## 11. 路线图（MVP → V2，~12 周）

| 阶段 | 周次 | 交付物 | 验收 |
|---|---|---|---|
| **P0 地基** | W1–W2 | 项目脚手架、Auth、基础聊天 UI、单 LLM provider | 能聊天、能登录 |
| **P1 知识库骨架** | W3–W5 | 数据模型、Onboarding、初始分类生成、Wiki 浏览 UI | 新用户 90s 内能看到 3 个分类 + 5 张种子卡片 |
| **P2 一键归档** | W6–W8 | Ingest 管道（抽取→分类→preview→应用）、Log/Index 自动更新 | 一段对话能产生 1 个 source 页 + N 个 topic 页 + index 更新 |
| **P3 wiki 化问答** | W9–W10 | 检索（关键词+标签）、带引用回答、"存为新页"功能 | 提一个跨多页的问题，回答 ≥3 个引用 |
| **P4 多 provider + 多模态** | W11–W12 | 接入 4 家 LLM、文件/图片输入、设置中心 | 能用至少 2 家模型 + PDF + 图片输入 |
| **V1.5** | +4 周 | pgvector 检索、图谱视图、手动 lint | 检索 recall 提升、图谱可视 |
| **V2** | +8 周 | 语音、订阅与计费、自动 lint、分享 | 商业化闭环 |

### 11.1 内部里程碑（"狗食" 标准）

- **里程碑 A（W5 末）**：自己用产品归档过 10 次以上对话，wiki 看起来"像 wiki"
- **里程碑 B（W8 末）**：邀请 5 个非技术朋友试用一周，留存 ≥ 3
- **里程碑 C（W12 末）**：内测 50 人，DAU/WAU > 30%，再决定是否公开发布

---

## 12. 风险与开放问题

### 12.1 高优风险

| 风险 | 影响 | 缓解 |
|---|---|---|
| **分类准确度不达预期** | 用户不信任 → 流失 | Preview-before-apply、可改、从用户修改里学习（保存为 `user_correction` 信号） |
| **Wiki 腐烂（contradictions、stale pages）** | 越用越乱 | 早期手动 lint 入口；V2 上自动周期 lint |
| **冷启动空虚感** | onboarding 后界面太空，留存差 | 给每个建议分类预填 1 张 "stub" 卡片 + 引导式首问 |
| **多 provider 能力差异** | 切到便宜模型质量塌房 | LLMRouter 按任务路由 + 关键任务（归档）固定模型 |
| **token 成本不可控** | BYOK 用户被自己烧爆 | 客户端 + 服务端双重提示与限速 |

### 12.2 设计上未决问题（需要继续讨论）

1. **一个工作空间是否支持多 wiki？** 当前设计：一个 workspace → 多个 category。是否需要更高一层（如个人 / 工作两个独立 workspace 完全隔离）？
2. **归档是否应在每次回复后自动建议，还是只在用户点按钮时？** 自动可能更润，但也更"打扰"。我倾向 **MVP 只手动；V1.5 加"建议归档"红点**。
3. **Topic 页的粒度**：实体（"咖啡因"）还是话题（"我和咖啡因的关系"）？建议两者都允许，由 LLM 在 schema 里有判定准则。
4. **是否暴露原始 markdown 编辑？** 倾向：默认 block-based 编辑器，开发者模式下可看 raw md。
5. **是否做"导入现有素材"功能？** 如把 Notion / Obsidian / Apple Notes 一次性导入。MVP 不做，但要给数据模型留扩展。
6. **多语言**：中英混合内容是常态，AI 生成的页用什么语言？建议：跟随 source 主导语言，用户在设置里可强制目标语言。

---

## 13. 设计原则（贯穿全程）

1. **中文优先 + AI 友好**：所有用户可见字段中文为主；进入 LLM prompt 的"标签性"字段同时存英文 ai_key。两者由系统在背后桥接，用户全程无感。
2. **可预览、可撤销**：任何 AI 对 wiki 的写入操作，用户至少能在 24 小时内一键回滚（page_revisions 表的作用）。
3. **诚实地引用**：回答必须带回链；没引用的话，明确标注"基于通用知识"。
4. **隐私即默认**：默认所有数据私有；任何"分享"动作必须显式确认。MVP 阶段连第三方登录都不引入，账户体系最小可控。
5. **少即是多**：先做"对话→归档→检索"这一条主链路。所有 nice-to-have 都先排到 V2。
6. **AI 是编辑，不是作者**：用户输入的原始素材永不被 AI 改写；AI 只在 wiki 层工作。

---

## 14. 下一步建议

在动手写代码前，建议先做这两件事：

1. **画 3 个关键界面的纸面/Figma 原型**：onboarding 第三步、对话+归档 preview、wiki 卡片浏览。这能暴露很多文档里看不到的 UX 问题。
2. **写 Schema v0.1（中文）**：把 §7 那 4 段实际写出来（约 800~1500 字），并用 Claude/Kimi 跑一遍"模拟归档"——直接看 prompt 跑出来的 JSON 结构是否如预期。这是最低成本的"可行性验证"。

完成这两步后，再进入 P0 地基阶段。
