import { MapPin, ArrowRight } from "lucide-react";
import { LOCALITIES } from "../../lib/constants";

type LocalitiesSectionProps = {
  onEnterShack: () => void;
};

export default function LocalitiesSection({
  onEnterShack,
}: LocalitiesSectionProps) {
  return (
    <section
      style={{ padding: "0 24px 120px", maxWidth: "1280px", margin: "0 auto" }}
    >
      {/* Section header */}
      <div
        style={{
          marginBottom: "48px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <span
            className="section-badge"
            style={{ marginBottom: "12px", display: "block" }}
          >
            Community
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
            }}
          >
            Your Neighborhood.
            <br />
            <span style={{ color: "var(--volt)" }}>Your War Room.</span>
          </h2>
        </div>
        <span
          className="font-mono"
          style={{ fontSize: "0.78rem", color: "var(--muted)" }}
        >
          {LOCALITIES.length} localities active
        </span>
      </div>

      {/* Locality tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {LOCALITIES.map((loc) => (
          <button key={loc} className="locality-tag">
            <MapPin
              size={10}
              style={{ display: "inline", marginRight: "6px" }}
            />
            {loc}
          </button>
        ))}
      </div>

      {/* CTA banner */}
      <div
        style={{
          marginTop: "80px",
          padding: "32px",
          background: "var(--charcoal)",
          border: "1px solid var(--border)",
          borderRadius: "2px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
          flexWrap: "wrap",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="corner-accent" />
        <div className="corner-accent-bl" />
        {/* Glow orb */}
        <div
          style={{
            position: "absolute",
            right: "-40px",
            top: "-40px",
            width: "200px",
            height: "200px",
            background:
              "radial-gradient(circle, rgba(204,255,0,0.06), transparent)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        <div>
          <h3
            className="font-display"
            style={{
              fontSize: "1.8rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.02em",
              marginBottom: "8px",
            }}
          >
            Ready to represent?
          </h3>
          <p
            style={{
              fontSize: "0.88rem",
              color: "rgba(255,255,255,0.45)",
              fontWeight: 300,
            }}
          >
            Join 2,400+ fans already in the shack.
          </p>
        </div>

        <button
          className="btn-volt"
          onClick={onEnterShack}
          style={{ flexShrink: 0 }}
        >
          Enter the Shack <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
