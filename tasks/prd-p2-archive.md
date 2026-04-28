# PRD: P2 — 一键归档（W6–W8）

## 介绍

实现 myWiki 的核心产品时刻：用户点击"归档"按钮后，AI 自动提取对话要点、建议分类、生成/更新卡片，用户在 Preview 中确认后批量写入 wiki。本阶段是产品从"聊天工具"变成"知识积累工具"的关键跨越。

**验收标准（里程碑）**：一段对话能产生 1 个 source 页 + N 个 topic 页 + 对应知识库 index 更新。

---

## 目标

- 实现完整归档管道（抽取 → 分类 → Preview → 写入）
- 实现归档 Preview UI（桌面右侧 Drawer，移动端 Bottom Sheet）
- 归档按钮"饱和度渐变"行为（对话消息数少时淡灰，多时变强调色）
- 归档后 toast 提示 + 24h 内可撤销
- 维护 index 页和 log 条目自动更新

---

## 用户故事

### US-001: ingest_jobs 表 + 归档状态机
**描述**：作为开发者，我需要 ingest_jobs 表来追踪归档任务的状态，支持失败重试。

**验收标准**：
- [ ] 创建 `ingest_jobs` 表：`id uuid PK`、`conversation_id uuid FK`、`workspace_id uuid FK`、`status TEXT CHECK(status IN ('queued','extracting','classifying','previewed','applying','done','cancelled','failed'))`、`steps_jsonb JSONB DEFAULT '{}'`（存各步中间结果）、`error TEXT NULL`、`created_at`、`finished_at TIMESTAMP NULL`
- [ ] 创建 `log_entries` 表：`id uuid PK`、`workspace_id uuid FK`、`kind TEXT CHECK(kind IN ('ingest','query','lint','manual'))`、`payload_jsonb JSONB`、`ts TIMESTAMP DEFAULT now()`
- [ ] 创建 Server Action `createIngestJob(conversationId)`: 插入 `ingest_jobs` 记录，返回 job id
- [ ] Typecheck 通过

### US-002: 归档管道 Step 1 — 对话抽取
**描述**：作为开发者，我需要从对话消息中抽取要点、涉及实体、主题标签和摘要。

**验收标准**：
- [ ] 创建 Server Action `extractConversation(jobId)`:
  - 读取对话的所有 messages
  - 调用 DeepSeek-Chat（`budget: 'cheap'`），prompt 要求返回 JSON：`{ summary: string, keyPoints: string[], entities: {name: string, type: 'concept'|'person'|'event'}[], suggestedTags: string[], suggestedCategoryAiKey: string }`
  - 将结果写入 `ingest_jobs.steps_jsonb.extract`
  - 更新 status 为 `'classifying'`
- [ ] 调用失败时更新 status 为 `'failed'` + 写入 error message
- [ ] 幂等：如果 `steps_jsonb.extract` 已存在，跳过不重复调用
- [ ] Typecheck 通过

### US-003: 归档管道 Step 2 — 分类与影响分析
**描述**：作为开发者，我需要基于抽取结果，分析本次归档会新建或更新哪些卡片。

**验收标准**：
- [ ] 创建 Server Action `classifyIngest(jobId)`:
  - 读取 `steps_jsonb.extract` 结果
  - 确定目标知识库（优先用 `suggestedCategoryAiKey`，检查该 category 是否存在；不存在则建议创建或 fallback 到"收件箱"）
  - 分析影响范围：
    - 必定新建：1 个 source 页（本次对话的归档记录）
    - 按 entities 列表：检查各实体的 ai_key 在 pages 表是否存在；存在 → 标记为"更新"，不存在 → 标记为"新建" topic 页
    - 检查目标 category 的 synthesis 页 → 标记为"更新"（若存在）
  - 将影响范围结果写入 `steps_jsonb.classify`：`{ categoryId, affectedPages: [{pageId|null, type, title, action: 'create'|'update'}] }`
  - 更新 status 为 `'previewed'`（等待用户确认）
- [ ] Typecheck 通过

### US-004: 归档按钮 — 饱和度渐变行为
**描述**：作为用户，我希望归档按钮随对话消息数增加而逐渐变成强调色，感受到"归档时机成熟"的暗示。

**验收标准**：
- [ ] 归档按钮位于中栏顶部 meta 行右侧，文字"归档这次对话"
- [ ] 按钮颜色逻辑（CSS transition，duration 1400ms ease-out）：
  - 消息数 0–2：`color: var(--text-4)`，`border-color: var(--line)`，`background: transparent`（几乎隐形）
  - 消息数 3–5：`color: var(--text-3)`，`border-color: var(--line)`
  - 消息数 ≥ 6：`color: var(--accent)`，`border-color: var(--accent-line)`，`background: var(--accent-soft)`（完全点亮）
- [ ] 颜色变化通过 CSS 变量动态切换（不是用 JS 直接改 style），transition 使颜色渐变而非跳变
- [ ] 消息数实时更新（每次收到 AI 回复后重新计算）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：发送 6 条以上消息后，归档按钮颜色变为强调色

### US-005: 归档 Preview — Drawer（桌面）
**描述**：作为用户，我希望点击"归档"按钮后从右侧滑出一个 Drawer，看到 AI 整理的归档预览，确认后才写入。

**验收标准**：
- [ ] 点击归档按钮后：调用 `createIngestJob` + `extractConversation` + `classifyIngest`；Drawer 同时从右侧滑入（`translateX` 动画，200ms ease-out），宽 450px
- [ ] Drawer 加载态：显示"正在阅读你们的对话..."骨架屏
- [ ] Drawer 内容区（加载完成后）：
  - 顶部标题："这次对话将被这样归档"（衬线 18px）
  - **第一块**：建议知识库 —— 大卡片（emoji + 名称 + 描述），右上角"换一个 →"按钮（点击后显示知识库下拉选择）
  - **第二块**：影响范围 —— 文字"本次将影响 N 张卡片"，下方迷你卡片列表，每张显示：操作符号（＋新建 / ✎ 更新）+ 卡片类型（来源/主题/总览）+ 标题
  - **第三块（折叠）**："查看 AI 写的摘要" 可展开，展开后显示 `steps_jsonb.extract.summary` 和 `keyPoints`
- [ ] Drawer 底部固定按钮区：左"让我先改改"（ghost）/ 中"取消"（text）/ 右"确认归档"（强调色填充）
- [ ] 点击"取消"或遮罩区域：更新 job status 为 `'cancelled'`，Drawer 滑出
- [ ] Typecheck 通过
- [ ] 在浏览器中验证 Drawer 打开/关闭动画，以及三块内容区正确显示

### US-006: 归档 Preview — Bottom Sheet（移动端）
**描述**：作为移动端用户，我希望归档预览以 Bottom Sheet 形式从底部弹出，占屏幕 80% 高度。

**验收标准**：
- [ ] 断点 < 768px 时，Drawer 改为 Bottom Sheet（从底部滑入，`translateY` 动画）
- [ ] Bottom Sheet 高度：80vh，顶部有 8px 拖拽把手（pill 样式）
- [ ] 内容与桌面 Drawer 一致（同一组件，通过 prop/responsive 控制方向）
- [ ] 支持下拉关闭（拖拽超过 100px 时关闭，或点击遮罩关闭）
- [ ] Typecheck 通过
- [ ] 在浏览器移动端模式中验证 Bottom Sheet 弹出/收起

### US-007: 归档管道 Step 3 — 批量写入
**描述**：作为开发者，我需要在用户确认归档后，将 AI 生成的内容批量写入 wiki 页。

**验收标准**：
- [ ] 创建 Server Action `applyIngest(jobId)`:
  - 更新 job status 为 `'applying'`
  - 新建 source 页：`type='source'`，`title` 为对话标题 + 日期，`content_md` 为 AI 生成的摘要 + 要点列表，`source_conversation_id` = 对话 id
  - 对于 `steps_jsonb.classify.affectedPages` 中标记为 `'create'` 的 topic 页：创建 page 记录，`content_md` 为 AI 对该实体的描述（简短，2–3 句话，再次调用小模型）
  - 对于标记为 `'update'` 的 topic/synthesis 页：追加新内容到 `content_md`（在末尾加分隔线 + 新内容段落），写入 `page_revisions` 记录
  - 创建 `page_links` 记录（source 页 → 各 topic 页，kind='mentions'）
  - 更新 job status 为 `'done'`，`finished_at = now()`
- [ ] 整个写入操作在 Postgres 事务中执行（通过 Supabase RPC 或多步 upsert，确保原子性）
- [ ] 写入完成后更新 `conversations.archived_to_pages_jsonb`（存 page id 列表）
- [ ] Typecheck 通过

### US-008: 归档后 Index 页自动更新
**描述**：作为开发者，我需要每次归档完成后自动更新对应知识库的 index 页，维护目录。

**验收标准**：
- [ ] 在 `applyIngest` 完成后，调用 `updateIndexPage(categoryId)`:
  - 读取该 category 下所有 pages（type 非 'index'），按 type 分组
  - 调用小模型，生成更新后的 index 页 `content_md`（格式：分组列表，每项为卡片标题 + 一句摘要）
  - Upsert index 页（type='index'）
- [ ] 写入 `log_entries` 记录（kind='ingest'，payload 包含 job id、影响页数）
- [ ] Typecheck 通过

### US-009: 归档完成 Toast + 撤销
**描述**：作为用户，我希望归档完成后看到一条简洁的 toast，并能在 24 小时内撤销。

**验收标准**：
- [ ] `applyIngest` 成功后，Drawer 滑出，顶部出现 toast：`已归档到《{知识库名}》— 查看 / 撤销`
- [ ] Toast 自动消失（5 秒），样式：背景 `var(--bg-3)`，1px 边框，最大宽 400px，居中顶部（桌面）/ 底部 Tab Bar 上方（移动端）
- [ ] 点击"查看"：切换到新建的 source 页（Wiki 卡片浏览模式）
- [ ] 点击"撤销"（仅 job 完成后 24h 内可操作）：删除本次 ingest 创建的所有 pages 记录（source 页 + 新建的 topic 页），回滚 `page_revisions` 中的更新记录（恢复上一版内容），更新 `conversations.archived_to_pages_jsonb` 为空，更新 job status 为 `'cancelled'`，显示 toast "已撤销归档"
- [ ] 撤销操作超过 24h 不可用（toast 中撤销按钮不显示，或显示但 disabled + tooltip "归档已超过 24 小时，无法撤销"）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证 toast 显示 / 点击查看 / 撤销流程

---

## 功能需求

- FR-1：归档永远需要用户看到 Preview 并显式确认，不允许静默写入 wiki
- FR-2：归档管道分步执行，每步结果存入 `ingest_jobs.steps_jsonb`，失败可从断点重试
- FR-3：归档写入操作在数据库事务中执行，保证原子性
- FR-4：归档完成后 24h 内可一键撤销，撤销操作同样是原子的
- FR-5：所有 LLM 调用：归档抽取/分类使用 DeepSeek-Chat（成本低），页面内容生成使用 Claude Haiku 或 Kimi（质量更好）
- FR-6：单次归档影响页数 cap = 20，超出按重要性截断
- FR-7：移动端 Preview 为 Bottom Sheet，桌面为右侧 Drawer，共用同一套业务逻辑组件

---

## 非目标（本阶段不做）

- ❌ "消息光斑流入卡片"动画（V1.5 的流体动画，本阶段用简单 toast 替代）
- ❌ 自动归档 / 归档建议红点（V1.5）
- ❌ 归档后自动触发 wiki lint（V2）
- ❌ 图片/文件归档（P4）
- ❌ 多步 Inngest 任务队列（MVP 阶段用 Server Action 链式调用即可，不引入额外队列服务）

---

## 设计参考

- 归档 Preview 原型：`ui/project/src/screen3-archive.jsx`
- 归档按钮饱和度变化：`ui/project/src/screen2-chat.jsx` 中 `archive-btn` 的 `data-hot` 属性样式
- 允许工程简化：卡片动画省略，交互逻辑以 Drawer/Bottom Sheet 为准

---

## 技术约束

- MVP 不引入 Inngest 等任务队列：Server Action 链式同步调用（extract → classify → return preview），用户点"确认"后再调用 apply（另一个 Server Action）
- LLM 调用使用 Vercel AI SDK `generateObject`（结构化输出）而非 `generateText`，确保返回 JSON 可靠
- Supabase 事务：通过 `supabase.rpc('apply_ingest', {...})` 创建 PL/pgSQL 存储过程来保证原子性，或使用 Supabase Edge Function

---

## 成功指标

- 完整归档流程可走通：点击归档 → Preview 显示 → 确认 → wiki 中出现新卡片
- 归档后 source 页 + topic 页在 Wiki 浏览界面可正常查看
- 撤销功能可正常回滚

---

## 开放问题

- `applyIngest` 中 topic 页的内容生成调用小模型，是在同一次请求中并发调用，还是串行？建议：并发 `Promise.all`，加 rate limit 保护（每次最多 5 个并发）
- 归档 Drawer 的"让我先改改"按钮点击后做什么？建议：关闭 Drawer，对话区高亮显示（可选）, 用户手动修改后可再次点击归档按钮重新触发
