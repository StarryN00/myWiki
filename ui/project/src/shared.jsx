// Shared chrome: TopBar, LeftSidebar, RightPane, KbRow, ChatRow, etc.
// Used by Screen 2 chat and Screen 4 wiki — three-pane shells.

const APP_WIDTH = 1440;
const APP_HEIGHT = 900;

// --- The frame around any desktop screen ---
const DesktopFrame = ({ children, label, hint }) => (
  <div style={{
    width: APP_WIDTH, height: APP_HEIGHT,
    background: "var(--bg)",
    border: "1px solid var(--line)",
    borderRadius: 14,
    overflow: "hidden",
    display: "flex", flexDirection: "column",
    position: "relative",
    boxShadow: "0 1px 0 rgba(255,255,255,0.02) inset",
  }}>
    {children}
    {label && (
      <div style={{
        position: "absolute", left: 16, bottom: 12,
        fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--text-4)",
        letterSpacing: "0.05em",
      }}>
        {label}{hint ? <span style={{ marginLeft: 12, color: "var(--text-3)" }}>{hint}</span> : null}
      </div>
    )}
  </div>
);

// --- Top bar ---
const TopBar = ({ title, model = "Claude", onCmdK }) => (
  <div style={{
    height: 48, flexShrink: 0,
    display: "flex", alignItems: "center",
    padding: "0 16px",
    borderBottom: "1px solid var(--line)",
    background: "var(--bg)",
    fontSize: 13, color: "var(--text-2)",
  }}>
    {/* Logo */}
    <div style={{ display: "flex", alignItems: "center", gap: 8, width: 224 }}>
      <div style={{
        width: 18, height: 18, borderRadius: 4,
        background: "var(--accent)",
        display: "grid", placeItems: "center",
        fontFamily: "var(--serif)", fontSize: 12, color: "var(--bg)", fontWeight: 600,
      }}>
        w
      </div>
      <span style={{ fontFamily: "var(--serif)", fontSize: 14, color: "var(--text)" }}>myWiki</span>
    </div>

    {/* Center: chat title */}
    <div style={{ flex: 1, display: "flex", justifyContent: "center", gap: 10, alignItems: "center" }}>
      <span style={{ color: "var(--text)", fontSize: 13 }}>{title}</span>
    </div>

    {/* Right: model + cmd-k */}
    <div style={{ width: 224, display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8 }}>
      <button style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "5px 10px",
        borderRadius: 6,
        fontSize: 12, color: "var(--text-2)",
        border: "1px solid var(--line)",
        background: "var(--bg-2)",
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: 999,
          background: "var(--accent)", display: "inline-block",
        }} />
        {model}
        <IcChevD size={11} style={{ color: "var(--text-3)" }} />
      </button>
      <button onClick={onCmdK} style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "5px 10px",
        borderRadius: 6,
        fontSize: 12, color: "var(--text-3)",
        border: "1px solid var(--line)",
        background: "var(--bg-2)",
      }}>
        <IcSearch size={12} />
        <span className="mono" style={{ fontSize: 11 }}>⌘K</span>
      </button>
    </div>
  </div>
);

// --- Left sidebar (KB list + chat history) ---
const LeftSidebar = ({ activeKb = "health", activeChat = "c1", section = "chat" }) => (
  <div style={{
    width: 240, flexShrink: 0,
    borderRight: "1px solid var(--line)",
    background: "var(--bg)",
    display: "flex", flexDirection: "column",
    overflow: "hidden",
  }}>
    {/* KB list */}
    <div style={{ padding: "16px 14px 8px" }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 8,
      }}>
        <div className="section-title" style={{ margin: 0 }}>知识库</div>
        <button style={{ color: "var(--text-3)", display: "grid", placeItems: "center" }}>
          <IcPlus size={13} />
        </button>
      </div>
      <div>
        {KNOWLEDGE_BASES.map((kb) => (
          <KbRow key={kb.id} kb={kb} active={kb.id === activeKb} pulse={kb.id === activeKb && section === "chat"} />
        ))}
      </div>
    </div>

    <div style={{ height: 1, background: "var(--line)", margin: "12px 14px" }} />

    {/* Chats */}
    <div style={{ padding: "0 14px", overflow: "auto", flex: 1 }}>
      <div className="section-title" style={{ marginBottom: 6 }}>最近对话</div>
      {RECENT_CHATS.map((c) => (
        <div key={c.id} style={{
          padding: "8px 8px",
          borderLeft: c.id === activeChat ? "2px solid var(--accent)" : "2px solid transparent",
          marginLeft: -2,
          background: c.id === activeChat ? "var(--accent-soft)" : "transparent",
          borderRadius: "0 6px 6px 0",
          cursor: "pointer",
          transition: "background 160ms ease-out",
        }}>
          <div style={{
            fontSize: 12.5,
            color: c.id === activeChat ? "var(--text)" : "var(--text-2)",
            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
          }}>{c.title}</div>
          <div style={{ fontSize: 11, color: "var(--text-4)", marginTop: 2 }}>{c.time}</div>
        </div>
      ))}
    </div>

    {/* Footer user pill */}
    <div style={{
      padding: "10px 14px",
      borderTop: "1px solid var(--line)",
      display: "flex", alignItems: "center", gap: 8,
    }}>
      <div style={{
        width: 22, height: 22, borderRadius: 999,
        background: "var(--bg-3)", border: "1px solid var(--line)",
        display: "grid", placeItems: "center",
        fontFamily: "var(--serif)", fontSize: 11, color: "var(--text-2)",
      }}>林</div>
      <div style={{ fontSize: 12, color: "var(--text-2)", flex: 1 }}>林溪</div>
      <button style={{ color: "var(--text-3)" }}><IcSettings size={13} /></button>
    </div>
  </div>
);

const KbRow = ({ kb, active, pulse }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 9,
    padding: "7px 8px",
    borderLeft: active ? "2px solid var(--accent)" : "2px solid transparent",
    marginLeft: -2,
    background: active ? "var(--accent-soft)" : "transparent",
    borderRadius: "0 6px 6px 0",
    cursor: "pointer",
    fontSize: 13,
    color: active ? "var(--text)" : "var(--text-2)",
    animation: pulse ? "heart-beat 600ms ease-out 1s 1" : "none",
    transformOrigin: "center",
  }}>
    <span style={{ fontSize: 14, lineHeight: 1 }}>{kb.emoji}</span>
    <span style={{ flex: 1 }}>{kb.name}</span>
    <span style={{ fontSize: 10.5, color: "var(--text-4)", fontFamily: "var(--mono)" }}>{kb.cards}</span>
  </div>
);

// --- Right pane wrapper ---
const RightPane = ({ children, width = 280 }) => (
  <div style={{
    width, flexShrink: 0,
    borderLeft: "1px solid var(--line)",
    background: "var(--bg)",
    overflow: "auto",
  }}>{children}</div>
);

// --- A small reusable cited-card row used in chat right pane ---
const CitedCard = ({ card }) => (
  <div style={{
    border: "1px solid var(--line)",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    cursor: "pointer",
    transition: "border-color 160ms ease-out",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
      <span style={{
        fontFamily: "var(--inter)", fontSize: 10, color: "var(--accent)",
        width: 14, height: 14, borderRadius: 999,
        border: "1px solid var(--accent-line)",
        display: "grid", placeItems: "center", lineHeight: 1,
      }}>{card.num}</span>
      <span style={{ fontFamily: "var(--serif)", fontSize: 14, color: "var(--text)" }}>{card.title}</span>
      <span style={{ flex: 1 }} />
      <span className="chip">{card.emoji} {card.kb}</span>
    </div>
    <div style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.6 }}>{card.summary}</div>
  </div>
);

// Subtle background curves used on the onboarding screen
const BgCurves = () => (
  <svg className="bg-curves" viewBox="0 0 1440 900" preserveAspectRatio="none">
    <defs>
      <linearGradient id="bgc" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="var(--accent)" stopOpacity="0.10" />
        <stop offset="1" stopColor="var(--accent)" stopOpacity="0.02" />
      </linearGradient>
    </defs>
    <path d="M 280 360 C 480 280, 760 460, 1160 320" stroke="url(#bgc)" strokeWidth="1" fill="none" />
    <path d="M 220 540 C 540 460, 880 600, 1240 480" stroke="url(#bgc)" strokeWidth="1" fill="none" />
    <path d="M 360 660 C 600 580, 880 720, 1100 620" stroke="url(#bgc)" strokeWidth="1" fill="none" />
  </svg>
);

// Annotation pin — small superscript callout used to label hover/focus states
const Anno = ({ n, x, y, text, side = "right" }) => (
  <div style={{
    position: "absolute", left: x, top: y, zIndex: 20,
    display: "flex", alignItems: "center", gap: 8,
    flexDirection: side === "right" ? "row" : "row-reverse",
  }}>
    <div style={{
      width: 16, height: 16, borderRadius: 999,
      background: "var(--accent)",
      color: "var(--bg)",
      fontFamily: "var(--mono)", fontSize: 9, fontWeight: 600,
      display: "grid", placeItems: "center",
      flexShrink: 0,
    }}>{n}</div>
    <div style={{
      fontSize: 11, color: "var(--text-2)",
      fontFamily: "var(--sans)",
      maxWidth: 200, lineHeight: 1.45,
      background: "var(--bg-2)",
      border: "1px solid var(--line)",
      padding: "4px 8px",
      borderRadius: 4,
    }}>{text}</div>
  </div>
);

Object.assign(window, {
  APP_WIDTH, APP_HEIGHT,
  DesktopFrame, TopBar, LeftSidebar, KbRow, RightPane,
  CitedCard, BgCurves, Anno,
});
