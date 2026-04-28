// Screen 4 — Wiki card view with backlinks + mini graph

const Screen4Wiki = () => {
  return (
    <DesktopFrame label="Screen 4 — 卡片浏览（Wiki 视图）" hint="桌面三栏 · 暗色">
      <TopBar title="深度睡眠 · 健康" model="Claude" />
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <WikiLeftPane />
        <WikiCenter />
        <WikiRightPane />
      </div>
    </DesktopFrame>
  );
};

const WikiLeftPane = () => (
  <div style={{
    width: 240, flexShrink: 0,
    borderRight: "1px solid var(--line)",
    background: "var(--bg)",
    overflow: "auto",
    padding: "16px 14px",
  }}>
    {/* KB header */}
    <div style={{
      display: "flex", alignItems: "center", gap: 8,
      padding: "8px 8px 12px",
      borderBottom: "1px solid var(--line)",
      marginBottom: 12,
    }}>
      <span style={{ fontSize: 18 }}>💪</span>
      <span style={{ fontFamily: "var(--serif)", fontSize: 15, color: "var(--text)" }}>健康</span>
      <span style={{ flex: 1 }} />
      <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--text-4)" }}>18 张</span>
    </div>

    {WIKI_TREE.map((g) => (
      <div key={g.group} style={{ marginBottom: 14 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 5,
          fontSize: 11, color: "var(--text-3)",
          fontFamily: "var(--mono)", letterSpacing: "0.06em",
          padding: "0 8px 6px",
        }}>
          <IcChevD size={10} />
          {g.group} · {g.items.length}
        </div>
        {g.items.map((it) => (
          <div key={it.id} style={{
            padding: "6px 10px 6px 22px",
            fontSize: 13,
            color: it.current ? "var(--text)" : "var(--text-2)",
            background: it.current ? "var(--accent-soft)" : "transparent",
            borderLeft: it.current ? "2px solid var(--accent)" : "2px solid transparent",
            marginLeft: -2,
            borderRadius: "0 6px 6px 0",
            cursor: "pointer",
          }}>{it.title}</div>
        ))}
      </div>
    ))}
  </div>
);

const WikiCenter = () => (
  <div style={{ flex: 1, overflow: "auto", background: "var(--bg-2)" }}>
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "44px 40px 80px" }}>
      {/* Meta line */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <span className="chip">💪 健康</span>
        <span style={{ fontSize: 11, color: "var(--text-4)" }}>·</span>
        <span style={{ fontSize: 11.5, color: "var(--text-3)" }}>更新于 3 分钟前</span>
        <span style={{ fontSize: 11, color: "var(--text-4)" }}>·</span>
        <span style={{ fontSize: 11.5, color: "var(--text-3)" }}>被 4 张卡引用</span>
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: "var(--serif)", fontSize: 28, fontWeight: 500,
        color: "var(--text)", margin: "0 0 14px", letterSpacing: "0.005em",
      }}>{WIKI_CARD.title}</h1>

      {/* Abstract */}
      <p style={{
        fontFamily: "var(--serif)", fontStyle: "italic",
        fontSize: 16, lineHeight: 1.85,
        color: "var(--text-2)", margin: "0 0 32px",
        borderLeft: "1px solid var(--line)",
        paddingLeft: 16,
      }}>{WIKI_CARD.abstract}</p>

      {/* Body */}
      {WIKI_CARD.body.map((b, i) => {
        if (b.kind === "h") return (
          <h2 key={i} style={{
            fontFamily: "var(--serif)", fontSize: 18, fontWeight: 500,
            color: "var(--text)", margin: "32px 0 12px",
          }}>{b.text}</h2>
        );
        if (b.kind === "p") {
          // Render with embedded wiki-links if present
          if (b.links && b.links.length > 0) {
            let parts = [b.text];
            b.links.forEach((lk) => {
              const next = [];
              parts.forEach((p) => {
                if (typeof p !== "string") { next.push(p); return; }
                const idx = p.indexOf(`[${lk}]`);
                if (idx === -1) { next.push(p); return; }
                next.push(p.slice(0, idx));
                next.push(<a key={lk + idx} className="wiki-link">{lk}</a>);
                next.push(p.slice(idx + lk.length + 2));
              });
              parts = next;
            });
            return <p key={i} style={{ fontSize: 15, lineHeight: 1.85, color: "var(--text)", margin: "0 0 16px" }}>{parts}</p>;
          }
          return <p key={i} style={{ fontSize: 15, lineHeight: 1.85, color: "var(--text)", margin: "0 0 16px" }}>{b.text}</p>;
        }
        if (b.kind === "list") return (
          <ul key={i} style={{ margin: "0 0 16px 0", paddingLeft: 22 }}>
            {b.items.map((it, j) => (
              <li key={j} style={{ fontSize: 15, lineHeight: 1.85, color: "var(--text)", marginBottom: 6 }}>{it}</li>
            ))}
          </ul>
        );
        return null;
      })}

      {/* Selection toolbar floating mock */}
      <div style={{
        position: "relative", marginTop: 36,
        padding: "14px 16px",
        background: "var(--bg)",
        border: "1px dashed var(--line-strong)",
        borderRadius: 10,
        fontSize: 12.5, color: "var(--text-3)",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <IcSpark size={14} style={{ color: "var(--accent)" }} />
        <span>选中正文里的一段，会浮出：</span>
        <span className="pill">挪到另一张卡</span>
        <span className="pill">单独开一张</span>
        <span className="pill">复制</span>
      </div>
    </div>
  </div>
);

const WikiRightPane = () => (
  <RightPane width={300}>
    <div style={{ padding: "18px 18px" }}>
      {/* Mini graph */}
      <div className="section-title">关系图（2 层）</div>
      <MiniGraph />

      {/* Backlinks */}
      <div className="section-title" style={{ marginTop: 22 }}>反向链接 · {WIKI_BACKLINKS.length}</div>
      {WIKI_BACKLINKS.map((b) => (
        <div key={b.id} style={{
          padding: "9px 0",
          borderBottom: "1px solid var(--line)",
          cursor: "pointer",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
            <span style={{ fontFamily: "var(--serif)", fontSize: 13.5, color: "var(--text)" }}>{b.title}</span>
            <span style={{ flex: 1 }} />
            <span className="chip" style={{ fontSize: 10 }}>{b.kb}</span>
          </div>
          <div style={{ fontSize: 11.5, color: "var(--text-3)", lineHeight: 1.5 }}>{b.excerpt}</div>
        </div>
      ))}

      {/* Mentions */}
      <div className="section-title" style={{ marginTop: 22 }}>提到这张卡的对话</div>
      {WIKI_MENTIONS.map((m) => (
        <div key={m.id} style={{
          padding: "8px 0",
          borderBottom: "1px solid var(--line)",
          display: "flex", alignItems: "center", gap: 8,
          cursor: "pointer",
        }}>
          <IcMessage size={12} style={{ color: "var(--text-4)" }} />
          <span style={{ fontSize: 13, color: "var(--text-2)", flex: 1 }}>{m.title}</span>
          <span style={{ fontSize: 10.5, color: "var(--text-4)", fontFamily: "var(--mono)" }}>{m.time}</span>
        </div>
      ))}
    </div>
  </RightPane>
);

const MiniGraph = () => {
  const { nodes, edges } = WIKI_GRAPH;
  const find = (id) => nodes.find((n) => n.id === id);
  return (
    <div style={{
      border: "1px solid var(--line)", borderRadius: 10,
      padding: 12,
      background: "var(--bg-2)",
    }}>
      <svg width="100%" height="160" viewBox="0 0 240 160">
        {edges.map(([a, b], i) => {
          const A = find(a), B = find(b);
          return <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="var(--line-strong)" strokeWidth="1" />;
        })}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle
              cx={n.x} cy={n.y}
              r={n.current ? 5 : 3}
              fill={n.current ? "var(--accent)" : "var(--text-3)"}
            />
            <text
              x={n.x} y={n.y + (n.current ? 16 : 12)}
              textAnchor="middle"
              fontFamily="var(--serif)" fontSize="9.5"
              fill={n.current ? "var(--text)" : "var(--text-3)"}
            >{n.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
};

Object.assign(window, { Screen4Wiki });
