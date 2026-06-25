"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const STEPS = [
  { num: "01", icon: "🔍", color: "em", title: "Find your tool", desc: "Search by keyword, filter by platform or category. Read reviews from real users before installing." },
  { num: "02", icon: "📥", color: "pu", title: "One-click install", desc: "Direct browser installs for extensions. Signed downloads for desktop apps and IDE plugins." },
  { num: "03", icon: "⚙️", color: "bl", title: "Configure", desc: "Each extension ships with sensible defaults and a setup guide. You're running in under a minute." },
  { num: "04", icon: "🚀", color: "em", title: "Stay updated", desc: "Auto-updates push silently. Changelogs live in your dashboard. Rollback to any version anytime." },
];

type Color = "em" | "pu" | "bl";
const colorMap: Record<Color, { text: string; bg: string; border: string }> = {
  em: { text: "#34d399", bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.2)" },
  pu: { text: "#a78bfa", bg: "rgba(139,92,246,0.08)", border: "rgba(139,92,246,0.2)" },
  bl: { text: "#60a5fa", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)" },
};

export default function HowSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [sectionTop, setSectionTop] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (sectionRef.current) setSectionTop(sectionRef.current.getBoundingClientRect().top + window.scrollY);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Parallax offset relative to section
  const relativeScroll = Math.max(0, scrollY - sectionTop + 400);
  const parallaxY = relativeScroll * 0.06;

  return (
    <section ref={sectionRef} className="py-24 px-[5%] relative overflow-hidden" style={{ background: "var(--bg2)" }}>
      {/* Parallax decorative element that moves with scroll */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: "5%",
          top: 60,
          transform: `translateY(${parallaxY}px)`,
          transition: "transform 0.1s linear",
          opacity: 0.5,
        }}
      >
        <div
          className="w-64 h-64 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(16,185,129,0.08), rgba(59,130,246,0.04), transparent 70%)",
            border: "1px dashed rgba(16,185,129,0.15)",
          }}
        />
      </div>

      <div className="absolute pointer-events-none"
        style={{
          left: "3%",
          bottom: 80,
          transform: `translateY(${-parallaxY * 0.7}px)`,
          transition: "transform 0.1s linear",
          opacity: 0.4,
        }}
      >
        <div
          className="w-48 h-48 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.1), transparent 70%)",
            border: "1px dashed rgba(139,92,246,0.15)",
          }}
        />
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal direction="up" className="text-center max-w-xl mx-auto mb-16">
          <div className="text-xs font-semibold tracking-[0.2em] uppercase text-em mb-3">How it works</div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white mb-4">Install in seconds</h2>
          <p className="text-slate-400 leading-relaxed">Every extension on ExtendX is one click away from running in your environment.</p>
        </Reveal>

        {/* Steps grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.07)" }}
        >
          {STEPS.map((step, i) => {
            const c = colorMap[step.color as Color];
            return (
              <Reveal key={step.num} delay={i * 100} direction="up">
                <div
                  className="p-8 h-full transition-colors duration-200"
                  style={{ background: "var(--bg3)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--bg4)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--bg3)"; }}
                >
                  <div
                    className="font-display text-5xl font-bold mb-5 select-none"
                    style={{ color: "rgba(255,255,255,0.05)", lineHeight: 1 }}
                  >
                    {step.num}
                  </div>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-4"
                    style={{ background: c.bg, border: `1px solid ${c.border}` }}
                  >
                    <span>{step.icon}</span>
                  </div>
                  <div className="font-display text-base font-semibold text-white mb-2">{step.title}</div>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
