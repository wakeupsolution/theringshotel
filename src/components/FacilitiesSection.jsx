"use client";

import { useState } from "react";

const facilities = [
  {
    name: "Air Conditioner",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="9" rx="2" />
        <path d="M7 14v3m5-3v5m5-5v3M7 19l-2 2m7-2v2m5-2 2 2" />
        <path d="M7 9h10" />
      </>
    ),
  },
  {
    name: "Television",
    icon: (
      <>
        <rect x="2.5" y="4" width="19" height="14" rx="1.5" />
        <path d="m10 8 5 3-5 3zM8 22h8m-4-4v4" />
      </>
    ),
  },
  {
    name: "Set-Top Box",
    icon: (
      <>
        <rect x="3" y="7" width="18" height="11" rx="2" />
        <path d="M7 12h5m-5 3h3" />
        <circle cx="17" cy="12.5" r="1" />
        <path d="M8 4h8" />
      </>
    ),
  },
  {
    name: "Mini Fridge",
    icon: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M6 11h12M9 6v2m0 6v3" />
      </>
    ),
  },
  {
    name: "Digital Locker",
    icon: (
      <>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <circle cx="12" cy="10" r="3" />
        <path d="M12 8v2m-4 7h8m-8 2h8" />
      </>
    ),
  },
  {
    name: "Electric Kettle",
    icon: (
      <>
        <path d="M7 8h10l1 12H6L7 8Z" />
        <path d="M8 8V5a4 4 0 0 1 8 0v3m1 3h2a2 2 0 0 1 0 4h-1" />
        <path d="M10 3c-1-1 1-2 0-3m4 3c-1-1 1-2 0-3" />
      </>
    ),
  },
  {
    name: "Coffee & Tea",
    icon: (
      <>
        <path d="M4 9h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9Z" />
        <path d="M17 11h2a3 3 0 0 1 0 6h-2M7 4c-1-1 1-2 0-3m5 3c-1-1 1-2 0-3" />
        <path d="M3 22h16" />
      </>
    ),
  },
  {
    name: "Soap & Shampoo",
    icon: (
      <>
        <rect x="3" y="10" width="8" height="11" rx="2" />
        <path d="M5 10V6h4v4m-2-4V3h2m5 8h7v10h-8V11l1-3h5l2 3" />
      </>
    ),
  },
  {
    name: "Brush & Toothpaste",
    icon: (
      <>
        <path d="m4 18 11-11 4 4L8 22H4v-4Z" />
        <path d="m13 9 3 3M4 5v4m3-4v3m3-3v4" />
      </>
    ),
  },
  {
    name: "Two Glasses",
    icon: (
      <>
        <path d="M3 3h8l-1 11a3 3 0 0 1-6 0L3 3Zm10 0h8l-1 11a3 3 0 0 1-6 0L13 3Z" />
        <path d="M7 17v4m-3 0h7m5-4v4m-3 0h7" />
      </>
    ),
  },
  {
    name: "Water Bottles",
    icon: (
      <>
        <path d="M5 7h6v14H4V8a1 1 0 0 1 1-1Zm8 0h6v14h-7V8a1 1 0 0 1 1-1Z" />
        <path d="M6 3h4v4H6zm9 0h4v4h-4zM4 14h7m1 0h7" />
      </>
    ),
  },
  {
    name: "24/7 Hot Water",
    icon: (
      <>
        <path d="M12 2s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13Z" />
        <path d="M9 15c0 2 1 3 3 3" />
        <path d="M18 4h4m-2-2v4" />
      </>
    ),
  },
  {
    name: "Fresh Towels",
    icon: (
      <>
        <path d="M4 4h16v17H4z" />
        <path d="M8 4v17m4-17v17m4-17v17M4 9h16m-16 7h16" />
      </>
    ),
  },
  {
    name: "Room Service",
    icon: (
      <>
        <path d="M3 17h18M5 17a7 7 0 0 1 14 0" />
        <path d="M12 10V7m-2 0h4m-7 14h10" />
        <circle cx="12" cy="4" r="1.5" />
      </>
    ),
  },
];

function GoldIcon({ children, active }) {
  return (
    <div className={`facility-icon ${active ? "active" : ""}`}>
      <svg
        viewBox="0 0 24 24"
        width="38"
        height="38"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </div>
  );
}

function Ornament({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 35"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 17.5H43L51 9L60 17.5L69 9L77 17.5H118"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M51 17.5L60 26L69 17.5L60 9L51 17.5Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="60" cy="17.5" r="2" fill="currentColor" />
    </svg>
  );
}

export default function FacilitiesSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="rings-facilities">
      <style jsx>{`
        .rings-facilities {
          position: relative;
          background: linear-gradient(
            180deg,
            #fbf6ea 0%,
            #f3ead6 52%,
            #eadec4 100%
          );
          color: #122442;
          overflow: hidden;
          padding: 96px 5% 110px;
          isolation: isolate;
        }

        .facilities-pattern {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0.22;
          background-image:
            radial-gradient(rgba(182, 136, 43, 0.25) 1px, transparent 1px),
            radial-gradient(rgba(22, 40, 76, 0.08) 1px, transparent 1px);
          background-size: 32px 32px;
          background-position: 0 0, 16px 16px;
        }

        .facilities-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
        }

        .facilities-glow-one {
          width: 460px;
          height: 460px;
          top: -120px;
          left: -120px;
          background: rgba(214, 166, 46, 0.16);
        }

        .facilities-glow-two {
          width: 420px;
          height: 420px;
          bottom: 40px;
          right: -110px;
          background: rgba(22, 40, 76, 0.08);
        }

        .facility-corner {
          position: absolute;
          width: 42px;
          height: 42px;
          border-color: rgba(182, 136, 43, 0.5);
          pointer-events: none;
          z-index: 2;
        }

        .facility-corner-tl {
          top: 22px;
          left: 22px;
          border-top: 1.5px solid;
          border-left: 1.5px solid;
        }

        .facility-corner-tr {
          top: 22px;
          right: 22px;
          border-top: 1.5px solid;
          border-right: 1.5px solid;
        }

        .facility-corner-bl {
          bottom: 22px;
          left: 22px;
          border-bottom: 1.5px solid;
          border-left: 1.5px solid;
        }

        .facility-corner-br {
          bottom: 22px;
          right: 22px;
          border-bottom: 1.5px solid;
          border-right: 1.5px solid;
        }

        .facilities-container {
          position: relative;
          z-index: 2;
          max-width: 1280px;
          margin: 0 auto;
        }

        .facilities-heading {
          text-align: center;
          max-width: 680px;
          margin: 0 auto 52px;
        }

        .facilities-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          font-size: 11px;
          letter-spacing: 3.2px;
          font-weight: 700;
          color: #9e731e;
          margin-bottom: 14px;
        }

        .facilities-eyebrow span {
          width: 34px;
          height: 1px;
          background: rgba(158, 115, 30, 0.55);
        }

        .facilities-heading h2 {
          margin: 0;
          font-family: var(--font-heading), serif;
          font-size: clamp(34px, 4.5vw, 54px);
          font-weight: 500;
          color: #122442;
          line-height: 1.12;
        }

        .facilities-heading h2 em {
          color: #a97b1e;
          font-style: italic;
        }

        .facilities-ornament {
          width: 120px;
          height: 32px;
          color: #b6882b;
          margin: 14px auto 12px;
          display: block;
        }

        .facilities-description {
          margin: 0;
          font-size: 15px;
          line-height: 1.8;
          color: rgba(18, 36, 66, 0.78);
        }

        .facilities-collection {
          background: rgba(255, 252, 245, 0.78);
          border: 1px solid rgba(182, 136, 43, 0.36);
          box-shadow:
            0 20px 50px rgba(18, 36, 66, 0.08),
            inset 0 0 0 6px rgba(251, 246, 234, 0.85),
            inset 0 0 0 7px rgba(182, 136, 43, 0.18);
          padding: 28px;
        }

        .facilities-collection-top,
        .facilities-collection-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          font-size: 10px;
          letter-spacing: 2.6px;
          font-weight: 700;
          color: #9e731e;
        }

        .facilities-collection-top {
          padding-bottom: 22px;
          border-bottom: 1px solid rgba(182, 136, 43, 0.24);
        }

        .facilities-collection-bottom {
          padding-top: 22px;
          margin-top: 24px;
          border-top: 1px solid rgba(182, 136, 43, 0.24);
          justify-content: center;
        }

        .facilities-bottom-ornament {
          width: 88px;
          height: 24px;
          color: #b6882b;
        }

        .facilities-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          margin-top: 24px;
          border-top: 1px solid rgba(182, 136, 43, 0.22);
          border-left: 1px solid rgba(182, 136, 43, 0.22);
        }

        .facility-card {
          position: relative;
          background: rgba(255, 255, 255, 0.55);
          border-right: 1px solid rgba(182, 136, 43, 0.22);
          border-bottom: 1px solid rgba(182, 136, 43, 0.22);
          padding: 28px 18px 24px;
          text-align: center;
          transition: transform 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease;
        }

        .facility-card.is-active {
          background: #122442;
          box-shadow: inset 0 0 0 1px rgba(255, 181, 71, 0.55);
          transform: translateY(-2px);
        }

        .facility-number {
          position: absolute;
          top: 12px;
          left: 14px;
          font-size: 11px;
          letter-spacing: 1.5px;
          color: rgba(158, 115, 30, 0.72);
          font-weight: 600;
        }

        .facility-card.is-active .facility-number {
          color: rgba(255, 181, 71, 0.85);
        }

        .facility-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 14px;
          border-radius: 50%;
          border: 1px solid rgba(182, 136, 43, 0.45);
          color: #9e731e;
          background: rgba(214, 166, 46, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .facility-icon.active {
          color: #ffb547;
          border-color: #ffb547;
          background: rgba(255, 181, 71, 0.14);
        }

        .facility-card h3 {
          margin: 0;
          font-family: var(--font-heading), serif;
          font-size: 20px;
          font-weight: 500;
          color: #122442;
          transition: color 0.3s ease;
        }

        .facility-card.is-active h3 {
          color: #fbf6ea;
        }

        .facility-card-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-top: 12px;
        }

        .facility-card-divider span {
          width: 18px;
          height: 1px;
          background: rgba(182, 136, 43, 0.5);
        }

        .facility-card-divider i {
          width: 5px;
          height: 5px;
          transform: rotate(45deg);
          border: 1px solid #b6882b;
          display: inline-block;
        }

        .facilities-signature {
          margin-top: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          color: #122442;
        }

        .facilities-signature p {
          margin: 0;
          font-family: var(--font-heading), serif;
          font-size: 22px;
          font-style: italic;
        }

        .signature-line {
          width: 68px;
          height: 1px;
          background: rgba(158, 115, 30, 0.55);
        }

        .facilities-wave {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 64px;
          z-index: 2;
          pointer-events: none;
        }

        @media (max-width: 1024px) {
          .facilities-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .rings-facilities {
            padding: 72px 4% 84px;
          }

          .facilities-collection {
            padding: 18px;
          }

          .facilities-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .facilities-bottom-ornament {
            display: none;
          }
        }

/* 12-column grid so trailing rows can be centered cleanly */
.facilities-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  margin-top: 24px;
  border-top: 1px solid rgba(182, 136, 43, 0.22);
  border-left: 1px solid rgba(182, 136, 43, 0.22);
}

.facility-card {
  grid-column: span 3; /* 4 per row (12 / 3) */
}

/* Desktop (4 cols): items 13 & 14 (14 % 4 = 2) -> 2 cards * 6 cols = 12 (centered) */
.facility-card:nth-last-child(2):nth-child(4n + 1),
.facility-card:nth-last-child(1):nth-child(4n + 2) {
  grid-column: span 6;
}

/* Tablet (3 cols): 14 % 3 = 2 -> 2 cards * 6 cols = 12 (centered) */
@media (max-width: 1024px) {
  .facility-card {
    grid-column: span 4; /* 3 per row */
  }

  .facility-card:nth-last-child(2):nth-child(4n + 1),
  .facility-card:nth-last-child(1):nth-child(4n + 2) {
    grid-column: span 4;
  }

  .facility-card:nth-last-child(2):nth-child(3n + 1),
  .facility-card:nth-last-child(1):nth-child(3n + 2) {
    grid-column: span 6;
  }
}

/* Mobile (2 cols): 14 % 2 = 0 -> already full & balanced */
@media (max-width: 680px) {
  .facility-card,
  .facility-card:nth-last-child(2):nth-child(4n + 1),
  .facility-card:nth-last-child(1):nth-child(4n + 2),
  .facility-card:nth-last-child(2):nth-child(3n + 1),
  .facility-card:nth-last-child(1):nth-child(3n + 2) {
    grid-column: span 6; /* 2 per row */
  }
}



      `}</style>

      {/* DECORATIVE BACKGROUND */}
      <div className="facilities-pattern" />
      <div className="facilities-glow facilities-glow-one" />
      <div className="facilities-glow facilities-glow-two" />

      {/* CORNER ORNAMENTS */}
      <div className="facility-corner facility-corner-tl" />
      <div className="facility-corner facility-corner-tr" />
      <div className="facility-corner facility-corner-bl" />
      <div className="facility-corner facility-corner-br" />

      <div className="facilities-container">
        {/* SECTION INTRODUCTION */}
        <div className="facilities-heading">
          <div className="facilities-eyebrow">
            <span />
            THE RINGS HOTEL
            <span />
          </div>

          <h2>
            The Art of <em>Comfort</em>
          </h2>

          <Ornament className="facilities-ornament" />

          <p className="facilities-description">
            Thoughtfully curated amenities and considered comforts, creating a
            refined atmosphere for a truly memorable stay.
          </p>
        </div>

        {/* FACILITY COLLECTION */}
        <div className="facilities-collection">
          <div className="facilities-collection-top">
            <span>OUR GUEST PRIVILEGES</span>
            <span>EST. THE RINGS HOTEL</span>
          </div>

          <div className="facilities-grid">
            {facilities.map((facility, index) => {
              const active = hovered === index;

              return (
                <div
                  key={facility.name}
                  className={`facility-card ${active ? "is-active" : ""}`}
                  style={{
                    animationDelay: `${index * 70}ms`,
                  }}
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <span className="facility-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <GoldIcon active={active}>{facility.icon}</GoldIcon>

                  <h3>{facility.name}</h3>

                  <div className="facility-card-divider">
                    <span />
                    <i />
                    <span />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="facilities-collection-bottom">
            <Ornament className="facilities-bottom-ornament" />
            <span>THOUGHTFULLY PROVIDED. BEAUTIFULLY EXPERIENCED.</span>
            <Ornament className="facilities-bottom-ornament" />
          </div>
        </div>

        {/* SIGNATURE */}
        <div className="facilities-signature">
          <span className="signature-line" />
          <p>Every Detail. Every Comfort. Every Stay.</p>
          <span className="signature-line" />
        </div>
      </div>

      {/* BOTTOM COASTAL WAVE */}
      <svg
        className="facilities-wave"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 35 C180 85 320 0 480 38 S780 85 960 35 S1260 0 1440 38"
          fill="none"
          stroke="#9E731E"
          strokeWidth="1.2"
          opacity=".65"
        />
        <path
          d="M0 55 C180 100 320 20 480 58 S780 100 960 55 S1260 20 1440 58"
          fill="none"
          stroke="#122442"
          strokeWidth="1"
          opacity=".25"
        />
      </svg>
    </section>
  );
}