// Screen 1 — Onboarding step 3: AI suggests knowledge bases

const Screen1Onboarding = () => {
  return (
    <DesktopFrame label="Screen 1 — Onboarding · AI 推荐知识库" hint="第 3 步 / 共 3 步">
      <div style={{ position: "relative", height: "100%", overflow: "hidden" }}>
        <BgCurves />

        {/* Top progress */}
        <div style={{
          position: "relative", zIndex: 2,
          padding: "24px 32px",
          display: "flex", alignItems: "center", gap: 14,
        }}>
          <div style={{
            width: 18, height: 18, borderRadius: 4,
            background: "var(--accent)",
            display: "grid", placeItems: "center",
            fontFamily: "var(--serif)", fontSize: 12, color: "var(--bg)", fontWeight: 600,
          }}>w</div>
          <span style={{ fontFamily: "var(--serif)", fontSize: 14, color: "var(--text)" }}>myWiki</span>
          <span style={{ flex: 1 }} />
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Step n={1} label="你是谁" done />
            <StepLine />
            <Step n={2} label="你在乎什么" done />
            <StepLine />
            <Step n={3} label="建知识库" current />
          </div>
        </div>

        {/* Center content */}
        <div style={{
          position: "relative", zIndex: 2,
          display: "flex", flexDirection: "column", alignItems: "center",
          padding: "60px 64px 40px",
          textAlign: "center",
        }}>
          <div style={{
            fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-4)",
            letterSpacing: "0.08em", marginBottom: 18,
          }}>STEP 3 / 3</div>
          <h1 style={{
            fontFamily: "var(--serif)", fontWeight: 500,
            fontSize: 30, lineHeight: 1.4,
            margin: "0 0 12px",
            color: "var(--text)",
            letterSpacing: "0.01em",
          }}>
            根据你刚才的回答<span style={{ color: "var(--text-3)" }}>，</span>我建议先帮你建这几个知识库
          </h1>
          <p style={{
            fontSize: 14, color: "var(--text-3)", margin: 0,
            maxWidth: 540, lineHeight: 1.7,
          }}>
            可以删、可以加，也可以稍后再调整。<br />
            英文标识由系统在后台生成，你不用关心。
          </p>
        </div>

        {/* Cards */}
        <div style={{
          position: "relative", zIndex: 2,
          display: "flex", justifyContent: "center", gap: 18,
          padding: "0 56px",
          flexWrap: "wrap",
        }}>
          {ONBOARD_SUGGESTIONS.map((kb, i) => (
            <SuggestionCard key={kb.id} kb={kb} delay={i * 70} />
          ))}
        </div>

        {/* Footer */}
        <div style={{
          position: "absolute", left: 0, right: 0, bottom: 0,
          padding: "20px 32px",
          borderTop: "1px solid var(--line)",
          background: "var(--bg)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          zIndex: 3,
        }}>
          <button style={{
            display: "flex", alignItems: "center", gap: 6,
            color: "var(--text-3)", fontSize: 13,
            padding: "7px 12px",
            border: "1px dashed var(--line-strong)",
            borderRadius: 8,
          }}>
            <IcPlus size={13} /> 自己加一个
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>已选 4 个 · 可在偏好里随时调整</span>
            <button style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "9px 16px",
              borderRadius: 8,
              fontSize: 13,
              background: "var(--accent)",
              color: "var(--bg)",
            }}>
              进入工作空间
              <IcArrow size={13} />
            </button>
          </div>
        </div>
      </div>
    </DesktopFrame>
  );
};

const Step = ({ n, label, done, current }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
    <div style={{
      width: 18, height: 18, borderRadius: 999,
      background: done ? "var(--accent-soft)" : current ? "var(--accent)" : "var(--bg-2)",
      border: "1px solid",
      borderColor: done ? "var(--accent-line)" : current ? "var(--accent)" : "var(--line)",
      color: done ? "var(--accent)" : current ? "var(--bg)" : "var(--text-3)",
      display: "grid", placeItems: "center",
      fontSize: 10, fontFamily: "var(--mono)",
    }}>{done ? <IcCheck size={11} /> : n}</div>
    <span style={{
      fontSize: 12,
      color: current ? "var(--text)" : "var(--text-3)",
    }}>{label}</span>
  </div>
);

const StepLine = () => (
  <div style={{ width: 28, height: 1, background: "var(--line)" }} />
);

const SuggestionCard = ({ kb, delay = 0 }) => (
  <div style={{
    width: 200, height: 220,
    background: "var(--bg-2)",
    border: "1px solid var(--line)",
    borderRadius: 12,
    padding: "22px 18px 18px",
    position: "relative",
    opacity: kb.picked ? 1 : 0.45,
    animation: `drop-in 600ms ease-out ${delay}ms both`,
    transition: "opacity 200ms ease-out",
    display: "flex", flexDirection: "column",
  }}>
    {/* X to remove */}
    <button style={{
      position: "absolute", top: 10, right: 10,
      color: "var(--text-4)",
      width: 22, height: 22, borderRadius: 999,
      display: "grid", placeItems: "center",
    }}>
      <IcX size={12} />
    </button>

    <div style={{ fontSize: 40, lineHeight: 1, marginBottom: 16 }}>{kb.emoji}</div>
    <div style={{
      fontFamily: "var(--serif)", fontSize: 20, fontWeight: 500,
      color: "var(--text)", marginBottom: 8,
    }}>{kb.name}</div>
    <div style={{ fontSize: 12.5, color: "var(--text-3)", lineHeight: 1.6, flex: 1 }}>
      {kb.desc}
    </div>
    <div style={{
      fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-4)",
      letterSpacing: "0.04em", marginTop: 10,
    }}>{kb.picked ? "✓ 将创建" : "已取消"}</div>
  </div>
);

Object.assign(window, { Screen1Onboarding });
