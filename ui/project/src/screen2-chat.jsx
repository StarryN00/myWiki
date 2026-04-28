// Screen 2 — Desktop chat (the centerpiece)
// Three-pane: LeftSidebar / chat thread / RightPane

const Screen2Chat = ({ archiveHot = true, showAnnotations = false }) => {
  return (
    <DesktopFrame label="Screen 2 — 对话主界面" hint="桌面 1440 × 900 · 暗色">
      <TopBar title={CHAT.title} model="Claude" />
      <div style={{ flex: 1, display: "flex", overflow: "hidden", position: "relative" }}>
        <LeftSidebar activeKb="health" activeChat="c1" section="chat" />

        {/* Center thread */}
        <div style={{
          flex: 1, display: "flex", flexDirection: "column",
          background: "var(--bg-2)",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Top meta line */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 32px",
            borderBottom: "1px solid var(--line)",
            background: "var(--bg-2)",
          }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span className="chip">💪 健康</span>
              <span style={{ fontSize: 11, color: "var(--text-4)" }}>·</span>
              <span style={{ fontSize: 11.5, color: "var(--text-3)" }}>3 条消息 · 引用 2 张卡</span>
            </div>
            {/* Archive button — saturates as conversation grows */}
            <button id="archive-btn" data-hot={archiveHot} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "5px 11px",
              borderRadius: 6,
              fontSize: 12,
              border: "1px solid",
              borderColor: archiveHot ? "var(--accent-line)" : "var(--line)",
              color: archiveHot ? "var(--accent)" : "var(--text-4)",
              background: archiveHot ? "var(--accent-soft)" : "transparent",
              transition: "all 1400ms ease-out",
            }}>
              <IcArchive size={13} />
              <span>归档这次对话</span>
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflow: "auto", padding: "32px 32px 16px" }}>
            <div style={{ maxWidth: 720, margin: "0 auto" }}>
              {CHAT.messages.map((m, i) => (
                <ChatMessage key={i} msg={m} />
              ))}
            </div>
          </div>

          {/* Input */}
          <ChatInput />
        </div>

        <RightPane>
          <div style={{ padding: "20px 18px" }}>
            <div className="section-title">本次对话用到的卡片</div>
            {CHAT_CITED_CARDS.map((c) => <CitedCard key={c.id} card={c} />)}

            <div style={{ height: 1, background: "var(--line)", margin: "20px 0 16px" }} />

            <div className="section-title">将影响</div>
            <div style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 0" }}>
                <IcPlus size={11} style={{ color: "var(--accent)" }} />
                <span>新建主题卡 ·「深度睡眠」</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 0" }}>
                <IcPlus size={11} style={{ color: "var(--accent)" }} />
                <span>新建主题卡 ·「咖啡因代谢」</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 0" }}>
                <IcEdit size={11} style={{ color: "var(--text-3)" }} />
                <span>更新总览卡 ·「我的健康现状」</span>
              </div>
            </div>
          </div>
        </RightPane>

        {showAnnotations && (
          <>
            <Anno n={1} x={304} y={130} text="左栏当前态：2px 强调色细线 + 6% 强调色填充" />
            <Anno n={2} x={1080} y={70} text="对话量到阈值后，颜色 1.4s 内饱和升起" />
            <Anno n={3} x={620} y={420} text="引用：极细下划线 + ① 编号，hover 浮卡片" />
            <Anno n={4} x={304} y={210} text="AI 命中知识库时，对应行 200ms 心跳一次" />
          </>
        )}
      </div>
    </DesktopFrame>
  );
};

// --- Message renderer ---
const ChatMessage = ({ msg }) => {
  if (msg.role === "user") {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", marginBottom: 36 }}>
        <div style={{ fontSize: 15, lineHeight: 1.75, color: "var(--text)", maxWidth: 560, textAlign: "right" }}>
          {msg.text}
        </div>
        <div style={{ fontSize: 11, color: "var(--text-4)", marginTop: 6, fontFamily: "var(--mono)" }}>{msg.time}</div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", gap: 14, marginBottom: 36 }}>
      {/* identity hairline */}
      <div style={{ width: 1, background: "var(--accent)", borderRadius: 1, marginTop: 6, marginBottom: 6, opacity: 0.6 }} />
      <div style={{ flex: 1, fontSize: 15, lineHeight: 1.85, color: "var(--text)" }}>
        {msg.blocks.map((b, i) => {
          if (b.kind === "p") return <p key={i} style={{ margin: "0 0 14px" }}>{b.text}</p>;
          if (b.kind === "list") return (
            <ol key={i} style={{ margin: "0 0 14px", paddingLeft: 20 }}>
              {b.items.map((it, j) => (
                <li key={j} style={{ marginBottom: 8, paddingLeft: 4 }}>
                  <span style={{ color: "var(--text)" }}>
                    <span className="cite">{it.lead}</span>
                    {it.cite && <sup className="cite-num">{it.cite === 1 ? "①" : "②"}</sup>}
                    {" "}
                  </span>
                  <span style={{ color: "var(--text-2)" }}>{it.body}</span>
                </li>
              ))}
            </ol>
          );
          return null;
        })}
        <div style={{ fontSize: 11, color: "var(--text-4)", marginTop: 8, fontFamily: "var(--mono)" }}>{msg.time}</div>
      </div>
    </div>
  );
};

// --- Input ---
const ChatInput = () => (
  <div style={{ padding: "12px 32px 20px" }}>
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      <div style={{
        background: "var(--bg)",
        border: "1px solid var(--line-strong)",
        borderRadius: 12,
        padding: "12px 14px",
        display: "flex", flexDirection: "column",
        boxShadow: "0 0 0 4px rgba(200,148,90,0.04)",
      }}>
        <div style={{
          fontSize: 14, color: "var(--text-3)",
          minHeight: 40, lineHeight: 1.6,
        }}>
          继续问 AI…
        </div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 8, gap: 8 }}>
          <button style={{ color: "var(--text-3)", padding: 6, borderRadius: 6 }}><IcAttach size={15} /></button>
          <button style={{ color: "var(--text-3)", padding: 6, borderRadius: 6 }}><IcImage size={15} /></button>
          <button style={{
            display: "flex", alignItems: "center", gap: 5,
            color: "var(--text-2)",
            fontSize: 11.5,
            padding: "5px 8px",
            border: "1px solid var(--line)",
            borderRadius: 6,
          }}>
            <span style={{ width: 5, height: 5, borderRadius: 999, background: "var(--accent)" }} />
            Claude
            <IcChevD size={10} style={{ color: "var(--text-3)" }} />
          </button>
          <span style={{ flex: 1 }} />
          <span style={{ fontSize: 10.5, color: "var(--text-4)", fontFamily: "var(--mono)" }}>⏎ 发送</span>
          <button style={{
            width: 28, height: 28,
            borderRadius: 6,
            background: "var(--accent)",
            color: "var(--bg)",
            display: "grid", placeItems: "center",
          }}><IcCornerDown size={13} /></button>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { Screen2Chat });
