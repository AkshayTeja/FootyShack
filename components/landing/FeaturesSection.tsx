import {
  Users,
  Zap,
  Crown,
  MapPin,
  Trophy,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { FEATURES } from "../../lib/constants";

const ICON_MAP: Record<string, LucideIcon> = {
  Users,
  Zap,
  Crown,
  MapPin,
  Trophy,
  ChevronRight,
};

export default function FeaturesSection() {
  return (
    <section
      style={{ padding: "120px 24px", maxWidth: "1280px", margin: "0 auto" }}
    >
      {/* Header */}
      <div style={{ marginBottom: "64px" }}>
        <span
          className="section-badge"
          style={{ marginBottom: "16px", display: "block" }}
        >
          What's inside
        </span>
        <h2
          className="font-display"
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          Built for the <span style={{ color: "var(--volt)" }}>real fan.</span>
        </h2>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1px",
          background: "var(--border)",
        }}
      >
        {FEATURES.map((f) => {
          const Icon = ICON_MAP[f.iconName];
          return (
            <div
              key={f.num}
              className="feature-card"
              style={{
                borderRadius: 0,
                border: "none",
                background: "var(--charcoal)",
                position: "relative",
              }}
            >
              <div className="corner-accent" />

              <div
                className="font-mono"
                style={{
                  fontSize: "0.65rem",
                  color: "var(--muted)",
                  letterSpacing: "0.15em",
                  marginBottom: "24px",
                }}
              >
                {f.num}
              </div>

              <div
                style={{
                  width: "44px",
                  height: "44px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                  color: f.color,
                  borderRadius: "2px",
                }}
              >
                {Icon && <Icon size={24} />}
              </div>

              <h3
                className="font-display"
                style={{
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.02em",
                  marginBottom: "12px",
                  color: "white",
                }}
              >
                {f.title}
              </h3>

              <p
                style={{
                  fontSize: "0.88rem",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.7,
                  fontWeight: 300,
                }}
              >
                {f.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
