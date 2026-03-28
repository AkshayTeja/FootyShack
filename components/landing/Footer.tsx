const FOOTER_LINKS = ["Privacy", "Terms", "Contact"];

export default function Footer() {
  return (
    <footer
      style={{ borderTop: "1px solid var(--border)", padding: "32px 24px" }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "24px",
              height: "24px",
              background: "var(--volt)",
              borderRadius: "2px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
            }}
          >
            ⚽
          </div>
          <span
            className="font-display"
            style={{
              fontWeight: 800,
              fontSize: "1rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Footy<span style={{ color: "var(--volt)" }}>Shack</span>
          </span>
        </div>

        {/* Copyright */}
        <span
          className="font-mono"
          style={{
            fontSize: "0.7rem",
            color: "var(--muted)",
            letterSpacing: "0.05em",
          }}
        >
          © 2025 FootyShack — Bangalore Football Community
        </span>

        {/* Links */}
        <div style={{ display: "flex", gap: "24px" }}>
          {FOOTER_LINKS.map((link) => (
            <a
              key={link}
              className="font-mono"
              href="#"
              style={{
                fontSize: "0.72rem",
                color: "var(--muted)",
                textDecoration: "none",
                letterSpacing: "0.05em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--volt)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--muted)")
              }
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
