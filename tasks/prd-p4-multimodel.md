# PRD: P4 — 多 Provider + 多模态 + 设置中心（W11–W12）

## 介绍

完成 MVP 最后一块：接入 4 家 LLM（Kimi / Claude / DeepSeek / MiniMax）、支持文件（PDF/DOCX/MD/TXT）和图片输入、实现 BYOK（用户自带 API key）设置中心。本阶段后，产品具备完整的多模型选择能力和多模态输入。

**验收标准（里程碑）**：能用至少 2 家模型聊天 + 能上传 PDF + 图片并归档入 wiki。

---

## 目标

- 接入 Kimi、Claude、DeepSeek、MiniMax 四家 LLM（通过 Vercel AI SDK LLMRouter）
- 实现对话中的模型切换（顶部 / 输入框旁选择器）
- 支持文件附件（PDF/DOCX/MD/TXT）上传与解析
- 支持图片上传（透传给支持 Vision 的模型）
- 实现设置中心：BYOK API key 管理、默认模型选择、用户资料
- 实现数据导出（全部 wiki 打包为 zip of markdown）

---

## 用户故事

### US-001: LLMRouter — 多 Provider 抽象层
**描述**：作为开发者，我需要一个统一的 LLMRouter，按任务类型路由到合适的 LLM provider。

**验收标准**：
- [ ] 创建 `lib/llm-router.ts`，导出 `getModel(task: LLMTask, userSettings: UserSettings): LanguageModel`
- [ ] `LLMTask` 类型：`{ kind: 'chat' | 'extract' | 'classify' | 'summarize' | 'rewrite_page', budget: 'cheap' | 'balanced' | 'best', needsVision?: boolean }`
- [ ] 默认路由策略：
  - `chat + best`：用户选择的模型（从 `userSettings.default_model`）
  - `extract / classify + cheap`：DeepSeek-Chat（若用户配了 DeepSeek key）；否则 fallback Claude Haiku
  - `rewrite_page + balanced`：Claude Haiku；否则 fallback 用户默认模型
  - `needsVision: true`：优先 Claude 或 Kimi（检查对应 key 是否存在）
- [ ] 若对应 provider 的 API key 未配置，自动 fallback 到下一个可用 provider，并在 console 打 warn
- [ ] 支持的 provider：`anthropic`（Claude）、`openai-compatible`（DeepSeek、Kimi、MiniMax，使用 `@ai-sdk/openai-compatible`）
- [ ] Typecheck 通过

### US-002: Kimi 和 DeepSeek provider 接入
**描述**：作为用户，我希望能使用 Kimi 和 DeepSeek 进行对话。

**验收标准**：
- [ ] 安装 `@ai-sdk/openai-compatible`（Vercel AI SDK 兼容 OpenAI 格式的 provider）
- [ ] 创建 Kimi provider 配置：base URL `https://api.moonshot.cn/v1`，model `moonshot-v1-32k`
- [ ] 创建 DeepSeek provider 配置：base URL `https://api.deepseek.com/v1`，model `deepseek-chat`
- [ ] 创建 MiniMax provider 配置：base URL `https://api.minimax.chat/v1`，model `abab6.5s-chat`
- [ ] 修改 `/api/chat`：使用 `LLMRouter.getModel` 获取模型实例，不再硬编码 Claude
- [ ] 环境变量：`KIMI_API_KEY`、`DEEPSEEK_API_KEY`、`MINIMAX_API_KEY` 新增到 `.env.local.example`
- [ ] Typecheck 通过

### US-003: 对话模型切换器
**描述**：作为用户，我希望在对话中随时切换使用的 LLM，无需退出对话。

**验收标准**：
- [ ] 输入框右侧"模型名"文字改为可点击的下拉选择器
- [ ] 下拉菜单选项（仅显示用户已配置 API key 的 provider）：
  - Claude（Anthropic）
  - Kimi（月之暗面）
  - DeepSeek
  - MiniMax
- [ ] 未配置任何模型时，下拉菜单底部显示"前往设置配置 API Key →"
- [ ] 选中模型后，`conversations.model` 更新，后续消息使用新模型（不影响历史消息）
- [ ] 顶部栏右侧也显示当前模型名（文字，跟随变化）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：切换模型后，AI 回复使用新模型（可在 network 请求中确认）

### US-004: 文件附件上传 + 解析
**描述**：作为用户，我希望能在对话中上传 PDF/DOCX/MD/TXT 文件，AI 能读取文件内容回答。

**验收标准**：
- [ ] 输入框左侧添加附件图标按钮，点击唤起文件选择器，支持 `.pdf .docx .doc .md .txt`
- [ ] 文件上传：先上传到 Supabase Storage（bucket：`attachments`），路径：`{workspaceId}/{conversationId}/{filename}`
- [ ] 服务端文件解析（Route Handler）：
  - PDF：使用 `unpdf` 提取文本
  - DOCX：使用 `mammoth` 提取纯文本
  - MD / TXT：直接读取文本内容
- [ ] 解析后文本截断至 40000 字符（约 30k tokens，避免超出上下文），超出显示 toast 提示"文件内容较长，已截取前部分"
- [ ] 文件解析结果存入 `attachments` 表（`id`、`conversation_id`、`kind: 'file'`、`storage_path`、`parsed_text`、`created_at`）
- [ ] 发送消息时，将 `parsed_text` 作为 user message 的附加上下文（格式：`\n\n---\n文件内容（{filename}）:\n{parsed_text}`）
- [ ] 消息气泡内显示文件名 chip（📄 + 文件名，淡灰背景）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：上传 PDF，发送消息，AI 能回答 PDF 内容相关问题

### US-005: 图片上传 + Vision 支持
**描述**：作为用户，我希望能在对话中发送图片，AI 能理解图片内容。

**验收标准**：
- [ ] 输入框左侧图片图标按钮，支持上传 `.jpg .jpeg .png .webp .gif`，文件大小限制 10MB
- [ ] 图片上传到 Supabase Storage（bucket：`attachments`），获取公开 URL
- [ ] 消息中预览：发送前在输入框上方显示图片缩略图（80×80px，圆角 8px），可删除
- [ ] 发送时：若当前模型支持 Vision（Claude/Kimi/MiniMax），将图片 URL 作为消息 content 的 `image` part 传给 AI SDK
- [ ] 若当前模型不支持 Vision（如 DeepSeek-Chat）：自动切换到 Claude Haiku 做一次 vision → 文字描述，再将描述作为文本上下文给原模型（回退路径，user 不感知）
- [ ] 消息气泡内显示图片缩略图（120px 宽，点击查看大图）
- [ ] 存入 `attachments` 表（`kind: 'image'`）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：上传图片，发送，AI 能描述图片内容

### US-006: 设置中心 — BYOK API Key 管理
**描述**：作为用户，我希望在设置中心配置自己的 LLM API key（BYOK），不依赖平台提供的 key。

**验收标准**：
- [ ] 路由：`/settings`，顶部栏右侧设置图标可进入
- [ ] 设置页布局：左侧二级导航（API Keys / 账户 / 偏好）
- [ ] "API Keys"面板：
  - 每个 provider 一行（Claude / Kimi / DeepSeek / MiniMax），每行：provider 名 + API Key 输入框（密码类型）+ 保存按钮
  - 已配置的 key 显示为 `sk-...xxxx`（只显示后 4 位）+ "清除"按钮
  - 点击"保存"：加密后存入 `user_settings.byok_keys_jsonb`（服务端加密，使用 Supabase Vault 或 AES-256，密钥从 env 读取；**绝不明文存储或返回前端**）
  - 保存成功 toast："API Key 已保存"
- [ ] "默认模型"面板：下拉选择 chat / extract / rewrite 各任务的默认 provider
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：输入 API key，保存后显示脱敏格式

### US-007: 设置中心 — 账户与偏好
**描述**：作为用户，我希望能修改显示名称，并管理账户安全设置。

**验收标准**：
- [ ] "账户"面板：
  - 显示当前 username（不可改）和 display_name（可改，最多 30 字）
  - 邮箱显示（如已绑定），"修改邮箱"跳转到邮箱修改流程（暂 stub，点击 toast"功能即将上线"）
  - "修改密码"：旧密码 + 新密码 + 确认新密码表单
  - "删除工作空间"：危险操作区，点击弹出确认 Modal（需要输入"确认删除"文字），30 天软删除（`archived_at` 更新）
- [ ] "偏好"面板：
  - 界面语言：仅简体中文（当前版本固定，选项灰显）
  - 默认归档确认：开关"归档前是否显示 Preview"（默认开启，MVP 不支持关闭此选项，开关灰显）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：修改 display_name 后主界面顶部（若有显示）更新

### US-008: 数据导出（Wiki 打包下载）
**描述**：作为用户，我希望能把整个 wiki 导出为 Markdown 文件压缩包，掌控自己的数据。

**验收标准**：
- [ ] 设置页"账户"面板底部有"导出我的全部 Wiki"按钮
- [ ] 点击后调用 Server Action `exportWiki(workspaceId)`:
  - 查询该 workspace 下所有 categories 和 pages
  - 按 category 建文件夹，每张 page 生成一个 `.md` 文件，文件名为 `{page.ai_key || slugify(page.title)}.md`，内容为带 frontmatter 的 markdown（包含 title、type、created_at、tags）
  - 使用 `jszip` 打包为 `.zip`
  - 通过 Response 流返回，触发浏览器下载，文件名 `mywiki-export-{date}.zip`
- [ ] 导出过程中按钮显示 loading 状态，完成后恢复
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：点击导出，浏览器下载 zip 文件，解压后目录结构正确

---

## 功能需求

- FR-1：BYOK API key 服务端加密存储，永不明文出现在前端响应中
- FR-2：LLMRouter 在目标 provider key 不可用时自动 fallback，不向用户报错（仅 console warn）
- FR-3：文件解析在服务端完成，前端只收发 URL 和解析状态
- FR-4：Vision 不支持的模型自动走 vision → 文字的 fallback 路径，用户无感知
- FR-5：文件大小限制：附件 20MB，图片 10MB
- FR-6：每个 provider 的 API key 单独存储，用户可分别清除
- FR-7：导出的 zip 中每个 markdown 文件带 YAML frontmatter，便于导入其他工具（Obsidian、Notion）

---

## 非目标（本阶段不做）

- ❌ 语音输入（V2）
- ❌ OCR 图片 PDF（V2）
- ❌ 统一计费 / 订阅体系（V2）
- ❌ 团队协作 / 多人共享（V2）
- ❌ 浏览器插件 / 原生 App（V2）
- ❌ 导入 Notion / Obsidian 数据（V2）

---

## 设计参考

- 模型切换器参考：`ui/project/src/screen2-chat.jsx`（输入框右侧模型名区域）
- 设置中心无专属原型，参考 Linear/Raycast 设置页风格：左导航 + 右内容区，简洁分组
- 文件 chip 样式：参考输入框区域的简洁 chip 风格（📄 文件名）

---

## 技术约束

- Vercel AI SDK：`@ai-sdk/anthropic` 已有，新增 `@ai-sdk/openai-compatible` 兼容 Kimi/DeepSeek/MiniMax
- 文件解析：`unpdf`（PDF）、`mammoth`（DOCX），均在 Node.js Route Handler 中运行
- 文件打包导出：`jszip` 包
- API key 加密：使用 Node.js `crypto`（AES-256-GCM），密钥来自环境变量 `ENCRYPTION_KEY`（32字节随机串）；Supabase Vault 作为 V1.5 升级目标
- Supabase Storage bucket `attachments`：私有 bucket，通过 signed URL 访问（有效期 1h）

---

## 成功指标

- 可用至少 2 家 LLM 进行对话（验证：切换模型后回复正常）
- 上传 PDF 后，AI 能回答 PDF 内容相关问题
- 上传图片后，AI 能描述图片内容
- 导出 zip 文件结构正确（每个分类一个文件夹）

---

## 开放问题

- MiniMax 的 OpenAI 兼容 API 目前文档版本较多，需要在实现时验证具体 base URL 和认证方式；若兼容性差则可以暂缓 MiniMax，优先保证 Claude + Kimi + DeepSeek 三家
- BYOK 场景下，用户用自己的 key 消耗的 token 不由平台控制，是否需要在 UI 层做消耗量展示？建议：MVP 不做，V2 再加
