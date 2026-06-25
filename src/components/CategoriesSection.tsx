"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const CATEGORIES = [
  { icon: "🌐", name: "Browser", count: 84, color: "em", desc: "Chrome, Firefox, Edge add-ons" },
  { icon: "💻", name: "IDE / Code", count: 67, color: "pu", desc: "VS Code, JetBrains, Vim plugins" },
  { icon: "🖥️", name: "Desktop", count: 41, color: "bl", desc: "macOS, Windows, Linux tools" },
  { icon: "🔒", name: "Security", count: 28, color: "em", desc: "Privacy, encryption, auditing" },
  { icon: "🎨", name: "Design", count: 33, color: "pu", desc: "Color, typography, mockup tools" },
  { icon: "📊", name: "Analytics", count: 19, color: "bl", desc: "Traffic, heatmaps, A/B testing" },
];

type Color = "em" | "pu" | "bl";

const colorMap: Record<Color, { icon: string; text: string; border: string; glow: string }> = {
  em: { icon: "rgba(16,185,129,0.1)", text: "#34d399", border: "rgba(16,185,129,0.25)", glow: "rgba(16,185,129,0.08)" },
  pu: { icon: "rgba(139,92,246,0.1)", text: "#a78bfa", border: "rgba(139,92,246,0.25)", glow: "rgba(139,92,246,0.08)" },
  bl: { icon: "rgba(59,130,246,0.1)", text: "#60a5fa", border: "rgba(59,130,246,0.25)", glow: "rgba(59,130,246,0.08)" },
};

// Parallax number counter
function CountUp({ target, inView }: { target: number; inView: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 25);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <>{count}</>;
}

export default function CategoriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="py-24 px-[5%] relative overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Parallax accent blob */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 500, height: 500,
          background: "radial-gradient(circle, rgba(139,92,246,0.08), transparent 70%)",
          right: -150, top: -100,
          transform: `translateY(${scrollY * 0.05}px)`,
          transition: "transform 0.1s linear",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal direction="up" className="mb-12">
          <div className="text-xs font-semibold tracking-[0.2em] uppercase text-em mb-3">Browse by type</div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white">Find what you need</h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {CATEGORIES.map((cat, i) => {
            const c = colorMap[cat.color as Color];
            return (
              <Reveal key={cat.name} delay={i * 70} direction="up">
                <div
                  className="group rounded-2xl p-6 cursor-pointer transition-all duration-300"
                  style={{
                    background: "var(--bg3)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = "translateY(-4px)";
                    el.style.borderColor = c.border;
                    el.style.background = "var(--bg4)";
                    el.style.boxShadow = `0 16px 40px ${c.glow}`;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = "translateY(0)";
                    el.style.borderColor = "rgba(255,255,255,0.06)";
                    el.style.background = "var(--bg3)";
                    el.style.boxShadow = "none";
                  }}
                >
                  {/* Icon + count row */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                      style={{ background: c.icon }}
                    >
                      {cat.icon}
                    </div>
                    <div
                      className="font-display text-2xl font-bold tabular-nums"
                      style={{ color: c.text }}
                    >
                      <CountUp target={cat.count} inView={inView} />
                    </div>
                  </div>

                  <div className="font-display text-base font-semibold text-white mb-1">{cat.name}</div>
                  <div className="text-xs text-slate-500 leading-relaxed">{cat.desc}</div>

                  {/* Bottom accent line */}
                  <div
                    className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                    style={{ background: `linear-gradient(90deg, ${c.text}40, transparent)` }}
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
