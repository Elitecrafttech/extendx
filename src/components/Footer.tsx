"use client";
import Link from "next/link";

const LINKS = {
  Product: ["Browse", "New Releases", "Top Charts", "Collections"],
  Developers: ["Publish", "Docs", "CLI Reference", "API"],
  Company: ["About", "Blog", "Privacy", "Terms"],
};

export default function Footer() {
  return (
    <footer
      className="relative z-10 px-[5%] pt-16 pb-10"
      style={{ background: "var(--bg2)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-display text-xl font-bold text-white mb-4">
              <span
                className="w-2 h-2 rounded-full bg-em"
                style={{ boxShadow: "0 0 10px #10b981" }}
              />
              ExtendX
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-[220px]">
              The home for extensions that actually work. Built for developers, used by everyone.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-500 mb-5">{title}</h4>
              <ul className="space-y-3 list-none p-0 m-0">
                {links.map((l) => (
                  <li key={l}>
                    <Link
                      href="#"
                      className="text-sm text-slate-400 hover:text-white transition-colors no-underline"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs text-slate-600">© 2026 ExtendX. Built for builders.</p>
          <div className="flex gap-3">
            {["⌥", "𝕏", "◈"].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 no-underline text-base transition-all duration-200"
                style={{ border: "1px solid rgba(255,255,255,0.08)", background: "transparent" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(16,185,129,0.4)";
                  (e.currentTarget as HTMLElement).style.color = "#34d399";
                  (e.currentTarget as HTMLElement).style.background = "rgba(16,185,129,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLElement).style.color = "";
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
