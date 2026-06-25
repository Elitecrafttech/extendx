"use client";

const ROW_1 = [
  { icon: "🌐", name: "SpeedTab Pro", tag: "Browser", color: "em" },
  { icon: "🎨", name: "ThemeForge", tag: "VS Code", color: "pu" },
  { icon: "🔒", name: "VaultClip", tag: "Desktop", color: "bl" },
  { icon: "📊", name: "DataLens", tag: "Chrome", color: "em" },
  { icon: "🤖", name: "SnipBot", tag: "IDE", color: "pu" },
  { icon: "🌐", name: "LocaleSwap", tag: "Firefox", color: "bl" },
  { icon: "⚡", name: "QuickLaunch", tag: "Desktop", color: "em" },
  { icon: "🧩", name: "DevDock", tag: "Chrome", color: "pu" },
];

const ROW_2 = [
  { icon: "🔍", name: "PageInspect", tag: "Browser", color: "bl" },
  { icon: "📝", name: "NoteStack", tag: "Desktop", color: "em" },
  { icon: "🎯", name: "FocusFlow", tag: "VS Code", color: "pu" },
  { icon: "🔗", name: "LinkTree Pro", tag: "Chrome", color: "bl" },
  { icon: "🧪", name: "TestPilot", tag: "JetBrains", color: "em" },
  { icon: "🌈", name: "ColorSense", tag: "Browser", color: "pu" },
  { icon: "📦", name: "BundleWatch", tag: "IDE", color: "bl" },
  { icon: "🔧", name: "ConfigKit", tag: "Desktop", color: "em" },
];

type Color = "em" | "pu" | "bl";

const colorMap: Record<Color, { bg: string; border: string; text: string; glow: string }> = {
  em: { bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.2)", text: "#34d399", glow: "rgba(16,185,129,0.1)" },
  pu: { bg: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.2)", text: "#a78bfa", glow: "rgba(139,92,246,0.1)" },
  bl: { bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)", text: "#60a5fa", glow: "rgba(59,130,246,0.1)" },
};

function MarqueeItem({ icon, name, tag, color }: { icon: string; name: string; tag: string; color: Color }) {
  const c = colorMap[color];
  return (
    <div
      className="flex items-center gap-3 mx-3 px-4 py-3 rounded-2xl cursor-pointer flex-shrink-0"
      style={{
        background: "rgba(13,18,32,0.9)",
        border: `1px solid ${c.border}`,
        boxShadow: `0 4px 20px ${c.glow}`,
        transition: "transform 0.2s, box-shadow 0.2s",
        minWidth: "175px",
        backdropFilter: "blur(8px)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "scale(1.05) translateY(-2px)";
        (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 30px ${c.glow.replace("0.1", "0.25")}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "scale(1) translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 20px ${c.glow}`;
      }}
    >
      <span
        className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
        style={{ background: c.bg }}
      >
        {icon}
      </span>
      <div>
        <div className="text-sm font-semibold text-white font-display leading-tight">{name}</div>
        <div className="text-xs mt-0.5" style={{ color: c.text }}>{tag}</div>
      </div>
    </div>
  );
}

function MarqueeStrip({ items, reverse }: { items: typeof ROW_1; reverse?: boolean }) {
  const doubled = [...items, ...items]; // duplicate for seamless loop
  return (
    <div className="overflow-hidden py-1.5" style={{ mask: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}>
      <div className={`marquee-track ${reverse ? "strip-right" : "strip-left"}`} style={{ display: "flex" }}>
        {doubled.map((item, i) => (
          <MarqueeItem key={i} icon={item.icon} name={item.name} tag={item.tag} color={item.color as Color} />
        ))}
      </div>
    </div>
  );
}

export default function MarqueeSection() {
  return (
    <section
      className="py-16 relative overflow-hidden"
      style={{ background: "var(--bg2)", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
    >
      {/* Section label */}
      <div className="text-center mb-10 px-[5%]">
        <div className="text-xs font-semibold tracking-[0.2em] uppercase text-em mb-2">Browse by type</div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-white">
          Everything in one place
        </h2>
      </div>

      {/* Two rows scrolling opposite directions */}
      <div className="space-y-4">
        <MarqueeStrip items={ROW_1} reverse={false} />
        <MarqueeStrip items={ROW_2} reverse={true} />
      </div>

      {/* Bottom fade hint */}
      <div className="mt-10 flex justify-center">
        <a
          href="#categories"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white no-underline transition-colors"
          style={{ fontFamily: "var(--font-space)" }}
        >
          See all categories →
        </a>
      </div>
    </section>
  );
}
