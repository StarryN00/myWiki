# PRD: P0 — 项目地基（W1–W2）

## 介绍

搭建 myWiki 的工程基础：项目脚手架、用户认证体系、基础聊天 UI，以及接入第一个 LLM provider（Claude）。本阶段结束后，用户可以注册/登录，并与 AI 进行基本的流式对话。

**验收标准（里程碑）**：能登录、能和 Claude 聊天。

---

## 目标

- 搭建 Next.js 15 + TypeScript + Tailwind + shadcn/ui 项目骨架
- 实现邮箱 + 密码、用户名 + 密码两种注册/登录方式（不接入任何 OAuth）
- 实现桌面三栏布局壳 + 移动端响应式布局壳
- 接入 Claude（通过 Vercel AI SDK），支持流式回答
- 实现基础对话界面：创建对话、发送消息、查看 AI 流式回复

---

## 用户故事

### US-001: 项目脚手架初始化
**描述**：作为开发者，我需要一个结构清晰的项目骨架，以便后续功能开发。

**验收标准**：
- [ ] 使用 `create-next-app` 创建 Next.js 15 App Router + TypeScript 项目
- [ ] 安装并配置 Tailwind CSS v4（或 v3）
- [ ] 安装并初始化 shadcn/ui（使用 neutral 色板）
- [ ] 目录结构：`app/`（路由）、`components/`（UI 组件）、`lib/`（工具/服务）、`types/`（TypeScript 类型）
- [ ] 配置 `@/` 路径别名
- [ ] 配置 `.env.local.example`，列出所需环境变量：`NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`、`SUPABASE_SERVICE_ROLE_KEY`
- [ ] Typecheck 通过

### US-002: Supabase 项目配置 + 用户表
**描述**：作为开发者，我需要 Supabase 连接和 users 表，以便后续认证和数据存储。

**验收标准**：
- [ ] 安装 `@supabase/supabase-js` 和 `@supabase/ssr`
- [ ] 创建 `lib/supabase/client.ts`（浏览器端）和 `lib/supabase/server.ts`（服务端）
- [ ] 在 Supabase 中创建 `users` 表（字段：`id uuid PK`、`username VARCHAR UNIQUE NOT NULL`、`email VARCHAR UNIQUE NULL`、`display_name TEXT`、`email_verified_at TIMESTAMP NULL`、`created_at`）
- [ ] 在 Supabase 中创建 `workspaces` 表（字段：`id uuid PK`、`owner_id uuid FK users.id`、`name TEXT`、`created_at`）
- [ ] 在 Supabase 中创建 `user_settings` 表（字段：`user_id uuid PK FK`、`default_model TEXT DEFAULT 'claude'`、`byok_keys_jsonb JSONB DEFAULT '{}'`、`locale TEXT DEFAULT 'zh-CN'`）
- [ ] 开启 Supabase Auth，关闭第三方 OAuth provider
- [ ] Typecheck 通过

### US-003: 邮箱注册页面
**描述**：作为新用户，我希望通过邮箱 + 密码注册账号。

**验收标准**：
- [ ] 路由：`/auth/register`，默认显示邮箱注册表单
- [ ] 表单字段：邮箱、密码（最少 8 位）、确认密码
- [ ] 表单校验：邮箱格式、密码长度、两次密码一致
- [ ] 提交成功后在 `users` 表创建记录（`username` 由系统自动生成，格式 `user_${随机6位}`）、创建对应 `workspace` 记录
- [ ] 注册成功后跳转 `/onboarding`
- [ ] 错误状态：邮箱已存在时显示中文错误提示"该邮箱已被注册"
- [ ] 页面有指向"用户名注册"的切换链接
- [ ] Typecheck 通过
- [ ] 在浏览器中验证注册流程可走通

### US-004: 用户名注册页面
**描述**：作为新用户，我希望通过用户名 + 密码注册（邮箱选填）。

**验收标准**：
- [ ] 路由切换：`/auth/register?mode=username`，显示用户名注册表单
- [ ] 表单字段：用户名（3-20 位，仅字母/数字/下划线）、密码、邮箱（选填，标注"用于找回密码，建议填写"）
- [ ] 用户名唯一性校验（实时检查，输入停止 500ms 后查询，显示"✓ 可用"或"✗ 已被使用"）
- [ ] 提交成功后创建 `users` 记录（`display_name` 默认等于 `username`）
- [ ] 注册成功后跳转 `/onboarding`
- [ ] Typecheck 通过
- [ ] 在浏览器中验证注册流程可走通

### US-005: 登录页面
**描述**：作为已注册用户，我希望通过邮箱或用户名 + 密码登录。

**验收标准**：
- [ ] 路由：`/auth/login`
- [ ] 输入框 placeholder："邮箱或用户名"（兼容两种登录方式）
- [ ] 登录成功后跳转 `/`（主界面），已完成 onboarding 的用户直接进入聊天，未完成的跳转 `/onboarding`
- [ ] 错误提示："邮箱/用户名或密码不正确"（不区分是哪个错误，安全考虑）
- [ ] "忘记密码"链接跳转 `/auth/forgot-password`
- [ ] 未登录用户访问受保护路由时自动重定向到 `/auth/login`
- [ ] Typecheck 通过
- [ ] 在浏览器中验证登录流程可走通

### US-006: 路由鉴权中间件
**描述**：作为开发者，我需要中间件保护需要登录的路由。

**验收标准**：
- [ ] 创建 `middleware.ts`，使用 Supabase SSR 验证 session
- [ ] 受保护路由（`/`、`/chat/*`、`/wiki/*`、`/onboarding`）未登录时重定向 `/auth/login`
- [ ] 公开路由（`/auth/*`）已登录时访问重定向 `/`
- [ ] Typecheck 通过

### US-007: 桌面三栏布局壳
**描述**：作为用户，我需要看到产品的主布局框架（三栏结构），以便后续内容填充。

**验收标准**：
- [ ] 路由：`/`，已登录才能访问
- [ ] 顶部栏（TopBar）：左侧 logo 文字"myWiki"（衬线体）、中间当前标题占位符、右侧模型名称 + ⌘K 占位按钮；高度 48px；底部 1px 边框
- [ ] 左侧栏（LeftSidebar）：宽 240px，固定，暗色背景 `#15141A`；内容为占位文字"知识库列表"
- [ ] 中间主区域：`flex: 1`，背景略浅于左栏
- [ ] 右侧栏（RightPane）：宽 280px，固定；内容为占位文字"上下文"
- [ ] 设计 tokens（CSS 变量）定义在 `globals.css`：`--bg-1`（`#0E0E10`）、`--bg-2`（`#15141A`）、`--bg-3`（`#1D1C22`）、`--accent`（`#C8945A`）、`--accent-soft`（`rgba(200,148,90,0.1)`）、`--accent-line`（`rgba(200,148,90,0.3)`）、`--text-1`（`#F0EDE8`）、`--text-2`（`#C4BFB8`）、`--text-3`（`#8B8580`）、`--text-4`（`#5A5550`）、`--line`（`rgba(255,255,255,0.07)`）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证布局正确显示

### US-008: 移动端响应式布局壳
**描述**：作为移动端用户，我需要适合手机使用的布局（单栏 + 抽屉 + 底部 tab）。

**验收标准**：
- [ ] 断点：`< 768px` 切换到移动布局
- [ ] 移动布局：单栏全宽，左侧栏隐藏，右侧栏隐藏
- [ ] 顶部：左侧 hamburger 图标（点击滑出左侧抽屉），中间标题，右侧模型名
- [ ] 左侧抽屉（Drawer）：点击 hamburger 从左侧滑入，宽 280px，点击遮罩关闭
- [ ] 底部固定 Tab Bar：💬 对话 / 📑 卡片 / 🔍 搜索，高度 56px，三等分
- [ ] Tab Bar 上方留出安全区域（iOS safe area）
- [ ] Typecheck 通过
- [ ] 在浏览器移动端模式中验证布局正确显示

### US-009: 接入 Claude（Vercel AI SDK，流式）
**描述**：作为开发者，我需要将 Claude API 接入应用，支持流式回答。

**验收标准**：
- [ ] 安装 `ai`（Vercel AI SDK）和 `@ai-sdk/anthropic`
- [ ] 创建 Route Handler：`POST /api/chat`，接收 `{ messages, conversationId }`，调用 Claude，返回流式响应
- [ ] 使用 `streamText` 函数，模型默认 `claude-3-5-haiku-20241022`
- [ ] API key 从环境变量 `ANTHROPIC_API_KEY` 读取（服务端），不暴露给前端
- [ ] 错误处理：API 调用失败返回 500 + 中文错误信息
- [ ] Typecheck 通过

### US-010: 基础对话界面
**描述**：作为用户，我希望能在主界面与 Claude 进行对话，看到流式输出。

**验收标准**：
- [ ] 在 `conversations` 表创建记录（字段：`id`、`workspace_id`、`title TEXT DEFAULT '新对话'`、`model TEXT`、`created_at`）
- [ ] 在 `messages` 表创建记录（字段：`id`、`conversation_id`、`role ENUM('user','assistant')`、`content_md TEXT`、`created_at`）
- [ ] 中栏顶部显示：所属知识库 chip（暂为"未分类"）+ 消息计数
- [ ] 用户消息：右对齐，无气泡，纯文本，右下方灰色相对时间戳（"3 分钟前"）
- [ ] AI 消息：左对齐，左侧 2px `var(--accent)` 细线作为身份标记，流式逐字显示
- [ ] 底部输入框：圆角 12px，多行（最少 1 行，最多 6 行自动扩展），`Enter` 发送，`Shift+Enter` 换行，聚焦时加 1px `var(--accent-line)` 边框
- [ ] 输入框右侧显示模型名"Claude"（文字按钮，当前仅展示）
- [ ] 对话为空时显示空状态："和 AI 聊点什么吧"（居中，淡灰）
- [ ] Typecheck 通过
- [ ] 在浏览器中验证：能发消息，能看到流式 AI 回复

---

## 功能需求

- FR-1：项目使用 Next.js 15 App Router + TypeScript，严格模式开启
- FR-2：认证系统仅支持邮箱+密码和用户名+密码，不接入任何第三方 OAuth
- FR-3：所有受保护路由通过 Supabase SSR middleware 鉴权
- FR-4：LLM 调用仅在服务端（Route Handler / Server Action），API key 不暴露前端
- FR-5：桌面（≥768px）三栏布局，移动端（<768px）单栏 + 抽屉 + 底部 Tab
- FR-6：设计 tokens 统一定义在 CSS 变量中，组件通过变量引用颜色
- FR-7：AI 消息支持流式渲染（逐字显示）

---

## 非目标（本阶段不做）

- ❌ 知识库、卡片、归档功能（P1+）
- ❌ 多 LLM provider（P4）
- ❌ 文件/图片输入（P4）
- ❌ ⌘K 命令面板（P3）
- ❌ Onboarding 流程（P1）
- ❌ 密码找回（暂 stub，后续实现）
- ❌ BYOK API key 配置（P4）
- ❌ 任何动画效果（P2+）

---

## 设计参考

- UI 原型：`ui/project/src/shared.jsx`（设计 tokens）、`ui/project/src/screen2-chat.jsx`（对话界面）
- 颜色风格：暗色为主（`#0E0E10` / `#15141A`），强调色琥珀 `#C8945A`
- 字体：中文无衬线（系统字体栈），英文数字 Inter；衬线（思源宋体）在标题层使用
- 用户消息无气泡，AI 消息用左侧细线标识 —— 不用头像
- 允许 shadcn/ui 组件作为基础，样式上参考原型做覆盖，不要求像素级还原

---

## 技术约束

- Node.js 18+，Next.js 15 App Router
- Supabase（Postgres + Auth）托管实例
- Vercel AI SDK（`ai` 包）处理流式 LLM 调用
- 不引入 ORM（直接用 Supabase JS client），MVP 阶段够用
- 部署目标：Vercel（后续阶段配置，本阶段本地跑通即可）

---

## 成功指标

- 能完整走通：注册 → 登录 → 发一条消息 → 看到流式 AI 回复
- 桌面和移动端布局均正常渲染（无溢出/遮挡）
- TypeScript 无报错

---

## 开放问题

- 密码 hash 由 Supabase Auth 处理（bcrypt），还是在 `users` 表单独存 `password_hash`？建议：用 Supabase Auth 管理账密，`users` 表通过 `id` 关联，不自己存 hash。
- 对话标题初始为"新对话"，是否需要 P0 就实现"自动用首条消息截断作为标题"？建议：P0 固定"新对话"，P1 再做自动命名。
