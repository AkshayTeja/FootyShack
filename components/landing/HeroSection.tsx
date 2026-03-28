"use client";

import { ArrowRight } from "lucide-react";

type HeroSectionProps = {
  email: string;
  onEmailChange: (val: string) => void;
  onGetAccess: () => void;
};

export default function HeroSection({
  email,
  onEmailChange,
  onGetAccess,
}: HeroSectionProps) {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px 24px 80px",
        maxWidth: "1280px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* Background decorations */}
      <div className="pitch-lines" />
      <div className="hero-diagonal" />

      {/* Badge */}
      <div className="fade-in fade-in-1" style={{ marginBottom: "24px" }}>
        <span className="section-badge">Bangalore's Football Hub</span>
      </div>

      {/* Headline */}
      <div className="fade-in fade-in-2">
        <h1
          className="font-display volt-glow"
          style={{
            fontSize: "clamp(4rem, 12vw, 10rem)",
            fontWeight: 900,
            lineHeight: 0.9,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            marginBottom: "8px",
          }}
        >
          THE PITCH
        </h1>
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(4rem, 12vw, 10rem)",
            fontWeight: 900,
            lineHeight: 0.9,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            color: "var(--volt)",
            marginBottom: "8px",
          }}
        >
          IS YOURS.
        </h1>
      </div>

      {/* Stripe divider */}
      <div
        className="stripe-divider fade-in fade-in-3"
        style={{ width: "200px", margin: "32px 0" }}
      />

      {/* Subtext */}
      <p
        className="fade-in fade-in-3"
        style={{
          fontSize: "1.1rem",
          color: "rgba(255,255,255,0.55)",
          fontWeight: 300,
          maxWidth: "500px",
          lineHeight: 1.7,
          marginBottom: "48px",
          letterSpacing: "0.01em",
        }}
      >
        Your club. Your locality. Your voice.
        <br />
        The{" "}
        <strong style={{ color: "white", fontWeight: 500 }}>
          exclusive football community
        </strong>{" "}
        for real fans.
      </p>

      {/* Email CTA */}
      <div
        className="fade-in fade-in-4"
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          alignItems: "center",
          maxWidth: "500px",
        }}
      >
        <div style={{ display: "flex", flex: 1, minWidth: "220px" }}>
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") onGetAccess();
            }}
            className="volt-input font-mono"
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRight: "none",
              borderRadius: "2px 0 0 2px",
              padding: "12px 16px",
              color: "white",
              fontSize: "0.85rem",
              outline: "none",
              fontFamily: "DM Mono, monospace",
            }}
          />
          <button
            className="btn-volt"
            style={{
              borderRadius: "0 2px 2px 0",
              padding: "12px 20px",
              fontSize: "0.85rem",
              whiteSpace: "nowrap",
            }}
            onClick={onGetAccess}
          >
            Get Access <ArrowRight size={16} />
          </button>
        </div>
        <span
          className="font-mono"
          style={{
            fontSize: "0.7rem",
            color: "var(--muted)",
            letterSpacing: "0.08em",
          }}
        >
          NO SPAM. EVER.
        </span>
      </div>
    </section>
  );
}
