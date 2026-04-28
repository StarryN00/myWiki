// Screen 3 — Archive preview drawer + animation

const Screen3Archive = ({ playKey = 0, summaryOpen = false }) => {
  return (
    <DesktopFrame label="Screen 3 — 归档预览（点按钮重放动画）" hint="Drawer 从右侧滑入 · 450px">
      <TopBar title={CHAT.title} model="Claude" />
      <div style={{ flex: 1, display: "flex", overflow: "hidden", position: "relative" }}>
        <LeftSidebar />

        {/* Center thread (dimmed) */}
        <div style={{
          flex: 1, background: "var(--bg-2)",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, transparent, rgba(0,0,0,0.18))",
            pointerEvents: "none", zIndex: 5,
          }} />
          <div style={{ padding: "32px", maxWidth: 720, margin: "0 auto" }}>
            <div data-flow-source="msg-1" id="flow-msg-1" style={{
              fontSize: 15, lineHeight: 1.75, color: "var(--text)",
              textAlign: "right", marginBottom: 24,
              animation: `msg-fade-out 400ms ease-out ${playKey ? "200ms" : "0ms"} both`,
              animationPlayState: playKey ? "running" : "paused",
            }}>
              我最近老是睡不深，凌晨三四点会醒一次……
            </div>
            <div data-flow-source="msg-2" id="flow-msg-2" style={{
              fontSize: 15, lineHeight: 1.85, color: "var(--text-2)",
              borderLeft: "1px solid var(--accent)",
              paddingLeft: 14,
              animation: `msg-fade-out 400ms ease-out ${playKey ? "300ms" : "0ms"} both`,
              animationPlayState: playKey ? "running" : "paused",
            }}>
              凌晨醒来再难深睡，最常见的几个原因是<span className="cite">皮质醇节律提早</span><sup className="cite-num">①</sup>
              和<span className="cite">下午之后摄入咖啡因</span><sup className="cite-num">②</sup>……
            </div>
          </div>

          {/* Animated sparks SVG layer */}
          <FlowSparks key={playKey} active={playKey > 0} />
        </div>

        {/* Drawer */}
        <ArchiveDrawer playKey={playKey} summaryOpen={summaryOpen} />
      </div>
    </DesktopFrame>
  );
};

const FlowSparks = ({ active }) => {
  if (!active) return null;
  // 4 curves from message area (~x=620) to drawer cards (~x=1140), staggered
  const targets = [
    { ty: 200 },  // card 1 (新建)
    { ty: 250 },  // card 2 (新建)
    { ty: 300 },  // card 3 (更新)
    { ty: 350 },  // card 4 (来源)
  ];
  return (
    <svg style={{
      position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8,
    }} viewBox="0 0 1200 852" preserveAspectRatio="none">
      {targets.map((t, i) => {
        const sx = 600, sy = 200 + i * 26;
        const tx = 1180, ty = t.ty;
        const cx1 = (sx + tx) / 2, cy1 = sy - 40;
        const path = `M ${sx} ${sy} Q ${cx1} ${cy1} ${tx} ${ty}`;
        return (
          <g key={i}>
            <path d={path} stroke="var(--accent)" strokeOpacity="0.18" strokeWidth="1" fill="none"
              style={{ animation: `fade-in 300ms ease-out ${300 + i * 80}ms both` }}
            />
            <circle r="3" fill="var(--accent)">
              <animateMotion dur="700ms" begin={`${300 + i * 80}ms`} fill="freeze" path={path} />
              <animate attributeName="opacity" values="0;1;1;0" dur="700ms" begin={`${300 + i * 80}ms`} fill="freeze" />
            </circle>
          </g>
        );
      })}
    </svg>
  );
};

const ArchiveDrawer = ({ playKey, summaryOpen }) => (
  <div style={{
    width: 450, flexShrink: 0,
    background: "var(--bg)",
    borderLeft: "1px solid var(--line-strong)",
    display: "flex", flexDirection: "column",
    boxShadow: "-12px 0 30px rgba(0,0,0,0.25)",
    animation: `drawer-in 220ms ease-out`,
    position: "relative", zIndex: 10,
  }}>
    {/* Drawer header */}
    <div style={{ padding: "18px 22px 16px", borderBottom: "1px solid var(--line)" }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 6,
      }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--text-4)", letterSpacing: "0.06em" }}>
          ARCHIVE PREVIEW
        </div>
        <button style={{ color: "var(--text-3)" }}><IcX size={14} /></button>
      </div>
      <div style={{ fontFamily: "var(--serif)", fontSize: 18, color: "var(--text)" }}>
        这次对话将被这样归档
      </div>
    </div>

    <div style={{ flex: 1, overflow: "auto", padding: "16px 22px" }}>
      {/* Target KB */}
      <div className="section-title">归到的知识库</div>
      <div style={{
        border: "1px solid var(--line)", borderRadius: 10,
        padding: "14px 14px",
        display: "flex", alignItems: "flex-start", gap: 12,
        marginBottom: 22,
      }}>
        <div style={{ fontSize: 32, lineHeight: 1 }}>{ARCHIVE_PREVIEW.kb.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "var(--serif)", fontSize: 17, color: "var(--text)" }}>
            {ARCHIVE_PREVIEW.kb.name}
          </div>
          <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>
            {ARCHIVE_PREVIEW.kb.desc}
          </div>
        </div>
        <button style={{
          fontSize: 11.5, color: "var(--text-3)",
          padding: "4px 8px",
          border: "1px solid var(--line)",
          borderRadius: 6,
          display: "flex", alignItems: "center", gap: 4,
        }}>
          <IcRefresh size={11} /> 换一个
        </button>
      </div>

      {/* Changes */}
      <div className="section-title">影响范围</div>
      <div style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 10 }}>
        本次将影响 <span style={{ color: "var(--accent)" }}>4 张卡片</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 22 }}>
        {ARCHIVE_PREVIEW.changes.map((ch, i) => (
          <ChangeRow key={i} ch={ch} index={i} playKey={playKey} />
        ))}
      </div>

      {/* Summary collapsible */}
      <div style={{
        border: "1px solid var(--line)", borderRadius: 10,
        padding: "12px 14px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--text-2)" }}>
          {summaryOpen ? <IcChevD size={13} /> : <IcChevR size={13} />}
          <span>看一下 AI 写的摘要</span>
        </div>
        {summaryOpen && (
          <ul style={{
            margin: "12px 0 0 0", paddingLeft: 18,
            fontSize: 13, color: "var(--text-2)", lineHeight: 1.85,
          }}>
            {ARCHIVE_PREVIEW.summary.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        )}
      </div>
    </div>

    {/* Drawer footer */}
    <div style={{
      padding: "14px 22px",
      borderTop: "1px solid var(--line)",
      display: "flex", alignItems: "center", gap: 10,
    }}>
      <button style={{ fontSize: 13, color: "var(--text-2)", padding: "8px 12px", border: "1px solid var(--line)", borderRadius: 8 }}>
        让我先改改
      </button>
      <span style={{ flex: 1 }} />
      <button style={{ fontSize: 13, color: "var(--text-3)", padding: "8px 10px" }}>取消</button>
      <button style={{
        fontSize: 13,
        padding: "8px 16px",
        borderRadius: 8,
        background: "var(--accent)",
        color: "var(--bg)",
        display: "flex", alignItems: "center", gap: 6,
      }}>
        <IcCheck size={13} /> 确认归档
      </button>
    </div>
  </div>
);

const ChangeRow = ({ ch, index, playKey }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 10,
    padding: "9px 12px",
    border: "1px solid var(--line)",
    borderRadius: 8,
    background: "var(--bg-2)",
    animation: playKey ? `pulse-fill 600ms ease-out ${800 + index * 80}ms 1` : "none",
  }}>
    <div style={{
      width: 18, height: 18, borderRadius: 4,
      background: ch.kind === "new" ? "var(--accent-soft)" : "var(--bg-3)",
      border: "1px solid",
      borderColor: ch.kind === "new" ? "var(--accent-line)" : "var(--line)",
      color: ch.kind === "new" ? "var(--accent)" : "var(--text-3)",
      display: "grid", placeItems: "center",
    }}>
      {ch.kind === "new" ? <IcPlus size={11} /> : <IcEdit size={11} />}
    </div>
    <span className="chip" style={{ fontSize: 10.5 }}>{ch.type}</span>
    <span style={{ fontFamily: "var(--serif)", fontSize: 14, color: "var(--text)", flex: 1 }}>
      {ch.title}
    </span>
  </div>
);

Object.assign(window, { Screen3Archive });
