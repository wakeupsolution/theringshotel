"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [ctaHovered, setCtaHovered] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    checkScreen();
    handleScroll();

    window.addEventListener("resize", checkScreen);
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("resize", checkScreen);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const colors = {
    navy: "#16284C",
    deepNavy: "rgba(14,25,48,0.94)",
    cream: "#F2E8D0",
    gold: "#DFB86C",
    amber: "#FFB547",
    borderLight: "rgba(242,232,208,0.18)",
    borderGold: "rgba(223,184,108,0.45)",
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Rooms", href: "/rooms" },
    { name: "Facilities", href: "/facilities" },
    { name: "Attractions", href: "/attractions" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  const leftLinks = navLinks.slice(0, 3);
  const rightLinks = navLinks.slice(3, 6);

  const renderDesktopLink = (link) => {
    const isHovered = hoveredLink === link.name;

    return (
      <Link
        key={link.name}
        href={link.href}
        onMouseEnter={() => setHoveredLink(link.name)}
        onMouseLeave={() => setHoveredLink(null)}
        style={{
          position: "relative",
          color: isHovered ? colors.gold : colors.cream,
          textDecoration: "none",
          fontFamily: "var(--font-body), sans-serif",
          fontSize: "14px",
          fontWeight: 500,
          textTransform: "uppercase",
          letterSpacing: "2px",
          padding: "8px 0",
          transition: "color 0.35s ease",
          whiteSpace: "nowrap",
        }}
      >
        {link.name}

        <span
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            width: isHovered ? "100%" : "0%",
            height: "1px",
            backgroundColor: colors.gold,
            transform: "translateX(-50%)",
            transition: "width 0.35s ease",
          }}
        />
      </Link>
    );
  };

  return (
    <header
      style={{
        width: "100%",
        height: isMobile ? "78px" : scrolled ? "86px" : "116px",

        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 999,

        background:
          scrolled || menuOpen
            ? colors.deepNavy
            : "linear-gradient(180deg, rgba(14,25,48,0.72), rgba(14,25,48,0.15))",

        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",

        borderBottom: `1px solid ${
          scrolled ? colors.borderGold : colors.borderLight
        }`,

        transition: "all 0.4s ease",
      }}
    >
      {/* TOP GOLD DECORATIVE LINE */}

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${colors.gold}, transparent)`,
          opacity: 0.45,
        }}
      />

      {/* HEADER INNER CONTAINER */}

      <div
        style={{
          position: "relative",
          maxWidth: "1600px",
          height: "100%",
          margin: "0 auto",
          padding: isMobile ? "0 6%" : "0 4%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {!isMobile ? (
          <>
            {/* LEFT NAVIGATION */}

            <div
              style={{
                flex: "1 1 0%",
                display: "flex",
                alignItems: "center",
                gap: "80px",
                justifyContent: "center",
                marginLeft: "-137px",
              }}
            >
              {leftLinks.map(renderDesktopLink)}
            </div>

            {/* CENTRE CURVED LOGO BADGE */}

            <Link
              href="/"
              aria-label="The Rings Hotel Home"
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",

                width: scrolled ? "190px" : "225px",
                height: scrolled ? "115px" : "155px",

                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                background: `
                  linear-gradient(
                    180deg,
                    rgba(22,40,76,0.96),
                    rgba(14,25,48,0.94)
                  )
                `,

                border: `1px solid ${colors.borderGold}`,
                borderTop: "none",

                borderRadius: "0 0 50% 50% / 0 0 35% 35%",

                boxShadow: `
                  0 12px 35px rgba(0,0,0,0.22),
                  inset 0 -1px 0 rgba(255,255,255,0.12)
                `,

                zIndex: 20,
                textDecoration: "none",
                transition: "all 0.4s ease",
              }}
            >
              {/* LOGO */}

              <Image
                src="/logo.png"
                alt="The Rings Hotel"
                width={300}
                height={300}
                priority
                style={{
                  width: scrolled ? "135px" : "175px",
                  height: scrolled ? "90px" : "125px",
                  objectFit: "contain",
                  filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.25))",
                  transition: "all 0.4s ease",
                }}
              />
            </Link>

            {/* RIGHT NAVIGATION */}

            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: "80px",
              }}
            >
              {rightLinks.map(renderDesktopLink)}
            </div>
          </>
        ) : (
          <>
            {/* LEFT BALANCING SPACER (keeps logo strictly centered) */}

            <div style={{ width: "40px", height: "40px", flexShrink: 0 }} />

            {/* MOBILE CENTERED CURVED LOGO CREST */}

            <Link
              href="/"
              aria-label="The Rings Hotel Home"
              onClick={() => setMenuOpen(false)}
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: scrolled ? "148px" : "164px",
                height: scrolled ? "86px" : "98px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: `
                  linear-gradient(
                    180deg,
                    rgba(22,40,76,0.98),
                    rgba(14,25,48,0.96)
                  )
                `,
                border: `1px solid ${colors.borderGold}`,
                borderTop: "none",
                borderRadius: "0 0 50% 50% / 0 0 38% 38%",
                boxShadow: `
                  0 10px 24px rgba(0,0,0,0.32),
                  inset 0 -1px 0 rgba(223,184,108,0.28)
                `,
                zIndex: 20,
                textDecoration: "none",
                transition: "all 0.35s ease",
              }}
            >
              {/* Subtle inner gold curve */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: "0 5px 5px 5px",
                  border: "1px solid rgba(223,184,108,0.22)",
                  borderTop: "none",
                  borderRadius: "0 0 50% 50% / 0 0 38% 38%",
                  pointerEvents: "none",
                }}
              />

              <Image
                src="/logo.png"
                alt="The Rings Hotel"
                width={300}
                height={300}
                priority
                style={{
                  width: scrolled ? "104px" : "116px",
                  height: scrolled ? "62px" : "70px",
                  objectFit: "contain",
                  filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.35))",
                  transition: "all 0.35s ease",
                  zIndex: 1,
                }}
              />
            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-end",
                gap: "6px",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                width: "40px",
                height: "40px",
                flexShrink: 0,
                zIndex: 25,
              }}
            >
              <span
                style={{
                  width: "26px",
                  height: "1.5px",
                  backgroundColor: colors.cream,
                  transition: "all 0.3s ease",
                  transform: menuOpen
                    ? "rotate(45deg) translate(5px,5px)"
                    : "none",
                }}
              />

              <span
                style={{
                  width: menuOpen ? "0" : "18px",
                  height: "1.5px",
                  backgroundColor: colors.gold,
                  opacity: menuOpen ? 0 : 1,
                  transition: "all 0.3s ease",
                }}
              />

              <span
                style={{
                  width: "26px",
                  height: "1.5px",
                  backgroundColor: colors.cream,
                  transition: "all 0.3s ease",
                  transform: menuOpen
                    ? "rotate(-45deg) translate(5px,-6px)"
                    : "none",
                }}
              />
            </button>
          </>
        )}
      </div>

      {/* MOBILE NAVIGATION */}

      {isMobile && (
        <nav
          style={{
            position: "absolute",
            top: "78px",
            left: 0,
            width: "100%",

            backgroundColor: "rgba(14,25,48,0.97)",

            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",

            display: "flex",
            flexDirection: "column",
            alignItems: "center",

            padding: menuOpen ? "24px 8% 40px" : "0 8%",

            maxHeight: menuOpen ? "100vh" : "0px",
            opacity: menuOpen ? 1 : 0,

            overflow: "hidden",
            pointerEvents: menuOpen ? "auto" : "none",

            borderBottom: menuOpen ? `1px solid ${colors.borderGold}` : "none",

            transition: "all 0.4s ease",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                width: "100%",
                textAlign: "center",
                color: colors.cream,
                textDecoration: "none",
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "12px",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "3px",
                padding: "16px 0",
                borderBottom: "1px solid rgba(242,232,208,0.08)",
              }}
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="https://bookings.skyrooms.in/roombooking?bkgpropid=1265&&bkgrooms=1"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            style={{
              width: "100%",
              maxWidth: "280px",
              backgroundColor: ctaHovered ? colors.amber : colors.gold,
              color: colors.navy,
              textDecoration: "none",
              padding: "15px 24px",
              textAlign: "center",
              marginTop: "28px",
              fontWeight: 700,
              fontSize: "11px",
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              transition: "background-color 0.25s ease",
            }}
          >
            Book Your Stay ↗
          </Link>
        </nav>
      )}
    </header>
  );
}
