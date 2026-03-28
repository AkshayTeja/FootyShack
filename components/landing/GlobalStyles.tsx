export default function GlobalStyles() {
  return (
    <style jsx global>{`
      @import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;0,900;1,700;1,900&family=DM+Mono:wght@300;400;500&family=Barlow:wght@300;400;500;600&display=swap");

      :root {
        --obsidian: #0b0c0e;
        --charcoal: #1a1d23;
        --volt: #ccff00;
        --volt-dim: #a8d400;
        --grass: #4ade80;
        --white: #ffffff;
        --muted: #6b7280;
        --border: rgba(255, 255, 255, 0.07);
      }

      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      body {
        background: var(--obsidian);
        color: var(--white);
        font-family: "Barlow", sans-serif;
        overflow-x: hidden;
      }

      .font-display {
        font-family: "Barlow Condensed", sans-serif;
      }
      .font-mono {
        font-family: "DM Mono", monospace;
      }

      /* Noise overlay */
      body::before {
        content: "";
        position: fixed;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
        pointer-events: none;
        z-index: 1000;
        opacity: 0.5;
      }

      /* Grid lines background */
      .grid-bg {
        background-image:
          linear-gradient(rgba(204, 255, 0, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(204, 255, 0, 0.03) 1px, transparent 1px);
        background-size: 60px 60px;
      }

      /* Volt glow */
      .volt-glow {
        text-shadow:
          0 0 40px rgba(204, 255, 0, 0.5),
          0 0 80px rgba(204, 255, 0, 0.2);
      }

      /* Card */
      .glass-card {
        background: var(--charcoal);
        border: 1px solid var(--border);
        border-radius: 2px;
      }

      /* Ticker */
      .ticker-text {
        transition:
          opacity 0.3s ease,
          transform 0.3s ease;
      }
      .ticker-text.hidden {
        opacity: 0;
        transform: translateY(-6px);
      }

      /* Stat value */
      .stat-val {
        font-family: "Barlow Condensed", sans-serif;
        font-weight: 900;
        font-size: 3rem;
        line-height: 1;
        color: var(--volt);
      }

      /* Diagonal stripe divider */
      .stripe-divider {
        height: 4px;
        background: repeating-linear-gradient(
          -45deg,
          var(--volt),
          var(--volt) 4px,
          transparent 4px,
          transparent 12px
        );
        opacity: 0.4;
      }

      /* Locality tag */
      .locality-tag {
        background: rgba(74, 222, 128, 0.08);
        border: 1px solid rgba(74, 222, 128, 0.25);
        color: var(--grass);
        padding: 6px 16px;
        font-family: "DM Mono", monospace;
        font-size: 0.75rem;
        letter-spacing: 0.05em;
        border-radius: 2px;
        transition: all 0.2s;
        cursor: pointer;
      }
      .locality-tag:hover {
        background: rgba(74, 222, 128, 0.15);
        border-color: rgba(74, 222, 128, 0.5);
        transform: translateY(-2px);
      }

      /* Main CTA button */
      .btn-volt {
        background: var(--volt);
        color: var(--obsidian);
        font-family: "Barlow Condensed", sans-serif;
        font-weight: 800;
        font-size: 1.1rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        border: none;
        border-radius: 2px;
        padding: 14px 32px;
        cursor: pointer;
        transition: all 0.2s;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .btn-volt:hover {
        background: #d9ff1a;
        transform: translateY(-1px);
        box-shadow: 0 8px 30px rgba(204, 255, 0, 0.35);
      }
      .btn-volt:disabled {
        opacity: 0.4;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
      }

      /* Feature card */
      .feature-card {
        background: var(--charcoal);
        border: 1px solid var(--border);
        border-radius: 2px;
        padding: 32px;
        transition: all 0.3s;
        position: relative;
        overflow: hidden;
      }
      .feature-card::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: var(--volt);
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.3s ease;
      }
      .feature-card:hover::before {
        transform: scaleX(1);
      }
      .feature-card:hover {
        border-color: rgba(204, 255, 0, 0.2);
        transform: translateY(-4px);
      }

      /* Nav */
      .nav-bar {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 500;
        background: rgba(11, 12, 14, 0.85);
        backdrop-filter: blur(12px);
        border-bottom: 1px solid var(--border);
      }

      /* Animations */
      @keyframes countUp {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .stat-animate {
        animation: countUp 0.6s ease forwards;
      }

      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .fade-in {
        animation: fadeInUp 0.8s ease forwards;
      }
      .fade-in-1 {
        animation-delay: 0.1s;
        opacity: 0;
      }
      .fade-in-2 {
        animation-delay: 0.2s;
        opacity: 0;
      }
      .fade-in-3 {
        animation-delay: 0.35s;
        opacity: 0;
      }
      .fade-in-4 {
        animation-delay: 0.5s;
        opacity: 0;
      }

      /* Section badge */
      .section-badge {
        font-family: "DM Mono", monospace;
        font-size: 0.7rem;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: var(--volt);
        background: rgba(204, 255, 0, 0.08);
        border: 1px solid rgba(204, 255, 0, 0.2);
        padding: 4px 12px;
        border-radius: 2px;
        display: inline-block;
      }

      /* Volt input */
      .volt-input {
        background: rgba(255, 255, 255, 0.04) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        border-radius: 2px !important;
        color: white !important;
        font-family: "DM Mono", monospace !important;
        font-size: 0.85rem !important;
        transition: border-color 0.2s !important;
      }
      .volt-input:focus {
        border-color: rgba(204, 255, 0, 0.5) !important;
        outline: none !important;
        box-shadow: 0 0 0 3px rgba(204, 255, 0, 0.08) !important;
      }
      .volt-input::placeholder {
        color: rgba(255, 255, 255, 0.25) !important;
      }

      /* Modal overrides */
      [data-radix-dialog-content] {
        background: var(--charcoal) !important;
        border: 1px solid rgba(204, 255, 0, 0.15) !important;
        border-radius: 2px !important;
      }

      /* Select overrides */
      [data-radix-select-trigger] {
        background: rgba(255, 255, 255, 0.04) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        border-radius: 2px !important;
        color: white !important;
        font-family: "DM Mono", monospace !important;
        font-size: 0.82rem !important;
      }
      [data-radix-select-content] {
        background: #1e2128 !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        border-radius: 2px !important;
      }
      [data-radix-select-item] {
        color: rgba(255, 255, 255, 0.75) !important;
        font-family: "DM Mono", monospace !important;
        font-size: 0.82rem !important;
      }
      [data-radix-select-item]:focus,
      [data-radix-select-item][data-highlighted] {
        background: rgba(204, 255, 0, 0.1) !important;
        color: var(--volt) !important;
      }

      /* Corner accents */
      .corner-accent {
        position: absolute;
        top: 0;
        right: 0;
        width: 40px;
        height: 40px;
        border-top: 2px solid var(--volt);
        border-right: 2px solid var(--volt);
        opacity: 0.4;
      }
      .corner-accent-bl {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 40px;
        height: 40px;
        border-bottom: 2px solid var(--volt);
        border-left: 2px solid var(--volt);
        opacity: 0.4;
      }

      /* Hero decorations */
      .hero-diagonal {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 45%;
        background: linear-gradient(
          135deg,
          transparent 40%,
          rgba(204, 255, 0, 0.03) 40%
        );
        pointer-events: none;
      }
      .pitch-lines {
        position: absolute;
        inset: 0;
        background-image: radial-gradient(
          ellipse 60% 40% at 50% 50%,
          rgba(204, 255, 0, 0.04) 0%,
          transparent 70%
        );
        pointer-events: none;
      }

      /* Live badge */
      .live-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: rgba(239, 68, 68, 0.15);
        border: 1px solid rgba(239, 68, 68, 0.35);
        color: #ef4444;
        font-family: "DM Mono", monospace;
        font-size: 0.65rem;
        letter-spacing: 0.12em;
        padding: 3px 10px;
        border-radius: 2px;
        text-transform: uppercase;
        white-space: nowrap;
      }
      .live-dot {
        width: 6px;
        height: 6px;
        background: #ef4444;
        border-radius: 50%;
        animation: pulse 1.5s infinite;
        flex-shrink: 0;
      }
      @keyframes pulse {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.3;
        }
      }
    `}</style>
  );
}
