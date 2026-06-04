"use client";

import { pool } from "@/lib/db";
import SearchForm from "@/app/components/SearchForm";
import { useEffect, useRef } from "react";
import type { Car } from "@/lib/models/car.model";

// ── Animated counter hook ─────────────────────────────────────
function useCountUp(target: number, duration = 1800) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let start = 0;
    const step = target / (duration / 16);
    const tick = () => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start).toLocaleString();
      if (start < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return ref;
}

// ── SVG VTEC logo mark ────────────────────────────────────────
function HondaH({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect width="64" height="64" rx="6" fill="#CC0000" />
      <path
        d="M10 14h8v13h14V14h8v36h-8V34H18v16h-8V14z"
        fill="white"
      />
    </svg>
  );
}

// ── Red diagonal accent line ──────────────────────────────────
function DiagonalLine() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: "15%",
        width: "2px",
        height: "100%",
        background: "linear-gradient(to bottom, transparent, #CC0000 30%, #CC0000 70%, transparent)",
        transform: "skewX(-8deg)",
        opacity: 0.4,
      }}
    />
  );
}

// ── Stat card ─────────────────────────────────────────────────
function StatCard({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) {
  const ref = useCountUp(value);
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "4px",
      padding: "0 32px",
      borderLeft: "1px solid rgba(204,0,0,0.3)",
    }}>
      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "42px", letterSpacing: "2px", color: "#CC0000", lineHeight: 1 }}>
        <span ref={ref}>0</span>{suffix}
      </span>
      <span style={{ fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>
        {label}
      </span>
    </div>
  );
}

// ── Feature pill ──────────────────────────────────────────────
function FeaturePill({ icon, text }: { icon: string; text: string }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "10px 20px",
      border: "1px solid rgba(204,0,0,0.25)",
      borderRadius: "2px",
      background: "rgba(204,0,0,0.05)",
      backdropFilter: "blur(4px)",
      transition: "border-color 0.2s, background 0.2s",
    }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(204,0,0,0.7)";
        (e.currentTarget as HTMLDivElement).style.background = "rgba(204,0,0,0.12)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(204,0,0,0.25)";
        (e.currentTarget as HTMLDivElement).style.background = "rgba(204,0,0,0.05)";
      }}
    >
      <span style={{ fontSize: "18px" }}>{icon}</span>
      <span style={{ fontSize: "12px", letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
        {text}
      </span>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────
export default function Home({ cars }: { cars: Car[] }) {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "white",
      fontFamily: "'Inter', system-ui, sans-serif",
      overflowX: "hidden",
    }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600&display=swap');

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes pulse-red {
          0%, 100% { opacity: 0.6; }
          50%       { opacity: 1; }
        }

        .hero-tagline { animation: fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.1s both; }
        .hero-title   { animation: fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.25s both; }
        .hero-sub     { animation: fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.4s both; }
        .hero-cta     { animation: fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.55s both; }
        .hero-stats   { animation: fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.7s both; }
        .hero-pills   { animation: fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.85s both; }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 36px;
          background: #CC0000;
          color: white;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
          transition: background 0.2s, transform 0.15s;
          text-decoration: none;
        }
        .cta-btn:hover { background: #e60000; transform: translateY(-2px); }

        .cta-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 36px;
          background: transparent;
          color: rgba(255,255,255,0.8);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          border: 1px solid rgba(255,255,255,0.2);
          cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
          transition: border-color 0.2s, color 0.2s, transform 0.15s;
          text-decoration: none;
        }
        .cta-btn-ghost:hover { border-color: rgba(255,255,255,0.6); color: white; transform: translateY(-2px); }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 48px",
        height: "64px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,10,10,0.85)",
        backdropFilter: "blur(12px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <HondaH size={32} />
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", letterSpacing: "3px", color: "white" }}>
            HONDA<span style={{ color: "#CC0000" }}>SWAPS</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["Database", "Swaps", "Community", "Blog"].map(item => (
            <a key={item} href="#" style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "white")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px 48px 80px",
        overflow: "hidden",
      }}>
        {/* Background grid */}
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(204,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(204,0,0,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)",
        }} />

        {/* Big background H watermark */}
        <div style={{
          position: "absolute",
          right: "-4%",
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(300px, 45vw, 620px)",
          lineHeight: 1,
          color: "rgba(204,0,0,0.04)",
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: "-20px",
        }}>H</div>

        {/* Diagonal accent */}
        <DiagonalLine />

        {/* Red horizontal bar */}
        <div style={{
          position: "absolute",
          left: 0,
          top: "50%",
          width: "4px",
          height: "180px",
          marginTop: "-90px",
          background: "#CC0000",
          animation: "pulse-red 3s ease-in-out infinite",
        }} />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 2, maxWidth: "780px" }}>

          <div className="hero-tagline" style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}>
            <div style={{ width: "40px", height: "1px", background: "#CC0000" }} />
            <span style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#CC0000", fontWeight: 600 }}>
              Honda Platform · JDM / USDM / EDM
            </span>
          </div>

          <h1 className="hero-title" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(64px, 9vw, 130px)",
            lineHeight: 0.9,
            letterSpacing: "2px",
            margin: "0 0 24px",
            color: "white",
          }}>
            BUILD<br />
            <span style={{ color: "#CC0000", WebkitTextStroke: "0px", marginLeft: "-4px" }}>
              YOUR
            </span>
            <br />
            <span style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)", color: "transparent" }}>
              HONDA.
            </span>
          </h1>

          <p className="hero-sub" style={{
            fontSize: "15px",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.5)",
            maxWidth: "480px",
            marginBottom: "40px",
            fontWeight: 300,
          }}>
            The most complete swap database for Honda enthusiasts. Choose your donor car, your target build, pick a category — and get every part you need with direct links.
          </p>

          <div className="hero-cta" style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "64px" }}>
            <a href="#search" className="cta-btn">
              Start Swap →
            </a>
            <a href="#" className="cta-btn-ghost">
              Browse Database
            </a>
          </div>

          {/* Stats row */}
          <div className="hero-stats" style={{
            display: "flex",
            alignItems: "center",
            gap: "0",
            flexWrap: "wrap",
          }}>
            <StatCard value={240} label="Engine Configs" suffix="+" />
            <StatCard value={1800} label="Swap Guides" suffix="+" />
            <StatCard value={12400} label="Parts Listed" suffix="+" />
            <StatCard value={38} label="Honda Models" />
          </div>
        </div>

        {/* Feature pills */}
        <div className="hero-pills" style={{
          position: "absolute",
          right: "48px",
          bottom: "80px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "flex-end",
        }}>
          <FeaturePill icon="⚡" text="Engine Swaps" />
          <FeaturePill icon="🔧" text="Brake Upgrades" />
          <FeaturePill icon="🏎" text="Suspension Kits" />
          <FeaturePill icon="🔗" text="Direct Part Links" />
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div style={{
        height: "1px",
        background: "linear-gradient(to right, transparent, rgba(204,0,0,0.5) 30%, rgba(204,0,0,0.5) 70%, transparent)",
        margin: "0 48px",
      }} />

      {/* ── SEARCH SECTION ── */}
      <section id="search" style={{
        padding: "80px 48px 120px",
        maxWidth: "900px",
        margin: "0 auto",
      }}>
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <div style={{ width: "32px", height: "1px", background: "#CC0000" }} />
            <span style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#CC0000", fontWeight: 600 }}>
              Swap Finder
            </span>
          </div>
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "52px",
            letterSpacing: "2px",
            margin: 0,
            color: "white",
          }}>
            Find Your Parts
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px", marginTop: "8px", fontWeight: 300 }}>
            Select donor and target configuration, then choose the upgrade category.
          </p>
        </div>

        {/* Inject the existing SearchForm with dark theme override */}
        <div style={{
          background: "rgba(131, 111, 199, 0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "4px",
          padding: "32px",
        }}>
          <SearchForm cars={cars} />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "32px 48px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <HondaH size={24} />
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "16px", letterSpacing: "3px", color: "rgba(255,255,255,0.4)" }}>
            HONDA<span style={{ color: "#CC0000" }}>SWAPS</span>
          </span>
        </div>
        <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", letterSpacing: "1px" }}>
          Not affiliated with Honda Motor Co.
        </span>
      </footer>
    </main>
  );
}