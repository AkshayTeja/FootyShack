import { STATS } from "../../lib/constants";

export default function StatsBar() {
  return (
    <section
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--charcoal)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "40px 24px",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
        }}
      >
        {STATS.map((s, i) => (
          <div
            key={s.label}
            style={{
              padding: "0 32px",
              borderRight:
                i < STATS.length - 1 ? "1px solid var(--border)" : "none",
              textAlign: "center",
            }}
          >
            <div className="stat-val stat-animate">{s.value}</div>
            <div
              className="font-mono"
              style={{
                fontSize: "0.72rem",
                color: "var(--muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginTop: "6px",
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
