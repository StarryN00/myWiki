// Mobile screens — single column, wrapped in iOS frames

const MOBILE_W = 390;

const MobileShell = ({ title, children, showTabs = true, fullBleed = false }) => (
  <div style={{
    width: MOBILE_W, height: 844,
    background: "var(--bg)",
    display: "flex", flexDirection: "column",
    overflow: "hidden",
    fontFamily: "var(--sans)",
    color: "var(--text)",
  }}>
    {!fullBleed && (
      <div style={{
        height: 48, flexShrink: 0,
        display: "flex", alignItems: "center",
        padding: "0 16px",
        borderBottom: "1px solid var(--line)",
      }}>
        <button style={{ color: "var(--text-2)", padding: 4 }}><IcMenu size={18} /></button>
        <span style={{ flex: 1, textAlign: "center", fontSize: 14, color: "var(--text)" }}>{title}</span>
        <button style={{ color: "var(--text-2)", padding: 4 }}><IcSearch size={16} /></button>
      </div>
    )}
    <div style={{ flex: 1, overflow: "auto", position: "relative" }}>{children}</div>
    {showTabs && <MobileTabs />}
  </div>
);

const MobileTabs = ({ active = "chat" }) => (
  <div style={{
    height: 56, flexShrink: 0,
    display: "flex",
    borderTop: "1px solid var(--line)",
    background: "var(--bg)",
  }}>
    {[
      { id: "chat", icon: <IcMessage size={18} />, label: "对话" },
      { id: "card", icon: <IcCard size={18} />, label: "卡片" },
      { id: "search", icon: <IcSearch size={18} />, label: "搜索" },
    ].map((t) => (
      <div key={t.id} style={{
        flex: 1,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 3,
        color: t.id === active ? "var(--accent)" : "var(--text-3)",
      }}>
        {t.icon}
        <span style={{ fontSize: 10.5 }}>{t.label}</span>
      </div>
    ))}
  </div>
);

// --- Mobile Screen 1 — Onboarding ---
const M1Onboarding = () => (
  <MobileShell title="建知识库" showTabs={false}>
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      <BgCurves />
    </div>
    <div style={{ position: "relative", padding: "24px 20px 80px" }}>
      <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--text-4)", letterSpacing: "0.06em", marginBottom: 8 }}>STEP 3 / 3</div>
      <h1 style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 500, lineHeight: 1.45, margin: "0 0 8px" }}>
        我建议先帮你建这几个知识库
      </h1>
      <p style={{ fontSize: 13, color: "var(--text-3)", margin: "0 0 22px", lineHeight: 1.7 }}>
        可以删、可以加，也可以稍后再调整。
      </p>

      {ONBOARD_SUGGESTIONS.slice(0, 4).map((kb) => (
        <div key={kb.id} style={{
          background: "var(--bg-2)",
          border: "1px solid var(--line)",
          borderRadius: 12,
          padding: "14px 16px",
          marginBottom: 12,
          display: "flex", alignItems: "center", gap: 14,
        }}>
          <div style={{ fontSize: 28 }}>{kb.emoji}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: 17, color: "var(--text)" }}>{kb.name}</div>
            <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{kb.desc}</div>
          </div>
          <button style={{ color: "var(--text-4)" }}><IcX size={14} /></button>
        </div>
      ))}

      <button style={{
        width: "100%", padding: "12px 0",
        border: "1px dashed var(--line-strong)",
        borderRadius: 10,
        fontSize: 13, color: "var(--text-3)",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
        marginBottom: 24,
      }}>
        <IcPlus size={13} /> 自己加一个
      </button>
    </div>

    <div style={{
      position: "absolute", left: 0, right: 0, bottom: 0,
      padding: "12px 20px",
      borderTop: "1px solid var(--line)",
      background: "var(--bg)",
    }}>
      <button style={{
        width: "100%", padding: "13px 0",
        background: "var(--accent)", color: "var(--bg)",
        borderRadius: 10, fontSize: 14,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
      }}>进入工作空间 <IcArrow size={14} /></button>
    </div>
  </MobileShell>
);

// --- Mobile Screen 2 — Chat ---
const M2Chat = () => (
  <MobileShell title="我最近老是睡不深">
    <div style={{
      padding: "8px 16px",
      borderBottom: "1px solid var(--line)",
      display: "flex", alignItems: "center", gap: 8,
    }}>
      <span className="chip">💪 健康</span>
      <span style={{ flex: 1 }} />
      <button style={{
        display: "flex", alignItems: "center", gap: 5,
        padding: "5px 9px",
        border: "1px solid var(--accent-line)",
        background: "var(--accent-soft)",
        color: "var(--accent)",
        borderRadius: 6,
        fontSize: 11.5,
      }}>
        <IcArchive size={11} /> 归档
      </button>
    </div>

    <div style={{ padding: "16px 18px 12px" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", marginBottom: 24 }}>
        <div style={{ fontSize: 14.5, lineHeight: 1.7, color: "var(--text)", maxWidth: "85%", textAlign: "right" }}>
          我最近老是睡不深，凌晨三四点会醒一次，再睡进去就比较浅了。可能是什么原因？
        </div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--text-4)", marginTop: 4 }}>14:02</div>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <div style={{ width: 1, background: "var(--accent)", opacity: 0.6 }} />
        <div style={{ flex: 1, fontSize: 14.5, lineHeight: 1.8, color: "var(--text)" }}>
          凌晨醒来再难深睡，常见原因：
          <ol style={{ paddingLeft: 18, margin: "8px 0" }}>
            <li><span className="cite">皮质醇节律提早</span><sup className="cite-num">①</sup>——压力高时会把人从慢波拉到浅睡。</li>
            <li><span className="cite">下午之后摄入咖啡因</span><sup className="cite-num">②</sup>——半衰期 5–6 小时，扰动 N3。</li>
            <li>卧室温度偏高（&gt;22°C）。</li>
          </ol>
          想先从哪一条着手？
          <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--text-4)", marginTop: 6 }}>14:02</div>
        </div>
      </div>
    </div>

    {/* Input */}
    <div style={{
      position: "sticky", bottom: 0, left: 0, right: 0,
      padding: "10px 14px",
      background: "var(--bg)",
      borderTop: "1px solid var(--line)",
    }}>
      <div style={{
        background: "var(--bg-2)",
        border: "1px solid var(--line)",
        borderRadius: 12,
        padding: "10px 12px",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <span style={{ flex: 1, fontSize: 13, color: "var(--text-3)" }}>继续问 AI…</span>
        <button style={{
          width: 26, height: 26, borderRadius: 6,
          background: "var(--accent)", color: "var(--bg)",
          display: "grid", placeItems: "center",
        }}><IcCornerDown size={12} /></button>
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: 8, color: "var(--text-3)" }}>
        <IcAttach size={15} />
        <IcImage size={15} />
        <span style={{ fontSize: 11, marginLeft: "auto" }}>● Claude</span>
      </div>
    </div>
  </MobileShell>
);

// --- Mobile Screen 3 — Archive bottom sheet ---
const M3Archive = () => (
  <MobileShell title="我最近老是睡不深" showTabs={false}>
    {/* Background — dimmed */}
    <div style={{ padding: "16px 18px", opacity: 0.35 }}>
      <div style={{ fontSize: 14, color: "var(--text)", textAlign: "right", marginBottom: 18 }}>
        我最近老是睡不深，凌晨三四点会醒一次……
      </div>
      <div style={{ borderLeft: "1px solid var(--accent)", paddingLeft: 12, fontSize: 14, lineHeight: 1.7, color: "var(--text-2)" }}>
        凌晨醒来再难深睡，常见原因有皮质醇提早、咖啡因残留……
      </div>
    </div>

    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)" }} />

    {/* Bottom sheet */}
    <div style={{
      position: "absolute", left: 0, right: 0, bottom: 0,
      height: "82%",
      background: "var(--bg)",
      borderTop: "1px solid var(--line-strong)",
      borderRadius: "16px 16px 0 0",
      animation: "sheet-in 240ms ease-out",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{
        width: 40, height: 3, borderRadius: 2,
        background: "var(--line-strong)",
        margin: "10px auto 0",
      }} />
      <div style={{ padding: "14px 20px 12px", borderBottom: "1px solid var(--line)" }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-4)", letterSpacing: "0.06em" }}>ARCHIVE PREVIEW</div>
        <div style={{ fontFamily: "var(--serif)", fontSize: 17, color: "var(--text)", marginTop: 4 }}>这次对话将被这样归档</div>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: "14px 20px" }}>
        <div className="section-title">归到的知识库</div>
        <div style={{
          border: "1px solid var(--line)", borderRadius: 10,
          padding: "12px 12px",
          display: "flex", alignItems: "center", gap: 10,
          marginBottom: 18,
        }}>
          <div style={{ fontSize: 26 }}>💪</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: 16 }}>健康</div>
            <div style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 1 }}>睡眠、运动、身体信号</div>
          </div>
          <button style={{
            fontSize: 11, color: "var(--text-3)",
            padding: "4px 7px",
            border: "1px solid var(--line)",
            borderRadius: 5,
          }}>换</button>
        </div>

        <div className="section-title">影响范围 · 4 张卡</div>
        {ARCHIVE_PREVIEW.changes.map((ch, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 9,
            padding: "9px 10px",
            border: "1px solid var(--line)",
            borderRadius: 8,
            marginBottom: 6,
            background: "var(--bg-2)",
          }}>
            <div style={{
              width: 16, height: 16, borderRadius: 4,
              background: ch.kind === "new" ? "var(--accent-soft)" : "var(--bg-3)",
              border: "1px solid",
              borderColor: ch.kind === "new" ? "var(--accent-line)" : "var(--line)",
              color: ch.kind === "new" ? "var(--accent)" : "var(--text-3)",
              display: "grid", placeItems: "center",
            }}>{ch.kind === "new" ? <IcPlus size={10} /> : <IcEdit size={10} />}</div>
            <span className="chip" style={{ fontSize: 10 }}>{ch.type}</span>
            <span style={{ fontFamily: "var(--serif)", fontSize: 13, flex: 1 }}>{ch.title}</span>
          </div>
        ))}
      </div>

      <div style={{
        padding: "12px 20px",
        borderTop: "1px solid var(--line)",
        display: "flex", gap: 10,
      }}>
        <button style={{
          flex: 1,
          padding: "11px 0",
          border: "1px solid var(--line)",
          borderRadius: 10,
          fontSize: 13, color: "var(--text-2)",
        }}>让我先改改</button>
        <button style={{
          flex: 1,
          padding: "11px 0",
          background: "var(--accent)", color: "var(--bg)",
          borderRadius: 10, fontSize: 13,
        }}>确认归档</button>
      </div>
    </div>
  </MobileShell>
);

// --- Mobile Screen 4 — Wiki card ---
const M4Wiki = () => (
  <MobileShell title="深度睡眠">
    <div style={{ padding: "16px 20px 24px" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
        <span className="chip">💪 健康</span>
        <span style={{ fontSize: 11, color: "var(--text-4)" }}>3 分钟前</span>
      </div>
      <h1 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 500, margin: "0 0 10px", color: "var(--text)" }}>
        深度睡眠
      </h1>
      <p style={{
        fontFamily: "var(--serif)", fontStyle: "italic",
        fontSize: 14, lineHeight: 1.8, color: "var(--text-2)",
        borderLeft: "1px solid var(--line)", paddingLeft: 12,
        margin: "0 0 22px",
      }}>
        N3 期是夜间记忆固化与免疫修复的主要阶段。占比的下降通常先于主观疲劳被察觉。
      </p>

      <h2 style={{ fontFamily: "var(--serif)", fontSize: 16, fontWeight: 500, margin: "0 0 8px" }}>为什么 N3 重要</h2>
      <p style={{ fontSize: 14, lineHeight: 1.8, color: "var(--text)", margin: "0 0 14px" }}>
        深度睡眠在每晚的前三分之一最集中。这个阶段大脑代谢清除、记忆固化和生长激素分泌共同发生。可参考 <a className="wiki-link">心率变异性</a> 与 <a className="wiki-link">咖啡因代谢</a>。
      </p>

      <h2 style={{ fontFamily: "var(--serif)", fontSize: 16, fontWeight: 500, margin: "16px 0 8px" }}>影响因素</h2>
      <ul style={{ paddingLeft: 20, margin: 0, fontSize: 14, lineHeight: 1.8, color: "var(--text)" }}>
        <li>环境温度偏高（&gt;22°C）会缩短 N3。</li>
        <li>皮质醇凌晨提早爬升，会从 N3 拉至浅睡。</li>
        <li>下午之后的咖啡因影响 N3 大于入睡时长。</li>
      </ul>

      <div style={{ height: 1, background: "var(--line)", margin: "24px 0 16px" }} />
      <div className="section-title">反向链接 · 3</div>
      {WIKI_BACKLINKS.map((b) => (
        <div key={b.id} style={{
          padding: "9px 0",
          borderBottom: "1px solid var(--line)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontFamily: "var(--serif)", fontSize: 13.5 }}>{b.title}</span>
            <span style={{ flex: 1 }} />
            <span className="chip" style={{ fontSize: 10 }}>{b.kb}</span>
          </div>
          <div style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 3 }}>{b.excerpt}</div>
        </div>
      ))}
    </div>
  </MobileShell>
);

// --- Mobile Screen 5 — Search ---
const M5Search = () => (
  <MobileShell title="搜索" showTabs={true}>
    <div style={{ padding: "12px 16px 8px", borderBottom: "1px solid var(--line)" }}>
      <div style={{
        background: "var(--bg-2)",
        border: "1px solid var(--line)",
        borderRadius: 10,
        padding: "9px 12px",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <IcSearch size={14} style={{ color: "var(--text-3)" }} />
        <input defaultValue="睡眠" style={{
          flex: 1, background: "transparent", border: "none", outline: "none",
          color: "var(--text)", fontSize: 14,
        }} />
        <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-4)" }}>3 结果</span>
      </div>
    </div>

    <div style={{ padding: "8px 0" }}>
      <ResultGroup label="📑 卡片">
        {CMDK_RESULTS.cards.slice(0, 2).map((c, i) => (
          <CardResult key={i} c={c} active={i === 0} />
        ))}
      </ResultGroup>
      <ResultGroup label="💬 对话">
        {CMDK_RESULTS.chats.slice(0, 2).map((c, i) => <ChatResult key={i} c={c} />)}
      </ResultGroup>
      <ResultGroup label="⚡ 快捷操作">
        {CMDK_RESULTS.actions.slice(0, 3).map((a, i) => <ActionResult key={i} a={a} />)}
      </ResultGroup>
    </div>
  </MobileShell>
);

Object.assign(window, { M1Onboarding, M2Chat, M3Archive, M4Wiki, M5Search });
