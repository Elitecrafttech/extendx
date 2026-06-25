"use client";
import Reveal from "./Reveal";

const EXTENSIONS = [
  { icon: "⚡", name: "SpeedTab Pro", version: "v2.4.1", platform: "Chrome / Firefox", desc: "Replace your new tab with a lightning-fast dashboard. Bookmarks, todos, weather, and focus timers — all in one clean view.", tags: ["Productivity", "Browser"], downloads: "3.2k", color: "em" },
  { icon: "🎨", name: "ThemeForge", version: "v1.8.0", platform: "VS Code", desc: "Generate custom editor themes from any image or color palette. Live preview, token-level control, export to JSON.", tags: ["Design", "VS Code"], downloads: "1.9k", color: "pu" },
  { icon: "🔒", name: "VaultClip", version: "v3.0.2", platform: "Desktop", desc: "Encrypted clipboard manager. Save, search, and auto-fill passwords, code snippets, and notes. Works offline, zero cloud.", tags: ["Security", "Desktop"], downloads: "4.1k", color: "bl" },
  { icon: "📊", name: "DataLens", version: "v1.2.0", platform: "Chrome", desc: "Overlay real-time analytics on any webpage. See traffic estimates, tech stacks, and performance metrics while you browse.", tags: ["Analytics", "Browser"], downloads: "2.7k", color: "em" },
  { icon: "🤖", name: "SnipBot", version: "v4.1.3", platform: "VS Code / JetBrains", desc: "Smart code snippet manager with fuzzy search. Import from GitHub Gists, organize by tags, insert in one keystroke.", tags: ["Developer", "IDE"], downloads: "5.8k", color: "pu" },
  { icon: "🌐", name: "LocaleSwap", version: "v2.0.1", platform: "Chrome / Firefox", desc: "Test your web app in any locale instantly. Switch language, currency, and date formats without changing system settings.", tags: ["Testing", "i18n"], downloads: "1.4k", color: "bl" },
];

type Color = "em" | "pu" | "bl";

const colorMap: Record<Color, { icon: string; tag: string; dl: string; topBar: string; glow: string; border: string }> = {
  em: { icon: "rgba(16,185,129,0.1)", tag: "rgba(16,185,129,0.1)", dl: "#34d399", topBar: "linear-gradient(90deg,#10b981,#3b82f6)", glow: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.28)" },
  pu: { icon: "rgba(139,92,246,0.1)", tag: "rgba(139,92,246,0.1)", dl: "#a78bfa", topBar: "linear-gradient(90deg,#8b5cf6,#3b82f6)", glow: "rgba(139,92,246,0.12)", border: "rgba(139,92,246,0.28)" },
  bl: { icon: "rgba(59,130,246,0.1)", tag: "rgba(59,130,246,0.1)", dl: "#60a5fa", topBar: "linear-gradient(90deg,#3b82f6,#10b981)", glow: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.28)" },
};

function ExtCard({ ext, index }: { ext: typeof EXTENSIONS[0]; index: number }) {
  const c = colorMap[ext.color as Color];
  return (
    <Reveal delay={index * 80} direction="up">
      <div
        className="ext-card group"
        style={{
          height: "100%",
          "--hover-glow": c.glow,
          "--hover-border": c.border,
        } as React.CSSProperties}
        onMouseEnter={(e) => {
          const el = e.currentTarget;
          el.style.transform = "translateY(-5px)";
          el.style.boxShadow = `0 20px 50px ${c.glow}`;
          el.style.borderColor = c.border;
          const bar = el.querySelector(".top-bar") as HTMLElement;
          if (bar) bar.style.opacity = "1";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget;
          el.style.transform = "translateY(0)";
          el.style.boxShadow = "none";
          el.style.borderColor = "rgba(255,255,255,0.07)";
          const bar = el.querySelector(".top-bar") as HTMLElement;
          if (bar) bar.style.opacity = "0";
        }}
      >
        {/* Top accent bar */}
        <div
          className="top-bar absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-300"
          style={{ background: c.topBar, opacity: 0 }}
        />

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ background: c.icon }}
          >
            {ext.icon}
          </div>
          <div>
            <div className="font-display text-base font-semibold text-white leading-tight">{ext.name}</div>
            <div className="text-xs text-slate-500 mt-0.5">{ext.version} · {ext.platform}</div>
          </div>
        </div>

        {/* Desc */}
        <p className="text-sm text-slate-400 leading-relaxed mb-5">{ext.desc}</p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {ext.tags.map((t) => (
              <span
                key={t}
                className="text-xs font-medium px-2.5 py-1 rounded-full"
                style={{ background: c.tag, color: c.dl, border: `1px solid ${c.border}` }}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">{ext.downloads}</span>
            <button
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "white" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = c.icon;
                (e.currentTarget as HTMLElement).style.borderColor = c.border;
                (e.currentTarget as HTMLElement).style.color = c.dl;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.color = "white";
              }}
            >
              ↓
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function ExtensionsSection() {
  return (
    <section id="extensions" className="py-24 px-[5%]" style={{ background: "var(--bg2)" }}>
      <div className="max-width-wrapper" style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <Reveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-em mb-3">Featured</div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-white mb-3">Top extensions this week</h2>
            <p className="text-slate-400 text-base max-w-md leading-relaxed">
              Handpicked tools developers, designers, and power users keep coming back to.
            </p>
          </div>
          <div className="relative flex-shrink-0" style={{ width: 240 }}>
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">🔍</span>
            <input
              type="text"
              placeholder="Search extensions…"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-500 outline-none"
              style={{ background: "var(--bg3)", border: "1px solid rgba(255,255,255,0.07)", fontFamily: "var(--font-inter)", transition: "border-color 0.2s, box-shadow 0.2s" }}
              onFocus={(e) => { e.target.style.borderColor = "rgba(16,185,129,0.4)"; e.target.style.boxShadow = "0 0 0 3px rgba(16,185,129,0.08)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.07)"; e.target.style.boxShadow = "none"; }}
            />
          </div>
        </Reveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXTENSIONS.map((ext, i) => <ExtCard key={ext.name} ext={ext} index={i} />)}
        </div>

        {/* View all */}
        <Reveal direction="fade" delay={200} className="text-center mt-12">
          <button
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-white"
            style={{ background: "var(--bg4)", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "var(--font-space)", transition: "border-color 0.2s, background 0.2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(16,185,129,0.3)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
          >
            View all extensions →
          </button>
        </Reveal>
      </div>
    </section>
  );
}
