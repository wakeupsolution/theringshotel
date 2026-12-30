import Link from "next/link";

export default function FloatIcon() {
  const phone = "7871907000";

  const whatsappMessage = encodeURIComponent(
    "Hello The Rings Hotel, I would like to know more about room availability and booking.",
  );

  return (
    <>
      <style>{`
        .rings-floating-container {
          position: fixed;
          right: 25px;
          bottom: 28px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
        }

        /* COMMON BUTTON */

        .rings-float-circle {
          width: 60px;
          height: 60px;
          min-width: 60px;
          min-height: 60px;
          padding: 0;
          box-sizing: border-box;

          display: grid;
          place-items: center;

          flex-shrink: 0;
          border-radius: 50%;
          text-decoration: none;
          line-height: 0;

          transition: transform 0.35s ease,
                      box-shadow 0.35s ease,
                      background 0.35s ease;
        }

        .rings-float-circle svg {
          display: block;
          margin: 0;
          padding: 0;
          flex-shrink: 0;
        }

        .rings-float-circle:hover {
          transform: translateY(-5px) scale(1.08);
        }

        /* BOOKING */

        .rings-booking-btn {
          background: linear-gradient(
            145deg,
            #ffe6a1,
            #d6a62e
          );

          color: #16284c;
          border: 2px solid #fff0c5;

          box-shadow:
            0 5px 20px rgba(214,166,46,0.35),
            inset 0 2px 5px rgba(255,255,255,0.4);

          animation: ringsBookingGlow 3s ease-in-out infinite;
        }

        .rings-booking-btn:hover {
          background: #16284c;
          color: #ffcf70;
          border-color: #d6a62e;
          box-shadow: 0 8px 25px rgba(214,166,46,0.45);
        }

        /* PHONE */

        .rings-phone-btn {
          background: linear-gradient(
            145deg,
            #294675,
            #16284c
          );

          color: #ffffff;
          border: 2px solid #d6a62e;

          box-shadow: 0 5px 20px rgba(22,40,76,0.3);
        }

        .rings-phone-btn:hover {
          background: linear-gradient(
            145deg,
            #e8bd58,
            #d6a62e
          );

          color: #16284c;
          box-shadow: 0 8px 25px rgba(214,166,46,0.4);
        }

        /* WHATSAPP */

        .rings-whatsapp-btn {
          background: linear-gradient(
            145deg,
            #39df80,
            #119b55
          );

          color: #ffffff;
          border: 2px solid #ffffff;

          box-shadow: 0 5px 20px rgba(37,211,102,0.3);
        }

        .rings-whatsapp-btn:hover {
          background: linear-gradient(
            145deg,
            #128c52,
            #075d36
          );

          box-shadow: 0 8px 25px rgba(37,211,102,0.45);
        }

        /* BOOKING GLOW */

        @keyframes ringsBookingGlow {
          0%, 100% {
            box-shadow: 0 5px 20px rgba(214,166,46,0.25);
          }

          50% {
            box-shadow: 0 5px 30px rgba(214,166,46,0.55);
          }
        }

        /* MOBILE */

        @media (max-width: 768px) {
          .rings-floating-container {
            right: 15px;
            bottom: 22px;
            gap: 12px;
          }

          .rings-float-circle {
            width: 55px;
            height: 55px;
            min-width: 55px;
            min-height: 55px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .rings-booking-btn {
            animation: none;
          }

          .rings-float-circle {
            transition: none;
          }
        }
      `}</style>

      <div className="rings-floating-container">
        {/* BOOKING */}

        <Link
          href="https://bookings.skyrooms.in/roombooking?bkgpropid=1265&&bkgrooms=1"
          target="_blank"
          rel="noopener noreferrer"
          className="rings-float-circle rings-booking-btn"
          aria-label="Book Now"
          title="Book Now"
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 11h18" />
            <path d="m9 16 2 2 4-4" />
          </svg>
        </Link>

        {/* PHONE */}

        <Link
          href={`tel:${phone}`}
          className="rings-float-circle rings-phone-btn"
          aria-label="Call The Rings Hotel"
          title="Call The Rings Hotel"
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.34 1.9.66 2.8a2 2 0 0 1-.45 2.11L8.05 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.32 1.84.54 2.8.66A2 2 0 0 1 22 16.92z" />
          </svg>
        </Link>

        {/* WHATSAPP */}

        <Link
          href={`https://wa.me/91${phone}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rings-float-circle rings-whatsapp-btn"
          aria-label="WhatsApp The Rings Hotel"
          title="WhatsApp The Rings Hotel"
        >
          <svg
            width="27"
            height="27"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.33 4.97L2 22l5.26-1.38a9.9 9.9 0 0 0 4.77 1.22h.01c5.46 0 9.91-4.45 9.91-9.91A9.86 9.86 0 0 0 19.05 4.9 9.85 9.85 0 0 0 12.04 2zm0 18.16h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.27-4.39c0-4.56 3.71-8.27 8.28-8.27 2.21 0 4.29.86 5.85 2.43a8.21 8.21 0 0 1 2.42 5.85c0 4.56-3.71 8.24-8.28 8.24z" />
          </svg>
        </Link>
      </div>
    </>
  );
}
