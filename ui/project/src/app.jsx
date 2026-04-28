// Main app — orchestrates all screens as a long scroll prototype with a side rail.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark",
  "serif": "noto"
}/*EDITMODE-END*/;

const SECTIONS = [
  { id: "intro",   label: "00", name: "概览" },
  { id: "tokens",  label: "TK", name: "Tokens" },
  { id: "s2",      label: "S2", name: "对话主界面" },
  { id: "s2anno",  label: "S2*", name: "标注版" },
  { id: "s1",      label: "S1", name: "Onboarding" },
  { id: "s3",      label: "S3", name: "归档预览" },
  { id: "s4",      label: "S4", name: "Wiki 卡片" },
  { id: "s5",      label: "S5", name: "命令面板" },
  { id: "s5op",    label: "S5/", name: "操作模式" },
  { id: "mobile",  label: "M", name: "移动端 5 屏" },
  { id: "light",   label: "LT", name: "浅色版本" },
];

const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [active, setActive] = React.useState("intro");
  const [archivePlay, setArchivePlay] = React.useState(0);
  const [cmdkSlash, setCmdkSlash] = React.useState(false);
  const [archiveHot, setArchiveHot] = React.useState(true);
  const [summaryOpen, setSummaryOpen] = React.useState(false);

  // Apply tweaks → root attrs
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", tweaks.theme);
    document.documentElement.setAttribute("data-serif", tweaks.serif);
  }, [tweaks]);

  // Track active section in viewport
  React.useEffect(() => {
    const onScroll = () => {
      let cur = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = s.id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goto = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  // Replay archive animation
  const replayArchive = () => setArchivePlay((k) => k + 1);

  return (
    <div>
      {/* Side rail */}
      <div className="nav-rail">
        {SECTIONS.map((s) => (
          <button key={s.id} data-active={active === s.id} onClick={() => goto(s.id)} title={s.name}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="pages-wrap">

        {/* Intro */}
        <section id="intro" style={{ maxWidth: 880, margin: "20px auto 80px" }}>
          <div style={{
            fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-4)",
            letterSpacing: "0.08em", marginBottom: 12,
          }}>HI-FI MOCKUP · myWiki · 2026</div>
          <h1 style={{
            fontFamily: "var(--serif)", fontWeight: 500,
            fontSize: 44, lineHeight: 1.3,
            color: "var(--text)", margin: "0 0 18px", letterSpacing: "-0.005em",
          }}>
            和 AI 聊完<span style={{ color: "var(--text-3)" }}>，</span>一键把这次聊天变成你私人 wiki 的一部分<span style={{ color: "var(--text-3)" }}>；</span>下次再聊<span style={{ color: "var(--text-3)" }}>，</span>AI 已经认识你<span style={{ color: "var(--accent)" }}>。</span>
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.85, color: "var(--text-2)", maxWidth: 680 }}>
            本文档是 5 个核心界面 × 桌面 / 移动 共 10 张高保真稿。暗色为默认；S2 / S4 同时给出浅色对照。
            侧栏切换即可跳转；右下角「Tweaks」可切换主题与中文衬线字体。
          </p>
          <div style={{
            display: "flex", flexWrap: "wrap", gap: 10,
            marginTop: 20,
          }}>
            <span className="pill">克制</span>
            <span className="pill">纸感</span>
            <span className="pill">慷慨留白</span>
            <span className="pill">衬线 ⇄ 无衬线对比</span>
            <span className="pill">单一强调色 · 琥珀</span>
            <span className="pill">边框替代阴影</span>
          </div>
        </section>

        {/* Tokens */}
        <section id="tokens" style={{ maxWidth: 1200, margin: "0 auto 100px" }}>
          <h2 className="section-title" style={{ fontSize: 14, fontFamily: "var(--mono)", letterSpacing: "0.08em", color: "var(--text-3)" }}>DESIGN · TOKENS</h2>
          <TokensPanel />
        </section>

        {/* Screen 2 */}
        <ScreenSection id="s2" num="02" title="对话主界面" desc="三栏 · 右上角归档按钮颜色随对话量饱和升起">
          <Screen2Chat archiveHot={archiveHot} />
          <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "center" }}>
            <span className="section-meta">交互演示：</span>
            <button className="demo-btn" onClick={() => setArchiveHot((v) => !v)}>
              切换归档按钮{archiveHot ? "（冷态）" : "（热态）"}
            </button>
          </div>
        </ScreenSection>

        {/* S2 with annotations */}
        <ScreenSection id="s2anno" num="02·标注" title="对话主界面 · 交互标注" desc="hover / focus / active / 心跳 / 饱和度变化">
          <Screen2Chat archiveHot={true} showAnnotations={true} />
        </ScreenSection>

        {/* Screen 1 */}
        <ScreenSection id="s1" num="01" title="Onboarding · AI 推荐知识库" desc="背景曲线暗示『卡片间会被 AI 互相关联』">
          <Screen1Onboarding />
        </ScreenSection>

        {/* Screen 3 */}
        <ScreenSection id="s3" num="03" title="一键归档预览" desc="Drawer 从右侧滑入 · 关键消息化为光斑流入卡片">
          <Screen3Archive playKey={archivePlay} summaryOpen={summaryOpen} />
          <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "center", flexWrap: "wrap" }}>
            <span className="section-meta">交互演示：</span>
            <button className="demo-btn" onClick={replayArchive}>▶ 播放归档动画</button>
            <button className="demo-btn" onClick={() => setSummaryOpen((v) => !v)}>
              {summaryOpen ? "收起" : "展开"} AI 摘要
            </button>
          </div>
        </ScreenSection>

        {/* Screen 4 */}
        <ScreenSection id="s4" num="04" title="卡片浏览（Wiki 视图）" desc="标题衬线 · 摘要衬线斜体 · 反向链接同色下划线">
          <Screen4Wiki />
        </ScreenSection>

        {/* Screen 5 */}
        <ScreenSection id="s5" num="05" title="全局搜索 / 命令面板" desc="时间标尺一眼看出哪些卡新鲜哪些沉睡">
          <Screen5CmdK slashMode={false} />
          <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "center" }}>
            <span className="section-meta">交互演示：</span>
            <button className="demo-btn" onClick={() => setCmdkSlash((v) => !v)}>
              {cmdkSlash ? "返回搜索模式" : "切到 / 操作模式"}
            </button>
          </div>
        </ScreenSection>

        {/* Screen 5 op mode */}
        <ScreenSection id="s5op" num="05·op" title="命令面板 · 操作模式" desc="输入 / 后整体背景多 5% 强调色">
          <Screen5CmdK slashMode={true} />
        </ScreenSection>

        {/* Mobile */}
        <section id="mobile" style={{ margin: "120px auto 100px", maxWidth: 1400 }}>
          <SectionHeader num="06" title="移动端 · 5 屏" desc="iOS 设备外壳 · 单栏 + 底部 tab + 抽屉" />
          <div className="mobile-row" style={{ marginTop: 30 }}>
            {[
              { Comp: M1Onboarding, label: "S1 · 建知识库" },
              { Comp: M2Chat,       label: "S2 · 对话" },
              { Comp: M3Archive,    label: "S3 · 归档（Bottom Sheet）" },
              { Comp: M4Wiki,       label: "S4 · Wiki" },
              { Comp: M5Search,     label: "S5 · 搜索" },
            ].map((m, i) => (
              <div key={i}>
                <IOSDevice width={MOBILE_W} height={844} dark={tweaks.theme === "dark"}>
                  <m.Comp />
                </IOSDevice>
                <div className="device-label">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Light theme variants */}
        <section id="light" style={{ margin: "120px auto 60px", maxWidth: 1500 }}>
          <SectionHeader num="07" title="浅色版本" desc="纸感米白 #FAF9F6 · S2 对话 + S4 Wiki" />
          <div data-theme="light" data-serif={tweaks.serif} style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 60 }}>
            <Screen2Chat archiveHot={false} />
            <Screen4Wiki />
          </div>
        </section>

        <footer style={{
          maxWidth: 880, margin: "60px auto 0", padding: "24px 0 0",
          borderTop: "1px solid var(--line)",
          fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-4)",
          letterSpacing: "0.06em", textAlign: "center",
        }}>
          myWiki · HI-FI MOCKUP · END
        </footer>
      </div>

      {/* Tweaks panel */}
      <TweaksPanel title="Tweaks">
        <TweakSection title="主题">
          <TweakRadio
            label="背景"
            value={tweaks.theme}
            onChange={(v) => setTweak("theme", v)}
            options={[
              { value: "dark", label: "暗色" },
              { value: "light", label: "浅色" },
            ]}
          />
        </TweakSection>
        <TweakSection title="字体">
          <TweakRadio
            label="中文衬线"
            value={tweaks.serif}
            onChange={(v) => setTweak("serif", v)}
            options={[
              { value: "noto", label: "思源宋体" },
              { value: "lxgw", label: "霞鹜文楷" },
            ]}
          />
        </TweakSection>
      </TweaksPanel>

      <style>{`
        .demo-btn {
          font-size: 11.5px;
          color: var(--text-2);
          padding: 5px 10px;
          border: 1px solid var(--line);
          border-radius: 6px;
          background: var(--bg-2);
          font-family: var(--mono);
          letter-spacing: 0.02em;
        }
        .demo-btn:hover { color: var(--text); border-color: var(--accent-line); }
      `}</style>
    </div>
  );
};

// --- Section wrapper for each screen ---
const ScreenSection = ({ id, num, title, desc, children }) => (
  <section id={id} style={{ margin: "0 auto 100px", maxWidth: APP_WIDTH }}>
    <SectionHeader num={num} title={title} desc={desc} />
    <div style={{ marginTop: 24 }}>{children}</div>
  </section>
);

const SectionHeader = ({ num, title, desc }) => (
  <div style={{ display: "flex", alignItems: "baseline", gap: 16, paddingLeft: 4 }}>
    <span style={{
      fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)",
      letterSpacing: "0.08em",
    }}>SCREEN {num}</span>
    <h2 style={{
      fontFamily: "var(--serif)", fontWeight: 500,
      fontSize: 24, color: "var(--text)", margin: 0,
    }}>{title}</h2>
    <span style={{ fontSize: 12, color: "var(--text-3)" }}>{desc}</span>
  </div>
);

// --- Tokens overview ---
const TokensPanel = () => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 16 }}>
    <TokCard title="背景" rows={[
      ["bg",      "#0E0E10 / #FAF9F6"],
      ["bg-2",    "#15141A / #F4F2EC"],
      ["bg-3",    "#1A1920 / #EFEDE6"],
      ["bg-elev", "#1F1E26 / #FFFFFF"],
    ]} swatches={["var(--bg)","var(--bg-2)","var(--bg-3)","var(--bg-elev)"]} />
    <TokCard title="文字" rows={[
      ["text",   "主体"],
      ["text-2", "次要"],
      ["text-3", "辅助"],
      ["text-4", "最弱 / 时间戳"],
    ]} swatches={["var(--text)","var(--text-2)","var(--text-3)","var(--text-4)"]} />
    <TokCard title="强调与线" rows={[
      ["accent",       "琥珀 #C8945A"],
      ["accent-soft",  "rgba 14%"],
      ["line",         "细线 1px"],
      ["line-strong",  "强线"],
    ]} swatches={["var(--accent)","var(--accent-soft)","var(--line)","var(--line-strong)"]} />
    <TokCard title="字号 · 圆角 · 间距" rows={[
      ["体感",  "11 · 13 · 15 · 18 · 24 · 30"],
      ["圆角",  "6 · 10 · 12"],
      ["间距",  "组件 24 · 区块 40–64"],
      ["动效",  "120–220ms · ease-out"],
    ]} swatches={[]} />
  </div>
);

const TokCard = ({ title, rows, swatches }) => (
  <div style={{
    border: "1px solid var(--line)",
    borderRadius: 10,
    padding: "14px 14px 12px",
    background: "var(--bg-2)",
  }}>
    <div className="section-title" style={{ marginBottom: 10 }}>{title}</div>
    {swatches.length > 0 && (
      <div style={{ display: "flex", gap: 4, marginBottom: 10 }}>
        {swatches.map((sw, i) => (
          <div key={i} style={{
            flex: 1, height: 22,
            background: sw,
            border: "1px solid var(--line)",
            borderRadius: 4,
          }} />
        ))}
      </div>
    )}
    {rows.map(([k, v], i) => (
      <div key={i} style={{
        display: "flex", justifyContent: "space-between",
        padding: "4px 0",
        fontSize: 11.5,
        borderBottom: i < rows.length - 1 ? "1px solid var(--line)" : "none",
      }}>
        <span style={{ fontFamily: "var(--mono)", color: "var(--text-3)" }}>{k}</span>
        <span style={{ color: "var(--text-2)" }}>{v}</span>
      </div>
    ))}
  </div>
);

// --- Mount ---
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
