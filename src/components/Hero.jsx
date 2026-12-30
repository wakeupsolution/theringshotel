"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Hero() {
  const [primaryHovered, setPrimaryHovered] = useState(false);
  const [secondaryHovered, setSecondaryHovered] = useState(false);

  const colors = {
    navy: "#16284C",
    white: "#FFFFFF",
    softWhite: "rgba(255,255,255,0.88)",
    gold: "#DFB86C",
  };

  return (
    <section
      className="hotel-hero-section"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        backgroundColor: colors.navy,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <style>{`
        .hotel-building-wrapper {
          position: absolute;
          top: 120px;
          right: 2%;
          bottom: 0;
          width: 47%;
          z-index: 3;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          pointer-events: none;
        }

        /* Restore original desktop building height/fit */
        @media (min-width: 1024px) {
          .hotel-building-image {
            width: 100% !important;
            height: 100% !important;
            object-fit: contain !important;
            object-position: bottom center !important;
          }
        }

        .hotel-hero-content {
          position: relative;
          z-index: 4;
          width: 100%;
          max-width: 1550px;
          margin: 0 auto;
          padding: 150px 6% 100px;
          display: flex;
          align-items: center;
        }

        .hotel-hero-text {
          width: 55%;
          max-width: 690px;
          position: relative;
        }

        .hotel-welcome-label {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 30px;
        }

        .hotel-gold-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 28px;
        }

        .hotel-hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          align-items: center;
        }

        .hotel-hero-signature {
          margin-top: 48px;
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        /* Mobile-only beach layers hidden on desktop */
        .mobile-beach-waves,
        .mobile-bg-glow,
        .mobile-classic-frame {
          display: none;
        }

        @keyframes mobileBayScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @keyframes mobileBayScrollReverse {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes mobileGlowPulse {
          0%, 100% {
            opacity: 0.42;
            transform: translate(-50%, 0) scale(1);
          }
          50% {
            opacity: 0.72;
            transform: translate(-50%, -12px) scale(1.08);
          }
        }

        @keyframes mobileFadeUp {
          0% {
            opacity: 0;
            transform: translate3d(0, 18px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes mobileBuildingFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -6px, 0);
          }
        }

        /* TABLET & MOBILE VIEW */
        @media (max-width: 1023px) {
          .hotel-hero-section {
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            min-height: 100svh;
            background: radial-gradient(circle at 50% 16%, #203968 0%, #10203e 56%, #091224 100%) !important;
          }

          /* Hide background image only on mobile */
          .desktop-hero-bg {
            display: none !important;
          }

          /* Continuous animated bay wave pattern */
          .mobile-beach-waves {
            display: block;
            position: absolute;
            inset: 0;
            z-index: 1;
            pointer-events: none;
            overflow: hidden;
          }

          .mobile-wave-track {
            position: absolute;
            top: 0;
            left: 0;
            width: 200%;
            height: 100%;
            display: flex;
            will-change: transform;
          }

          .mobile-wave-track--primary {
            opacity: 0.34;
            animation: mobileBayScroll 15s linear infinite;
          }

          .mobile-wave-track--secondary {
            top: 10%;
            opacity: 0.22;
            animation: mobileBayScrollReverse 23s linear infinite;
          }

          .mobile-wave-svg {
            width: 50%;
            height: 100%;
            flex-shrink: 0;
          }

          /* Soft golden coastal sun-halo */
          .mobile-bg-glow {
            display: block;
            position: absolute;
            top: 12%;
            left: 50%;
            width: 360px;
            height: 360px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(223, 184, 108, 0.25) 0%, rgba(114, 182, 206, 0.08) 48%, rgba(223, 184, 108, 0) 72%);
            filter: blur(26px);
            z-index: 1;
            pointer-events: none;
            animation: mobileGlowPulse 8s ease-in-out infinite;
          }

          /* Classic inset gold border frame */
          .mobile-classic-frame {
            display: block;
            position: absolute;
            inset: 12px;
            border: 1px solid rgba(223, 184, 108, 0.24);
            z-index: 2;
            pointer-events: none;
          }

          .hotel-hero-content {
            padding: 108px 24px 20px;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .hotel-hero-text {
            width: 100%;
            max-width: 560px;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .hotel-welcome-label {
            justify-content: center;
            gap: 10px;
            margin-bottom: 16px;
            animation: mobileFadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
          }

          .hotel-welcome-line {
            width: 24px !important;
          }

          .hotel-welcome-text {
            font-size: 10px !important;
            letter-spacing: 3px !important;
          }

          .hotel-hero-title {
            font-size: clamp(34px, 9.2vw, 52px) !important;
            line-height: 1.12 !important;
            margin-bottom: 16px !important;
            letter-spacing: -0.5px !important;
            animation: mobileFadeUp 1s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both;
          }

          .hotel-gold-divider {
            justify-content: center;
            margin-bottom: 16px;
            animation: mobileFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.26s both;
          }

          .hotel-hero-desc {
            font-size: 14px !important;
            line-height: 1.72 !important;
            margin-bottom: 24px !important;
            max-width: 420px !important;
            color: rgba(255, 255, 255, 0.84) !important;
            animation: mobileFadeUp 1s cubic-bezier(0.22, 1, 0.36, 1) 0.36s both;
          }

          /* Compact, refined side-by-side buttons */
          .hotel-hero-buttons {
            width: auto;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            gap: 12px;
            animation: mobileFadeUp 0.95s cubic-bezier(0.22, 1, 0.36, 1) 0.48s both;
          }

          .hotel-btn {
            padding: 11px 20px !important;
            font-size: 10.5px !important;
            letter-spacing: 1.4px !important;
            white-space: nowrap;
            border-radius: 2px;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
          }

          .hotel-hero-signature {
            margin-top: 22px;
            justify-content: center;
            gap: 10px;
            animation: mobileFadeUp 0.95s cubic-bezier(0.22, 1, 0.36, 1) 0.6s both;
          }

          .hotel-hero-signature-text {
            font-size: 16px !important;
          }

          /* Bigger, always-visible hotel building on mobile */
          .hotel-building-wrapper {
            position: relative;
            top: auto;
            right: auto;
            bottom: auto;
            width: 100%;
            max-width: 580px;
            height: auto;
            margin-top: 6px;
            padding: 0 6px;
            z-index: 3;
            opacity: 1;
          }

          .hotel-building-image {
            display: block !important;
            width: 100% !important;
            height: auto !important;
            max-height: 460px !important;
            opacity: 1 !important;
            object-fit: contain !important;
            object-position: bottom center !important;
            filter: drop-shadow(0 18px 34px rgba(0, 0, 0, 0.5)) !important;
            animation: mobileBuildingFloat 6.5s ease-in-out infinite;
          }
        }

        /* SMALL PHONES */
        @media (max-width: 420px) {
          .hotel-hero-content {
            padding: 102px 18px 16px;
          }

          .hotel-btn {
            padding: 10px 15px !important;
            font-size: 10px !important;
            letter-spacing: 1.2px !important;
          }

          .hotel-hero-buttons {
            gap: 10px;
          }

          .hotel-signature-divider {
            display: none !important;
          }

          .hotel-hero-signature {
            flex-direction: column;
            gap: 6px;
          }

          .hotel-building-wrapper {
            max-width: 100%;
            padding: 0 4px;
          }

          .hotel-building-image {
            max-height: 420px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mobile-wave-track,
          .mobile-bg-glow,
          .hotel-welcome-label,
          .hotel-hero-title,
          .hotel-gold-divider,
          .hotel-hero-desc,
          .hotel-hero-buttons,
          .hotel-hero-signature,
          .hotel-building-image {
            animation: none !important;
          }
        }
      `}</style>

      {/* FULL WIDTH BACKGROUND IMAGE (DESKTOP ONLY) */}
      <div
        className="desktop-hero-bg"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      >
        <Image
          src="/hero-background.png"
          alt="The Rings Hotel background"
          fill
          priority
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      </div>

      {/* VERY LIGHT BACKGROUND TINT (DESKTOP) */}
      <div
        className="desktop-hero-bg"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          backgroundColor: "rgba(10,20,38,0.60)",
          pointerEvents: "none",
        }}
      />

      {/* MOBILE ONLY BAY WAVE PATTERN, GLOW & CLASSIC FRAME */}
      <div className="mobile-beach-waves" aria-hidden="true">
        <div className="mobile-wave-track mobile-wave-track--primary">
          {[0, 1].map((copy) => (
            <svg
              key={copy}
              className="mobile-wave-svg"
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 230C240 165 480 295 720 230C960 165 1200 295 1440 230"
                stroke="rgba(223,184,108,0.4)"
                strokeWidth="1.5"
              />
              <path
                d="M0 320C240 255 480 385 720 320C960 255 1200 385 1440 320"
                stroke="rgba(162,212,226,0.3)"
                strokeWidth="1.2"
              />
              <path
                d="M0 420C240 355 480 485 720 420C960 355 1200 485 1440 420"
                stroke="rgba(223,184,108,0.28)"
                strokeWidth="1.3"
              />
              <path
                d="M0 535C240 470 480 600 720 535C960 470 1200 600 1440 535"
                stroke="rgba(223,184,108,0.34)"
                strokeWidth="1.5"
              />
              <path
                d="M0 645C240 580 480 710 720 645C960 580 1200 710 1440 645"
                stroke="rgba(162,212,226,0.25)"
                strokeWidth="1.2"
              />
            </svg>
          ))}
        </div>

        <div className="mobile-wave-track mobile-wave-track--secondary">
          {[0, 1].map((copy) => (
            <svg
              key={copy}
              className="mobile-wave-svg"
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 190C360 265 360 115 720 190C1080 265 1080 115 1440 190"
                stroke="rgba(223,184,108,0.32)"
                strokeWidth="1.2"
              />
              <path
                d="M0 475C360 550 360 400 720 475C1080 550 1080 400 1440 475"
                stroke="rgba(162,212,226,0.24)"
                strokeWidth="1.2"
              />
              <path
                d="M0 730C360 805 360 655 720 730C1080 805 1080 655 1440 730"
                stroke="rgba(223,184,108,0.36)"
                strokeWidth="1.4"
              />
            </svg>
          ))}
        </div>
      </div>
      <div className="mobile-bg-glow" aria-hidden="true" />
      <div className="mobile-classic-frame" aria-hidden="true" />

      {/* MAIN HERO CONTENT */}
      <div className="hotel-hero-content">
        {/* LEFT CONTENT */}
        <div className="hotel-hero-text">
          {/* WELCOME LABEL */}
          <div className="hotel-welcome-label">
            <span
              className="hotel-welcome-line"
              style={{
                width: "45px",
                height: "1px",
                backgroundColor: colors.gold,
              }}
            />

            <span
              className="hotel-welcome-text"
              style={{
                color: colors.gold,
                fontSize: "12px",
                letterSpacing: "4px",
                fontWeight: 600,
                textTransform: "uppercase",
              }}
            >
              Welcome to The Rings Hotel
            </span>
          </div>

          {/* MAIN HEADING */}
          <h1
            className="hotel-hero-title"
            style={{
              fontFamily: "var(--font-heading), serif",
              fontSize: "clamp(48px, 5.5vw, 88px)",
              fontWeight: 500,
              lineHeight: 1.08,
              color: colors.white,
              margin: "0 0 25px",
              letterSpacing: "-1px",
              textShadow: "0 2px 12px rgba(0,0,0,0.12)",
            }}
          >
            A World of
            <br />
            <span
              style={{
                color: colors.gold,
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              Timeless
            </span>{" "}
            Elegance.
          </h1>

          {/* GOLD DIVIDER */}
          <div className="hotel-gold-divider">
            <span
              style={{
                width: "65px",
                height: "1px",
                backgroundColor: colors.gold,
              }}
            />

            <span
              style={{
                width: "7px",
                height: "7px",
                border: `1px solid ${colors.gold}`,
                transform: "rotate(45deg)",
              }}
            />
          </div>

          {/* DESCRIPTION */}
          <p
            className="hotel-hero-desc"
            style={{
              fontFamily: "var(--font-body), sans-serif",
              color: colors.softWhite,
              fontSize: "16px",
              lineHeight: 1.9,
              maxWidth: "510px",
              marginBottom: "38px",
              fontWeight: 300,
              textShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            Experience exceptional hospitality, serene architectural beauty, and
            curated comfort. Discover a sanctuary where classic grace meets
            modern luxury.
          </p>

          {/* BUTTONS */}
          <div className="hotel-hero-buttons">
            {/* PRIMARY BUTTON */}
            <Link
              href="https://bookings.skyrooms.in/roombooking?bkgpropid=1265&&bkgrooms=1"
              target="_blank"
              rel="noopener noreferrer"
              className="hotel-btn"
              onMouseEnter={() => setPrimaryHovered(true)}
              onMouseLeave={() => setPrimaryHovered(false)}
              style={{
                backgroundColor: primaryHovered ? colors.white : colors.gold,
                color: colors.navy,
                border: `1px solid ${colors.gold}`,
                padding: "16px 30px",
                textDecoration: "none",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "1.8px",
                textTransform: "uppercase",
                transition: "all 0.3s ease",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              BOOK YOUR STAY ↗
            </Link>

            {/* SECONDARY BUTTON */}
            <Link
              href="/rooms"
              className="hotel-btn"
              onMouseEnter={() => setSecondaryHovered(true)}
              onMouseLeave={() => setSecondaryHovered(false)}
              style={{
                border: `1px solid ${
                  secondaryHovered ? colors.gold : "rgba(255,255,255,0.65)"
                }`,
                backgroundColor: secondaryHovered
                  ? "rgba(223,184,108,0.12)"
                  : "transparent",
                color: secondaryHovered ? colors.gold : colors.white,
                padding: "16px 30px",
                textDecoration: "none",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "1.8px",
                textTransform: "uppercase",
                transition: "all 0.3s ease",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              EXPLORE ROOMS
            </Link>
          </div>

          {/* SIGNATURE TEXT */}
          <div className="hotel-hero-signature">
            <span
              className="hotel-hero-signature-text"
              style={{
                color: "rgba(255,255,255,0.9)",
                fontFamily: "var(--font-heading), serif",
                fontSize: "19px",
                fontStyle: "italic",
              }}
            >
              Hospitality Beyond Expectations
            </span>

            <span
              className="hotel-signature-divider"
              style={{
                width: "1px",
                height: "18px",
                backgroundColor: "rgba(223,184,108,0.5)",
              }}
            />

            <span
              style={{
                color: colors.gold,
                fontSize: "12px",
                letterSpacing: "4px",
              }}
            >
              ★★★★★
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE HOTEL BUILDING - STACKS BELOW ON MOBILE */}
      <div className="hotel-building-wrapper">
        <Image
          src="/hotel-building.png"
          alt="The Rings Hotel Building"
          width={1000}
          height={1200}
          priority
          className="hotel-building-image"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "bottom center",
            filter: "drop-shadow(-12px 10px 25px rgba(0,0,0,0.15))",
          }}
        />
      </div>

      {/* BOTTOM GOLD LINE */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "5%",
          width: "90%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(223,184,108,0.55), transparent)",
          zIndex: 5,
        }}
      />
    </section>
  );
}
