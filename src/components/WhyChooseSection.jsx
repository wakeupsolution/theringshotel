"use client";

export default function WhyChooseSection() {
  const videoId = "2HPR24E7xN8";

  const youtubeUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&playsinline=1&rel=0&disablekb=1&modestbranding=1&iv_load_policy=3`;

  return (
    <section className="rings-video-section">
      <style jsx>{`
        .rings-video-section {
          position: relative;
          left: 50%;
          width: 100vw;
          height: 85vh;
          min-height: 520px;
          max-height: 920px;
          transform: translateX(-50%);
          overflow: hidden;
          background: #080f20;
          isolation: isolate;
        }

        /* VIDEO COVER WRAPPER */
        .rings-video-wrapper {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
        }

        /* TRUE FULL-COVER IFRAME (Desktop & Tall Screens) */
        .rings-video-iframe {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          min-width: 177.78vh; /* 16:9 ratio */
          min-height: 56.25vw; /* 16:9 ratio */
          transform: translate(-50%, -50%) scale(1.06);
          border: 0;
          display: block;
          pointer-events: none;
        }

        /* CINEMATIC VIGNETTE */
        .rings-video-shadow {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            radial-gradient(
              circle at center,
              transparent 45%,
              rgba(8, 15, 32, 0.38) 100%
            ),
            linear-gradient(
              180deg,
              rgba(8, 15, 32, 0.25) 0%,
              transparent 18%,
              transparent 78%,
              rgba(8, 15, 32, 0.45) 100%
            );
        }

        /* CLASSIC DOUBLE GOLD FRAME */
        .rings-video-frame {
          position: absolute;
          inset: 18px;
          z-index: 2;
          border: 1px solid rgba(255, 181, 71, 0.42);
          box-shadow:
            inset 0 0 0 4px rgba(8, 15, 32, 0.28),
            inset 0 0 0 5px rgba(255, 181, 71, 0.16);
          pointer-events: none;
        }

        /* ARCHITECTURAL CORNER BRACKETS */
        .rings-video-corner {
          position: absolute;
          width: 56px;
          height: 56px;
          z-index: 3;
          pointer-events: none;
        }

        .rings-top-left {
          top: 12px;
          left: 12px;
          border-top: 2px solid #ffb547;
          border-left: 2px solid #ffb547;
        }

        .rings-top-right {
          top: 12px;
          right: 12px;
          border-top: 2px solid #ffb547;
          border-right: 2px solid #ffb547;
        }

        .rings-bottom-left {
          bottom: 12px;
          left: 12px;
          border-bottom: 2px solid #ffb547;
          border-left: 2px solid #ffb547;
        }

        .rings-bottom-right {
          bottom: 12px;
          right: 12px;
          border-bottom: 2px solid #ffb547;
          border-right: 2px solid #ffb547;
        }

        /* CLASSIC CORNER DIAMONDS */
        .rings-corner-dot {
          position: absolute;
          width: 6px;
          height: 6px;
          background: #ffb547;
          transform: rotate(45deg);
          z-index: 4;
          pointer-events: none;
          box-shadow: 0 0 10px rgba(255, 181, 71, 0.5);
        }

        .dot-tl {
          top: 9px;
          left: 9px;
        }
        .dot-tr {
          top: 9px;
          right: 9px;
        }
        .dot-bl {
          bottom: 9px;
          left: 9px;
        }
        .dot-br {
          bottom: 9px;
          right: 9px;
        }

        /* CLASSIC BOTTOM TITLE PLATE */
        .rings-brand-plate {
          position: absolute;
          left: 50%;
          bottom: 18px;
          transform: translate(-50%, 50%);
          z-index: 5;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 4px 18px;
          background: #080f20;
          border: 1px solid rgba(255, 181, 71, 0.35);
          pointer-events: none;
          white-space: nowrap;
        }

        .rings-brand-plate span {
          color: #ffb547;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.32em;
          text-transform: uppercase;
        }

        /* TABLET & MOBILE */
        @media (max-width: 768px) {
          .rings-video-section {
            width: 100vw;
            height: auto;
            min-height: 0;
            max-height: none;
            aspect-ratio: 16 / 9;
          }

          /* Exact full-bleed 16:9 cover on mobile */
          .rings-video-iframe {
            min-width: 100%;
            min-height: 100%;
            width: 100%;
            height: 100%;
            transform: translate(-50%, -50%) scale(1.04);
          }

          .rings-video-frame {
            inset: 8px;
            box-shadow: inset 0 0 0 3px rgba(8, 15, 32, 0.25);
          }

          .rings-video-corner {
            width: 24px;
            height: 24px;
          }

          .rings-top-left,
          .rings-top-right {
            top: 5px;
          }
          .rings-bottom-left,
          .rings-bottom-right {
            bottom: 5px;
          }
          .rings-top-left,
          .rings-bottom-left {
            left: 5px;
          }
          .rings-top-right,
          .rings-bottom-right {
            right: 5px;
          }

          .rings-corner-dot {
            width: 4px;
            height: 4px;
          }

          .dot-tl {
            top: 3px;
            left: 3px;
          }
          .dot-tr {
            top: 3px;
            right: 3px;
          }
          .dot-bl {
            bottom: 3px;
            left: 3px;
          }
          .dot-br {
            bottom: 3px;
            right: 3px;
          }

          .rings-brand-plate {
            bottom: 8px;
            padding: 2px 12px;
          }

          .rings-brand-plate span {
            font-size: 9px;
            letter-spacing: 0.24em;
          }
        }

        @media (max-width: 480px) {
          .rings-video-frame {
            inset: 6px;
          }

          .rings-video-corner {
            width: 18px;
            height: 18px;
          }

          .rings-brand-plate {
            bottom: 6px;
            padding: 2px 10px;
          }

          .rings-brand-plate span {
            font-size: 8px;
            letter-spacing: 0.2em;
          }
        }
      `}</style>

      {/* VIDEO */}
      <div className="rings-video-wrapper">
        <iframe
          className="rings-video-iframe"
          src={youtubeUrl}
          title="The Rings Hotel Promotional Video"
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
          loading="eager"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "100%",
            height: "100%",
            transform: "translate(-50%, -50%) scale(1.05)",
            border: 0,
            display: "block",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* VIGNETTE SHADOW */}
      <div className="rings-video-shadow" />

      {/* DOUBLE GOLD FRAME */}
      <div className="rings-video-frame" />

      {/* CORNER BRACKETS */}
      <div className="rings-video-corner rings-top-left" />
      <div className="rings-video-corner rings-top-right" />
      <div className="rings-video-corner rings-bottom-left" />
      <div className="rings-video-corner rings-bottom-right" />

      {/* CORNER DIAMONDS */}
      <div className="rings-corner-dot dot-tl" />
      <div className="rings-corner-dot dot-tr" />
      <div className="rings-corner-dot dot-bl" />
      <div className="rings-corner-dot dot-br" />

      {/* CLASSIC BOTTOM PLATE */}
      <div className="rings-brand-plate">
        <span>The Rings Hotel</span>
      </div>
    </section>
  );
}