"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const CODE_LINES = [
  { text: "# submit your extension", color: "#4a5568" },
  { text: "", color: "" },
  { text: "extendx init", color: "#34d399" },
  { text: "  → Name your extension", color: "#4a5568" },
  { text: "  → Select platform", color: "#4a5568" },
  { text: "  → Add description + tags", color: "#4a5568" },
  { text: "", color: "" },
  { text: "extendx publish --version 1.0.0", color: "#a78bfa" },
  { text: "", color: "" },
  { text: "✓ Extension live on ExtendX", color: "#34d399" },
  { text: "✓ Download page created", color: "#34d399" },
  { text: "✓ Analytics dashboard ready", color: "#34d399" },
];

function AnimatedCode({ visible }: { visible: boolean }) {
  const [lines, setLines] = useState<number>(0);

  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const t = setInterval(() => {
      i++;
      setLines(i);
      if (i >= CODE_LINES.length) clearInterval(t);
    }, 90);
    return () => clearInterval(t);
  }, [visible]);

  return (
    <div
      className="rounded-2xl p-7 font-mono text-sm leading-[1.85]"
      style={{
        background: "var(--bg)",
        border: "1px solid rgba(255,255,255,0.07)",
        minHeight: 280,
      }}
    >
      {CODE_LINES.slice(0, lines).map((line, i) => (
        <div key={i} style={{ color: line.color || "transparent", minHeight: "1.6em" }}>
          {line.text || "\u00A0"}
          {i === lines - 1 && (
            <span
              className="inline-block w-2 h-4 ml-0.5 align-middle"
              style={{ background: "#34d399", animation: "blink 1s step-end infinite" }}
            />
          )}
        </div>
      ))}
      <style jsx>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </div>
  );
}

export default function DevSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="developers" className="py-24 px-[5%]" style={{ background: "var(--bg)" }}>
      <div ref={ref} style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          className="rounded-3xl p-12 md:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative overflow-hidden"
          style={{
            background: "var(--bg3)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {/* BG accent */}
          <div
            className="absolute pointer-events-none"
            style={{
              top: -120, right: -120,
              width: 400, height: 400,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(139,92,246,0.1), transparent 70%)",
            }}
          />
          <div
            className="absolute pointer-events-none"
            style={{
              bottom: -80, left: -80,
              width: 300, height: 300,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(16,185,129,0.07), transparent 70%)",
            }}
          />

          <Reveal direction="left">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-em mb-4">For developers</div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-white mb-5 leading-tight">
              Ship your extension<br />to thousands
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-8 max-w-md">
              Join builders publishing on ExtendX. Your extension gets a dedicated page, version history, download analytics, and a CLI for seamless deploys.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {[
                { icon: "📄", text: "Dedicated extension page with screenshots" },
                { icon: "📈", text: "Download analytics and user feedback" },
                { icon: "🔄", text: "Version history with one-click rollback" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-slate-400">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                    style={{ background: "rgba(16,185,129,0.1)" }}
                  >
                    {icon}
                  </span>
                  {text}
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white no-underline"
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
                boxShadow: "0 4px 20px rgba(139,92,246,0.25)",
                fontFamily: "var(--font-space)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(139,92,246,0.35)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(139,92,246,0.25)"; }}
            >
              Start publishing →
            </a>
          </Reveal>

          <Reveal direction="right" delay={150}>
            <AnimatedCode visible={inView} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
