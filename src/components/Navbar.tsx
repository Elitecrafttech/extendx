"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] h-16"
      style={{
        background: scrolled ? "rgba(8,12,20,0.97)" : "rgba(8,12,20,0.6)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        transition: "background 0.4s",
      }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-white no-underline">
        <span
          className="w-2 h-2 rounded-full bg-em"
          style={{ boxShadow: "0 0 10px #10b981", animation: "pulse-dot 2s ease-in-out infinite" }}
        />
        ExtendX
      </Link>

      {/* Links */}
      <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
        {["Extensions", "Categories", "Developers", "Docs"].map((l) => (
          <li key={l}>
            <Link
              href={`#${l.toLowerCase()}`}
              className="text-sm text-slate-400 hover:text-white transition-colors no-underline font-sans"
            >
              {l}
            </Link>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href="#extensions"
        className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold text-white no-underline"
        style={{
          background: "linear-gradient(135deg, #10b981, #3b82f6)",
          transition: "opacity 0.2s, transform 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateY(-1px)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
      >
        Browse Extensions
      </Link>
    </nav>
  );
}
