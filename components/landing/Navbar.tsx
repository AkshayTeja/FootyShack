"use client";

import { useState, useEffect } from "react";
import { TICKER_ITEMS } from "../../lib/constants";

type NavbarProps = {
  onEnterShack: () => void;
};

export default function Navbar({ onEnterShack }: NavbarProps) {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [tickerVisible, setTickerVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerVisible(false);
      setTimeout(() => {
        setTickerIndex((i) => (i + 1) % TICKER_ITEMS.length);
        setTickerVisible(true);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="nav-bar">
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              background: "var(--volt)",
              borderRadius: "2px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
            }}
          >
            ⚽
          </div>
          <span
            className="font-display"
            style={{
              fontSize: "1.4rem",
              fontWeight: 800,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Footy<span style={{ color: "var(--volt)" }}>Shack</span>
          </span>
        </div>

        {/* Ticker */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flex: 1,
            maxWidth: "420px",
            margin: "0 40px",
            overflow: "hidden",
          }}
        >
          <span className="live-badge">
            <span className="live-dot" />
            Live
          </span>
          <span
            className={`ticker-text font-mono ${!tickerVisible ? "hidden" : ""}`}
            style={{
              fontSize: "0.72rem",
              color: "rgba(255,255,255,0.5)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {TICKER_ITEMS[tickerIndex]}
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            className="font-mono"
            style={{
              fontSize: "0.78rem",
              color: "var(--muted)",
              background: "none",
              border: "none",
              cursor: "pointer",
              letterSpacing: "0.05em",
            }}
          >
            Login
          </button>
          <button
            className="btn-volt"
            style={{ padding: "8px 20px", fontSize: "0.82rem" }}
            onClick={onEnterShack}
          >
            Enter the Shack
          </button>
        </div>
      </div>
    </nav>
  );
}
