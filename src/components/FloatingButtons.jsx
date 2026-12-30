"use client";

import { useEffect, useState, useRef } from "react";

export default function FloatingButtons() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    const handleScroll = () => {
      // Hide immediately when scrolling (up or down)
      setIsVisible(false);

      // Reset the timer on every scroll tick
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }

      // Show again 350ms after scrolling stops
      scrollTimerRef.current = setTimeout(() => {
        setIsVisible(true);
      }, 350);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", checkScreen);
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  if (!isDesktop) return null;

  return (
    <>
      <style>{`
        .rings-floating-dock {
          position: fixed;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%) translateY(0);
          opacity: 1;
          z-index: 99999;
          display: flex;
          align-items: center;
          padding: 6px;
          border-radius: 999px;
          background: rgba(22, 40, 76, 0.94);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(214, 166, 46, 0.45);
          box-shadow: 0 18px 40px rgba(10, 20, 38, 0.38),
                      0 0 0 1px rgba(245, 213, 141, 0.12) inset;
          font-family: var(--font-body), sans-serif;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 0.28s ease,
                      box-shadow 0.35s ease;
          pointer-events: auto;
        }

        .rings-floating-dock.is-hidden {
          transform: translateX(-50%) translateY(28px);
          opacity: 0;
          pointer-events: none;
        }

        .rings-floating-dock:not(.is-hidden):hover {
          transform: translateX(-50%) translateY(-3px);
          box-shadow: 0 22px 48px rgba(10, 20, 38, 0.48),
                      0 0 24px rgba(214, 166, 46, 0.18);
        }

        .rings-dock-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          white-space: nowrap;
          border-radius: 999px;
          transition: all 0.28s ease;
        }

        .rings-dock-contact {
          color: #F2E8D0;
          padding: 12px 24px 12px 22px;
        }

        .rings-dock-contact:hover {
          color: #F5D58D;
          background: rgba(255, 255, 255, 0.06);
        }

        .rings-dock-divider {
          width: 1px;
          height: 22px;
          background: linear-gradient(
            to bottom,
            transparent,
            rgba(214, 166, 46, 0.65),
            transparent
          );
          margin: 0 6px;
        }

        .rings-dock-book {
          background: linear-gradient(135deg, #D6A62E 0%, #EBC86E 100%);
          color: #16284C;
          padding: 12px 28px;
          font-weight: 700;
          box-shadow: 0 4px 14px rgba(214, 166, 46, 0.28);
        }

        .rings-dock-book:hover {
          background: linear-gradient(135deg, #EBC86E 0%, #F5D58D 100%);
          box-shadow: 0 6px 20px rgba(214, 166, 46, 0.42);
        }

        .rings-dock-icon {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
          transition: transform 0.28s ease;
        }

        .rings-dock-link:hover .rings-dock-icon {
          transform: scale(1.1);
        }
      `}</style>

      <nav
        className={`rings-floating-dock ${isVisible ? "" : "is-hidden"}`}
        aria-label="Quick hotel actions"
      >
        {/* CONTACT BUTTON */}
        <a
          href="/contact"
          aria-label="Contact The Rings Hotel"
          className="rings-dock-link rings-dock-contact"
        >
          <svg
            className="rings-dock-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>Contact Us</span>
        </a>

        <span className="rings-dock-divider" aria-hidden="true" />

        {/* BOOKING BUTTON */}
        <a
          href="https://bookings.skyrooms.in/roombooking?bkgpropid=1265&&bkgrooms=1"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book a room at The Rings Hotel"
          className="rings-dock-link rings-dock-book"
        >
          <svg
            className="rings-dock-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <path d="M9 16l2 2 4-4" />
          </svg>
          <span>Book Your Stay</span>
        </a>
      </nav>
    </>
  );
}
