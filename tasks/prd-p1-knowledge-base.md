# PRD: P1 — 知识库骨架（W3–W5）

## 介绍

在 P0 地基之上，构建知识库的核心数据模型和 UI：Onboarding 三步引导（含 AI 推荐初始分类）、知识库列表与卡片树、Wiki 卡片浏览界面。本阶段结束后，新用户可在 90 秒内完成 onboarding 并看到个人化的知识库结构。

**验收标准（里程碑）**：新用户 90s 内能看到 3 个分类 + 对应卡片树；知识库浏览界面可正常展示卡片内容。

---

## 目标

- 实现完整三步 Onboarding 流程，AI 自动推荐初始知识库
- 中英双字段设计贯穿数据模型（`name` 中文 + `ai_key` 英文，用户无感知）
- 实现左侧栏知识库列表 + 卡片树（替换 P0 占位内容）
- 实现 Wiki 卡片浏览界面（Screen 4）：中栏卡片正文、右栏反向链接
- 对话与知识库关联（对话可指定所属知识库）

---

## 用户故事

### US-001: 数据模型 — 知识库与卡片表
**描述**：作为开发者，我需要 categories、pages、tags、page_links 表存储知识库数据。

**验收标准**：
- [ ] 创建 `categories` 表：`id uuid PK`、`workspace_id uuid FK`、`name TEXT NOT NULL`（中文）、`ai_key TEXT NOT NULL`（英文，snake_case）、`description TEXT`、`icon TEXT`（emoji）、`sort_order INT DEFAULT 0`、`archived_at TIMESTAMP NULL`、`created_at`；UNIQUE(workspace_id, ai_key)
- [ ] 创建 `tags` 表：`id uuid PK`、`workspace_id uuid FK`、`name TEXT NOT NULL`、`ai_key TEXT NOT NULL`；UNIQUE(workspace_id, ai_key)
- [ ] 创建 `page_tags` 表：`page_id uuid FK`、`tag_id uuid FK`；PK(page_id, tag_id)
- [ ] 创建 `pages` 表：`id uuid PK`、`workspace_id uuid FK`、`category_id uuid FK`、`type TEXT CHECK(type IN ('source','topic','synthesis','index'))`、`ai_key TEXT NULL`（topic/synthesis 用）、`title TEXT NOT NULL`（中文）、`summary TEXT`、`content_md TEXT DEFAULT ''`、`source_conversation_id uuid NULL FK conversations.id`、`confidence FLOAT DEFAULT 1.0`、`created_at`、`updated_at`；UNIQUE(workspace_id, ai_key) WHERE ai_key IS NOT NULL
- [ ] 创建 `page_links` 表：`from_page_id uuid FK`、`to_page_id uuid FK`、`kind TEXT CHECK(kind IN ('mentions','part_of','contradicts','supersedes'))`；PK(from_page_id, to_page_id, kind)
- [ ] 创建 `page_revisions` 表：`id uuid PK`、`page_id uuid FK`、`content_md TEXT`、`edited_by TEXT CHECK(edited_by IN ('llm','user'))`、`created_at`
- [ ] 所有表开启 Supabase RLS，策略：`workspace_id` 必须属于当前登录用户的 workspace
- [ ] 在 `conversations` 表增加 `primary_category_id uuid NULL FK categories.id` 字段
- [ ] Typecheck 通过

### US-002: ai_key 自动生成服务
**描述**：作为开发者，我需要一个服务，当用户创建中文知识库/标签时，AI 在后台静默生成对应英文 ai_key。

**验收标准**：
- [ ] 创建 Server Action `generateAiKey(chineseName: string, existingKeys: string[]): Promise<string>`
- [ ] 调用 DeepSeek-Chat（或 Claude Haiku）生成 snake_case 英文 key，≤24 字符，语义贴近
- [ ] 如果生成的 key 已在 `existingKeys` 中，自动加 `_2`、`_3` 后缀直到唯一
- [ ] 调用失败时 fallback：将中文拼音化（仅作兜底，不作主逻辑）
- [ ] 单元测试：传入"深度睡眠"，返回类似 `deep_sleep` 的 key
- [ ] Typecheck 通过

### US-003: Onboarding Step 1 — 自我介绍
**描述**：作为新用户，我希望通过简单的多选告诉 AI 我是谁，以便 AI 给出个性化知识库建议。

**验收标准**：
- [ ] 路由：`/onboarding`，step 1
- [ ] 布局：居中单栏，最大宽 560px，顶部进度条（3步，当前高亮第1步）
- [ ] 标题（衬线）："先让我认识一下你"
- [ ] 多选项 —— 身份（单选）："学生 / 职场人 / 研究者 / 创作者 / 家长 / 其他"
- [ ] 多选项 —— 希望整理的内容（多选）："工作笔记 / 个人成长 / 学习课程 / 兴趣爱好 / 健康 / 商业洞察"
- [ ] 底部"下一步 →"按钮，至少选择1个身份才可点击
- [ ] 选项以 chip 样式展示，选中时左侧显示 2px 强调色细线 + 背景 `var(--accent-soft)`
- [ ] Onboarding 状态存 `localStorage`（`mywiki_onboarding`），避免刷新丢失
- [ ] Typecheck 通过
- [ ] 在浏览器中验证多选交互和进度条显示正常

### US-004: Onboarding Step 2 — 开放问题
**描述**：作为新用户，我希望回答几个开放问题，帮助 AI 更好地了解我的思考习惯。

**验收标准**：
- [ ] Step 2 页面，3 个开放问题（固定文案）：
  1. "最近一个月，你最常思考的问题是什么？"
  2. "你希望这个知识库帮你解决什么痛点？"
  3. "你平时用什么工具记录想法？"（Notion / 印象笔记 / 备忘录 / 微信收藏 / 从不记录 / 其他）
- [ ] 前两题为 textarea（选填），第三题为单选 chip
- [ ] 底部"下一步 →"（无需填写即可点击，允许全部跳过）+ "← 上一步"
- [ ] 回答内容存入 `localStorage` onboarding 状态
- [ ] Typecheck 通过
- [ ] 在浏览器中验证表单交互正常

### US-005: Onboarding Step 3 — AI 推荐知识库
**描述**：作为新用户，我希望 AI 根据我的回答推荐初始知识库，我可以确认、删除或新增。

**验收标准**：
- [ ] 调用 Server Action，将 Step 1 + Step 2 答案组成 prompt，让 Claude/DeepSeek 返回 3–5 个知识库建议，每个包含：`name`（中文）、`description`（中文一句话）、`icon`（emoji）；ai_key 由 `generateAiKey` 服务生成
- [ ] 页面布局：顶部引导文字"根据你刚才的回答，我建议先帮你建这几个知识库——可以删、可以加、可以稍后再调整"（衬线体）
- [ ] 3–5 张分类卡片，平铺排列：大号 emoji（40px）+ 中文名（衬线 18px）+ 一句话描述（无衬线 13px，淡灰）
- [ ] 每张卡片右上角有淡灰 ✕ 按钮（hover 显现），点击删除该卡片（至少保留 1 张）
- [ ] 底部"+ 自己加一个"按钮：点击出现输入框，用户输入中文名，失焦后调用 `generateAiKey` 静默生成 ai_key，用户看不到 ai_key
- [ ] 右下角主 CTA："进入工作空间 →"（强调色填充按钮）
- [ ] 点击"进入工作空间"后：批量创建 categories 记录（含 ai_key）+ 为每个分类创建一张 stub index 页（type: 'index', title: `${分类名}目录`）+ 标记用户 onboarding 完成（`user_settings` 更新 `onboarding_completed_at`）+ 跳转 `/`
- [ ] 加载 AI 推荐时显示骨架屏 + 文案"正在为你生成知识库建议..."
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：推荐卡片显示、删除、新增、进入工作空间全流程

### US-006: 左侧栏 — 知识库列表
**描述**：作为用户，我希望左侧栏显示我的知识库列表，可以展开查看卡片，并切换选中状态。

**验收标准**：
- [ ] 替换 P0 占位内容，从数据库加载当前用户的 `categories` 列表
- [ ] 每个知识库行：emoji + 中文名，选中时左侧 2px `var(--accent)` 细线 + 背景 `var(--bg-3)`
- [ ] 知识库行可点击展开/折叠，展开后显示该分类下的卡片列表（只显示 type='topic'/'synthesis'，最多 10 条，超出显示"查看全部"）
- [ ] 卡片行缩进 16px，显示卡片标题（14px，淡灰）
- [ ] 左栏底部有"+ 新建知识库"按钮（inline 点击出现输入框）
- [ ] 左栏上方有"+ 新建对话"按钮（图标 + 文字）
- [ ] 左栏底部分隔线下方：对话历史列表（最近 5 条，显示标题 + 相对时间）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证展开/折叠和选中状态

### US-007: Wiki 卡片浏览 — 中栏
**描述**：作为用户，我希望点击左栏的卡片后，中栏展示卡片的完整内容。

**验收标准**：
- [ ] 路由：`/wiki/[pageId]`，或通过状态管理在主布局中切换中栏内容
- [ ] 中栏顶部 meta 行：所属知识库 chip + 卡片类型标签（"来源"/"主题"/"总览"/"目录"）+ 最近更新相对时间 + 被引用数
- [ ] 卡片标题：衬线体 24–28px
- [ ] 卡片摘要（summary）：衬线斜体 15px，淡灰，标题下方
- [ ] 卡片正文（content_md）：Markdown 渲染，无衬线 15px，行高 1.75
- [ ] Markdown 内使用 `[[ai_key]]` 语法的互链，渲染为极细下划线 + 同色文字（不用蓝色超链接），悬停显示卡片标题 tooltip
- [ ] 若卡片为空，显示空状态："这张卡片还没有内容"（淡灰居中）
- [ ] 使用 `react-markdown` 或 `unified/remark` 渲染 Markdown
- [ ] Typecheck 通过
- [ ] 在浏览器中验证卡片内容正确渲染，互链悬停 tooltip 显示

### US-008: Wiki 卡片浏览 — 右栏反向链接
**描述**：作为用户，我希望右栏显示引用了当前卡片的其他卡片和对话，以便发现知识关联。

**验收标准**：
- [ ] 替换 P0 右栏占位内容（仅在 Wiki 浏览模式下）
- [ ] "反向链接"分组：查询 `page_links` 表中 `to_page_id = 当前页` 的记录，显示来源卡片的标题 + 所属知识库 chip
- [ ] "提及此卡的对话"分组：查询 messages 中引用了该卡片 ai_key 的对话（暂简化：查询 `conversations` 表的 `archived_to_pages_jsonb` 包含该 page id 的记录）
- [ ] 每条反向链接可点击，切换中栏到对应卡片
- [ ] 两个分组都为空时，显示"暂无引用"（淡灰）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证反向链接列表点击跳转正常

### US-009: 对话与知识库关联
**描述**：作为用户，我希望新建对话时可以选择归属的知识库，让 AI 回答时有上下文。

**验收标准**：
- [ ] 新建对话时，顶部区域显示知识库选择器（下拉菜单，显示所有 categories）
- [ ] 对话关联知识库后，`conversations.primary_category_id` 更新
- [ ] 中栏顶部 meta 行显示所属知识库 chip（点击可更换）
- [ ] 未关联知识库时显示"未分类" chip
- [ ] 系统 prompt 注入：当对话关联了知识库时，将该知识库的 index 页内容作为上下文前置到 system message（内容截断至 2000 tokens）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：关联知识库后 AI 回答中能引用已有知识（若知识库有内容）

---

## 功能需求

- FR-1：所有用户可见的知识库名、卡片标题、描述均为中文；ai_key 仅在数据库、URL、LLM prompt 中使用，界面不显示
- FR-2：ai_key 格式：snake_case，≤24 字符，同 workspace 内唯一
- FR-3：Onboarding 完成时间 < 90 秒（目标，通过 AI 推荐减少用户手动输入）
- FR-4：知识库分类的 index 页在创建分类时自动生成（空内容即可）
- FR-5：卡片正文支持 Markdown 渲染；互链语法 `[[ai_key]]` 渲染为非蓝色细下划线链接
- FR-6：RLS 策略确保用户只能访问自己 workspace 的数据

---

## 非目标（本阶段不做）

- ❌ 归档功能（P2）
- ❌ 手动编辑卡片内容（P3+）
- ❌ 图谱视图（V1.5）
- ❌ 全文搜索（P3）
- ❌ 卡片类型为 source 的写入（P2 归档后才产生）
- ❌ pgvector 检索（V1.5）
- ❌ Onboarding 的"记住"分析（暂不做个性化推荐优化）

---

## 设计参考

- Onboarding Screen 1 原型：`ui/project/src/screen1-onboarding.jsx`
- Wiki 卡片浏览原型：`ui/project/src/screen4-wiki.jsx`
- 卡片展示风格：标题衬线大字，正文无衬线，右栏反向链接；参考原型实现，允许工程简化
- 知识库示例：健康 💪（health）/ AI 工程 🧠（ai_engineering）/ 阅读笔记 📖（reading_notes）/ 创业思考 🚀（startup_thinking）

---

## 技术约束

- ai_key 生成调用小模型（DeepSeek-Chat），不用 Claude，控制成本
- Onboarding AI 推荐知识库调用同一个 Server Action，失败时提供 fallback 默认推荐（健康 / 工作 / 学习）
- Markdown 渲染库：`react-markdown` + `remark-gfm`（轻量，够用）
- 卡片浏览路由建议：通过 URL params（`?view=wiki&pageId=xxx`）在主布局内切换，避免整页跳转丢失 layout 状态

---

## 成功指标

- 新用户完成 onboarding（三步）耗时中位数 < 90 秒
- 知识库列表、卡片树、卡片正文正确加载无报错
- 反向链接正确展示

---

## 开放问题

- Onboarding 完成状态用 `user_settings.onboarding_completed_at` 记录，还是单独加 `onboarding_step INT` 字段支持断点续传？建议：加 `onboarding_step` 字段，支持刷新后继续
- 左侧栏对话历史和知识库列表如何分区？建议：知识库在上（主要），对话历史在下（折叠默认展开 5 条）
