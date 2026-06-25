"use client";
import { useEffect, useRef, useState } from "react";

const WORDS = ["Browser", "IDE", "Desktop", "Workflow", "Developer"];

function RotatingWord() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % WORDS.length);
        setVisible(true);
      }, 300);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="grad-text inline-block"
      style={{
        transition: "opacity 0.3s, transform 0.3s",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        minWidth: "260px",
        display: "inline-block",
      }}
    >
      {WORDS[index]}
    </span>
  );
}

// Floating extension card
function FloatCard({
  icon, name, tag, color, style, delay,
}: {
  icon: string; name: string; tag: string;
  color: "em" | "pu" | "bl"; style: React.CSSProperties; delay: number;
}) {
  const colors = {
    em: { bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.25)", text: "#34d399" },
    pu: { bg: "rgba(139,92,246,0.1)", border: "rgba(139,92,246,0.25)", text: "#a78bfa" },
    bl: { bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.25)", text: "#60a5fa" },
  }[color];

  return (
    <div
      className="absolute select-none"
      style={{
        ...style,
        animation: `float ${5 + delay * 0.7}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    >
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-2xl backdrop-blur-md"
        style={{
          background: "rgba(13,18,32,0.85)",
          border: `1px solid ${colors.border}`,
          boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${colors.border}`,
          minWidth: "160px",
        }}
      >
        <span
          className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
          style={{ background: colors.bg }}
        >
          {icon}
        </span>
        <div>
          <div className="text-sm font-semibold text-white font-display leading-tight">{name}</div>
          <div className="text-xs mt-0.5" style={{ color: colors.text }}>{tag}</div>
        </div>
      </div>
    </div>
  );
}

// Animated ring
function Ring({ size, color, delay }: { size: number; color: string; delay: number }) {
  return (
    <div
      className="absolute rounded-full border"
      style={{
        width: size, height: size,
        borderColor: color,
        opacity: 0.12,
        animation: `spin ${18 + delay * 4}s linear infinite`,
        animationDelay: `${delay}s`,
        animationDirection: delay % 2 === 0 ? "normal" : "reverse",
        left: "50%", top: "50%",
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}

// Glow orb
function Orb({ color, style }: { color: string; style: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        ...style,
        background: color,
        filter: "blur(90px)",
        opacity: 0.16,
      }}
    />
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  const stats = [
    { num: "240+", label: "Extensions" },
    { num: "18k", label: "Downloads" },
    { num: "4.9★", label: "Avg rating" },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: "64px" }}
    >
      {/* Background orbs */}
      <Orb color="#10b981" style={{ width: 600, height: 600, top: -200, left: -200 }} />
      <Orb color="#8b5cf6" style={{ width: 500, height: 500, top: "10%", right: -150 }} />
      <Orb color="#3b82f6" style={{ width: 400, height: 400, bottom: -100, left: "35%" }} />

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 70% 80% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-24">

        {/* ── LEFT: TEXT ── */}
        <div
          className={`transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-8"
            style={{
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.28)",
              color: "#34d399",
              letterSpacing: "0.04em",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-em"
              style={{ animation: "pulse-dot 1.5s ease-in-out infinite", boxShadow: "0 0 6px #10b981" }}
            />
            New drops every week
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl lg:text-6xl font-bold leading-[1.06] tracking-[-2px] mb-6">
            Extensions for
            <br />
            every{" "}
            <RotatingWord />
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-md">
            One place to find, install, and manage tools that actually improve how you work — browser add-ons, IDE plugins, desktop utilities.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 mb-14">
            <a
              href="#extensions"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white no-underline"
              style={{
                background: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
                boxShadow: "0 4px 20px rgba(16,185,129,0.25)",
                transition: "transform 0.2s, box-shadow 0.2s",
                fontFamily: "var(--font-space)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(16,185,129,0.35)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(16,185,129,0.25)"; }}
            >
              Explore Extensions ↓
            </a>
            <a
              href="#developers"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium text-white no-underline"
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.1)",
                transition: "border-color 0.2s, background 0.2s, transform 0.2s",
                fontFamily: "var(--font-space)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(139,92,246,0.5)"; e.currentTarget.style.background = "rgba(139,92,246,0.08)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Publish your tool →
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            {stats.map(({ num, label }) => (
              <div key={label}>
                <div
                  className="font-display text-2xl font-bold grad-text"
                  style={{ letterSpacing: "-0.5px" }}
                >
                  {num}
                </div>
                <div className="text-xs text-slate-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: VISUAL ── */}
        <div
          ref={visualRef}
          className="relative h-[520px] hidden lg:block"
          style={{
            transform: `perspective(1000px) rotateY(${mouse.x * -4}deg) rotateX(${mouse.y * 3}deg)`,
            transition: "transform 0.15s ease-out",
          }}
        >
          {/* Central spinning rings */}
          <Ring size={420} color="#10b981" delay={0} />
          <Ring size={320} color="#8b5cf6" delay={1} />
          <Ring size={220} color="#3b82f6" delay={2} />

          {/* Central glowing hub */}
          <div
            className="absolute rounded-full"
            style={{
              width: 80, height: 80,
              left: "50%", top: "50%",
              transform: "translate(-50%, -50%)",
              background: "radial-gradient(circle, rgba(139,92,246,0.6), rgba(16,185,129,0.2), transparent 70%)",
              boxShadow: "0 0 60px rgba(139,92,246,0.4), 0 0 120px rgba(16,185,129,0.15)",
            }}
          >
            <div
              className="absolute inset-0 rounded-full flex items-center justify-center font-display text-2xl font-bold"
              style={{ color: "rgba(255,255,255,0.9)" }}
            >
              ⚡
            </div>
          </div>

          {/* Floating cards */}
          <FloatCard icon="🌐" name="SpeedTab" tag="Browser · 3.2k" color="em" style={{ top: "6%", left: "50%", transform: "translateX(-50%)" }} delay={0} />
          <FloatCard icon="🎨" name="ThemeForge" tag="VS Code · 1.9k" color="pu" style={{ top: "32%", right: "0%" }} delay={1.2} />
          <FloatCard icon="🔒" name="VaultClip" tag="Desktop · 4.1k" color="bl" style={{ bottom: "14%", right: "5%" }} delay={0.6} />
          <FloatCard icon="🤖" name="SnipBot" tag="IDE · 5.8k" color="pu" style={{ bottom: "10%", left: "2%" }} delay={1.8} />
          <FloatCard icon="📊" name="DataLens" tag="Chrome · 2.7k" color="em" style={{ top: "35%", left: "-2%" }} delay={0.9} />

          {/* Connecting lines (SVG) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: 0.12 }}
          >
            <line x1="50%" y1="50%" x2="85%" y2="38%" stroke="#a78bfa" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="15%" y2="42%" stroke="#34d399" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="50%" y2="10%" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="88%" y2="78%" stroke="#34d399" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="50%" y1="50%" x2="12%" y2="82%" stroke="#a78bfa" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: 0.4, animation: "float 2.5s ease-in-out infinite" }}
      >
        <div className="text-xs text-slate-500 tracking-widest uppercase font-sans">Scroll</div>
        <div
          className="w-px h-10"
          style={{ background: "linear-gradient(to bottom, rgba(16,185,129,0.8), transparent)" }}
        />
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-14px) rotate(1deg); }
          66% { transform: translateY(7px) rotate(-1deg); }
        }
        @keyframes pulse-dot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.6; }
        }
        @keyframes spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
