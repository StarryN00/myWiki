// Screen 5 — ⌘K command palette

const Screen5CmdK = ({ slashMode = false }) => {
  return (
    <DesktopFrame label="Screen 5 — 全局搜索 · 命令面板（⌘K）" hint="居中 modal · 640px">
      {/* Underlying chat dimmed in background */}
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        <div style={{ filter: "blur(2px) brightness(0.7)", pointerEvents: "none", height: "100%" }}>
          <Screen2ChatBgPreview />
        </div>
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(0,0,0,0.35)",
        }} />

        {/* Modal */}
        <div style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: 640,
          background: slashMode ? "color-mix(in oklch, var(--bg) 95%, var(--accent))" : "var(--bg)",
          border: "1px solid var(--line-strong)",
          borderRadius: 14,
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
          overflow: "hidden",
        }}>
          {/* Search input */}
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "16px 18px",
            borderBottom: "1px solid var(--line)",
          }}>
            <IcSearch size={16} style={{ color: "var(--text-3)" }} />
            <input
              defaultValue={slashMode ? "/ 切换" : "睡眠"}
              style={{
                flex: 1,
                background: "transparent",
                border: "none", outline: "none",
                color: "var(--text)",
                fontSize: 15, fontFamily: "var(--sans)",
              }}
              placeholder="搜索卡片、对话，或输入 / 执行操作"
            />
            <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--text-4)" }}>
              {slashMode ? "OPERATION MODE" : "SEARCH"}
            </span>
          </div>

          {/* Results */}
          <div style={{ maxHeight: 460, overflow: "auto", padding: "8px 0" }}>
            {!slashMode && (
              <>
                <ResultGroup label="📑 卡片">
                  {CMDK_RESULTS.cards.map((c, i) => (
                    <CardResult key={i} c={c} active={i === 0} />
                  ))}
                </ResultGroup>

                <ResultGroup label="💬 对话">
                  {CMDK_RESULTS.chats.map((c, i) => (
                    <ChatResult key={i} c={c} />
                  ))}
                </ResultGroup>

                <ResultGroup label="📚 知识库">
                  {CMDK_RESULTS.kbs.map((k, i) => (
                    <KbResult key={i} k={k} />
                  ))}
                </ResultGroup>
              </>
            )}

            <ResultGroup label="⚡ 快捷操作">
              {CMDK_RESULTS.actions.map((a, i) => (
                <ActionResult key={i} a={a} active={slashMode && i === 0} />
              ))}
            </ResultGroup>
          </div>

          {/* Footer */}
          <div style={{
            padding: "10px 18px",
            borderTop: "1px solid var(--line)",
            display: "flex", alignItems: "center", gap: 14,
            fontSize: 11, color: "var(--text-4)",
          }}>
            <span><span className="key">↑</span><span className="key" style={{ marginLeft: 2 }}>↓</span> 选择</span>
            <span><span className="key">⏎</span> 打开</span>
            <span><span className="key">esc</span> 关闭</span>
            <span style={{ flex: 1 }} />
            <span style={{ fontFamily: "var(--mono)" }}>myWiki · cmd</span>
          </div>
        </div>
      </div>
    </DesktopFrame>
  );
};

const ResultGroup = ({ label, children }) => (
  <div style={{ padding: "6px 0" }}>
    <div style={{
      padding: "8px 18px 4px",
      fontFamily: "var(--mono)", fontSize: 10.5,
      color: "var(--text-4)", letterSpacing: "0.06em",
    }}>{label}</div>
    {children}
  </div>
);

const RowBase = ({ active, children }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 10,
    padding: "8px 16px 8px 16px",
    borderLeft: active ? "2px solid var(--accent)" : "2px solid transparent",
    background: active ? "var(--accent-soft)" : "transparent",
    cursor: "pointer",
    minHeight: 40,
  }}>{children}</div>
);

const TimeRail = ({ freshness }) => {
  // 40px wide rail, 1x1 dot at position based on freshness (1 = newest, right edge)
  return (
    <div style={{
      width: 40, height: 14,
      borderTop: "1px solid var(--line)",
      borderBottom: "1px solid var(--line)",
      position: "relative",
    }}>
      <div style={{
        position: "absolute", top: "50%",
        left: `${freshness * 100}%`,
        transform: "translate(-50%, -50%)",
        width: 4, height: 4,
        borderRadius: 999,
        background: freshness > 0.7 ? "var(--accent)" : "var(--text-3)",
        boxShadow: freshness > 0.7 ? "0 0 6px var(--accent)" : "none",
      }} />
      {/* Tick marks */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: "repeating-linear-gradient(to right, var(--line) 0 1px, transparent 1px 8px)",
        opacity: 0.5,
      }} />
    </div>
  );
};

const CardResult = ({ c, active }) => (
  <RowBase active={active}>
    <span style={{ fontSize: 16 }}>{c.emoji}</span>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <span style={{ fontFamily: "var(--serif)", fontSize: 14, color: "var(--text)" }}>{c.title}</span>
        <span className="chip" style={{ fontSize: 10 }}>{c.kb}</span>
      </div>
      <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {c.excerpt}
      </div>
    </div>
    <TimeRail freshness={c.freshness} />
  </RowBase>
);

const ChatResult = ({ c }) => (
  <RowBase>
    <IcMessage size={14} style={{ color: "var(--text-3)" }} />
    <span style={{ flex: 1, fontSize: 13, color: "var(--text)" }}>{c.title}</span>
    <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--text-4)" }}>{c.time}</span>
  </RowBase>
);

const KbResult = ({ k }) => (
  <RowBase>
    <span style={{ fontSize: 16 }}>{k.emoji}</span>
    <span style={{ flex: 1, fontFamily: "var(--serif)", fontSize: 14, color: "var(--text)" }}>{k.name}</span>
    <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--text-4)" }}>{k.cards} 张</span>
  </RowBase>
);

const ActionResult = ({ a, active }) => {
  const Ic = ({ name }) => {
    if (name === "plus") return <IcPlus size={14} />;
    if (name === "spark") return <IcSpark size={14} />;
    if (name === "archive") return <IcArchive size={14} />;
    return <IcSettings size={14} />;
  };
  return (
    <RowBase active={active}>
      <Ic name={a.icon} />
      <span style={{ flex: 1, fontSize: 13, color: "var(--text)" }}>{a.label}</span>
      <span className="key">{a.hint}</span>
    </RowBase>
  );
};

// Tiny background preview (greatly simplified) so palette has something dim behind it
const Screen2ChatBgPreview = () => (
  <div style={{ height: "100%", background: "var(--bg)" }}>
    <div style={{ height: 48, borderBottom: "1px solid var(--line)" }} />
    <div style={{ display: "flex", height: "calc(100% - 48px)" }}>
      <div style={{ width: 240, borderRight: "1px solid var(--line)" }} />
      <div style={{ flex: 1, background: "var(--bg-2)" }} />
      <div style={{ width: 280, borderLeft: "1px solid var(--line)" }} />
    </div>
  </div>
);

Object.assign(window, { Screen5CmdK });
