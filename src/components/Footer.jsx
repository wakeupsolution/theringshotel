"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const colors = {
    navy: "#0F1D3A",
    deepNavy: "#091326",
    cream: "#F2E8D0",
    gold: "#DFB86C",
    amber: "#FFB547",
    borderGold: "rgba(223, 184, 108, 0.26)",
  };

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Rooms", href: "/rooms" },
    { name: "Facilities", href: "/facilities" },
    { name: "Attractions", href: "/attractions" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="rings-footer">
      <style jsx>{`
        .rings-footer {
          position: relative;
          width: 100%;
          background: radial-gradient(
            circle at 50% 0%,
            #1a305b 0%,
            #0f1d3a 55%,
            #091326 100%
          );
          color: ${colors.cream};
          font-family: var(--font-body), sans-serif;
          overflow: hidden;
          isolation: isolate;
        }

        .footer-bg-pattern {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0.08;
          background-image:
            linear-gradient(45deg, rgba(223, 184, 108, 0.85) 1px, transparent 1px),
            linear-gradient(-45deg, rgba(223, 184, 108, 0.85) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.85) 0%,
            rgba(0, 0, 0, 0.35) 70%,
            rgba(0, 0, 0, 0.9) 100%
          );
          -webkit-mask-image: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.85) 0%,
            rgba(0, 0, 0, 0.35) 70%,
            rgba(0, 0, 0, 0.9) 100%
          );
        }

        .footer-top-glow {
          position: absolute;
          top: -80px;
          left: 50%;
          transform: translateX(-50%);
          width: 680px;
          height: 180px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(223, 184, 108, 0.16) 0%,
            rgba(223, 184, 108, 0) 70%
          );
          filter: blur(28px);
          z-index: 0;
          pointer-events: none;
        }

        .footer-top-border {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          border-top: 1px solid ${colors.borderGold};
        }

        .footer-top-diamond {
          width: 10px;
          height: 10px;
          background: ${colors.navy};
          border: 1px solid ${colors.gold};
          transform: rotate(45deg);
          margin-top: -6px;
          box-shadow: 0 0 12px rgba(223, 184, 108, 0.45);
        }

        .footer-cta-strip {
          position: relative;
          z-index: 2;
          max-width: 1380px;
          margin: 42px auto 0;
          padding: 28px 36px;
          width: calc(100% - 10%);
          background: rgba(9, 19, 38, 0.55);
          border: 1px solid ${colors.borderGold};
          box-shadow:
            inset 0 0 0 4px rgba(15, 29, 58, 0.5),
            inset 0 0 0 5px rgba(223, 184, 108, 0.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          box-sizing: border-box;
        }

        .footer-cta-eyebrow {
          color: ${colors.gold};
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin: 0 0 6px;
        }

        .footer-cta-title {
          font-family: var(--font-heading), serif;
          font-size: clamp(22px, 2.5vw, 30px);
          font-weight: 500;
          color: ${colors.cream};
          margin: 0;
          letter-spacing: 0.4px;
        }

        .footer-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 26px;
          background: ${colors.gold};
          color: ${colors.deepNavy};
          border: 1px solid ${colors.gold};
          text-decoration: none;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .footer-cta-btn:hover {
          background: transparent;
          color: ${colors.gold};
        }

        .footer-main {
          position: relative;
          z-index: 2;
          max-width: 1450px;
          margin: 0 auto;
          padding: 64px 5% 56px;
          display: grid;
          grid-template-columns: 1.25fr 0.85fr 1fr 1.15fr;
          gap: 48px;
          box-sizing: border-box;
        }

        .footer-col {
          min-width: 0;
        }

        .footer-links-list {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }

        .footer-brand-title {
          font-family: var(--font-heading), serif;
          font-size: 34px;
          font-weight: 600;
          letter-spacing: 4px;
          color: ${colors.cream};
          line-height: 1;
        }

        .footer-brand-sub {
          display: flex;
          align-items: center;
          gap: 10px;
          color: ${colors.gold};
          font-size: 10px;
          letter-spacing: 4px;
          margin-top: 10px;
        }

        .footer-brand-sub::after {
          content: "";
          width: 36px;
          height: 1px;
          background: ${colors.gold};
          opacity: 0.6;
        }

        .footer-brand-desc {
          color: rgba(242, 232, 208, 0.76);
          font-size: 14px;
          line-height: 1.9;
          max-width: 300px;
          margin: 22px 0 26px;
        }

        .footer-socials {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .footer-social-btn {
          width: 40px;
          height: 40px;
          border: 1px solid ${colors.borderGold};
          color: ${colors.gold};
          background: rgba(9, 19, 38, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .footer-social-btn:hover {
          background: ${colors.gold};
          color: ${colors.deepNavy};
          border-color: ${colors.gold};
          transform: translateY(-2px);
        }

        .footer-heading {
          position: relative;
          color: ${colors.gold};
          font-family: var(--font-heading), serif;
          font-size: 23px;
          font-weight: 500;
          letter-spacing: 0.8px;
          margin: 0 0 24px;
          padding-bottom: 12px;
        }

        .footer-heading::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 42px;
          height: 1px;
          background: ${colors.gold};
        }

        .footer-label {
          color: ${colors.gold};
          font-size: 10px;
          letter-spacing: 2.2px;
          margin: 0 0 8px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .footer-text {
          color: rgba(242, 232, 208, 0.82);
          font-size: 14px;
          line-height: 1.85;
          margin: 0;
        }

        .footer-contact-link {
          color: rgba(242, 232, 208, 0.88);
          text-decoration: none;
          font-size: 14px;
          line-height: 1.6;
          transition: color 0.25s ease;
          overflow-wrap: anywhere;
        }

        .footer-contact-link:hover {
          color: ${colors.gold};
        }

        .footer-map-frame {
          position: relative;
          padding: 6px;
          border: 1px solid ${colors.borderGold};
          background: rgba(9, 19, 38, 0.5);
        }

        .footer-map-corner {
          position: absolute;
          width: 12px;
          height: 12px;
          pointer-events: none;
          z-index: 2;
        }

        .mc-tl {
          top: -1px;
          left: -1px;
          border-top: 2px solid ${colors.gold};
          border-left: 2px solid ${colors.gold};
        }
        .mc-tr {
          top: -1px;
          right: -1px;
          border-top: 2px solid ${colors.gold};
          border-right: 2px solid ${colors.gold};
        }
        .mc-bl {
          bottom: -1px;
          left: -1px;
          border-bottom: 2px solid ${colors.gold};
          border-left: 2px solid ${colors.gold};
        }
        .mc-br {
          bottom: -1px;
          right: -1px;
          border-bottom: 2px solid ${colors.gold};
          border-right: 2px solid ${colors.gold};
        }

        .footer-map-inner {
          width: 100%;
          height: 185px;
          overflow: hidden;
          background: ${colors.cream};
        }

        .footer-map-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 15px;
          color: ${colors.gold};
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          text-decoration: none;
          transition: gap 0.25s ease, color 0.25s ease;
        }

        .footer-map-link:hover {
          gap: 12px;
          color: ${colors.cream};
        }

        .footer-divider {
          position: relative;
          z-index: 2;
          width: 90%;
          max-width: 1350px;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            ${colors.gold},
            transparent
          );
          opacity: 0.45;
          margin: 0 auto;
        }

        .footer-bottom {
          position: relative;
          z-index: 2;
          max-width: 1450px;
          margin: 0 auto;
          padding: 22px 5%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          box-sizing: border-box;
        }

        .footer-copy {
          color: rgba(242, 232, 208, 0.72);
          font-size: 12px;
          letter-spacing: 0.5px;
          margin: 0;
        }

        .footer-credit {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .footer-credit span {
          color: rgba(242, 232, 208, 0.68);
          font-size: 12px;
        }

        @media (max-width: 1080px) {
          .footer-main {
            grid-template-columns: repeat(2, 1fr);
            gap: 44px;
          }
        }

        @media (max-width: 640px) {
          .footer-cta-strip {
            padding: 24px 20px;
            flex-direction: column;
            align-items: flex-start;
            margin-top: 32px;
          }

          .footer-main {
            grid-template-columns: 1fr;
            gap: 38px;
            padding: 48px 6% 42px;
          }

          .footer-bottom {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
        }
      `}</style>

      <div className="footer-bg-pattern" aria-hidden="true" />
      <div className="footer-top-glow" aria-hidden="true" />

      <div className="footer-top-border" aria-hidden="true">
        <span className="footer-top-diamond" />
      </div>

      <div className="footer-cta-strip">
        <div>
          <p className="footer-cta-eyebrow">Reserve Your Experience</p>
          <h2 className="footer-cta-title">
            Timeless Hospitality Awaits in Chennai
          </h2>
        </div>

        <Link href="https://bookings.skyrooms.in/roombooking?bkgpropid=1265&&bkgrooms=1"
            target="_blank"
            rel="noopener noreferrer"className="footer-cta-btn">
          Book Your Stay ↗
        </Link>
      </div>

      <div className="footer-main">
        {/* ABOUT HOTEL */}
        <div className="footer-col">
          <Link
            href="/"
            style={{
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            <div className="footer-brand-title">THE RINGS</div>
            <div className="footer-brand-sub">HOTEL &amp; RESORT</div>
          </Link>

          <p className="footer-brand-desc">
            Experience comfort, elegance and warm hospitality at The Rings
            Hotel. We look forward to making every stay memorable.
          </p>

          <div className="footer-socials">
            {[
              { name: "FB", href: "#" },
              { name: "IG", href: "https://www.instagram.com/therings_hotel/" },
              { name: "YT", href: "#" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="footer-social-btn"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>

          <nav aria-label="Footer quick links" className="footer-links-list">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "rgba(242, 232, 208, 0.86)",
                  textDecoration: "none",
                  fontSize: "14px",
                  lineHeight: 1.5,
                  padding: "2px 0",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "8px",
                    height: "1px",
                    backgroundColor: colors.gold,
                    flexShrink: 0,
                  }}
                />
                <span>{link.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* ADDRESS & CONTACT */}
        <div className="footer-col">
          <h3 className="footer-heading">Get In Touch</h3>

          <div style={{ marginBottom: "20px" }}>
            <p className="footer-label">Address</p>
            <p className="footer-text">
              No. 7, Bharathi Salai,
              <br />
              Pycrofts Road,
              <br />
              Chennai, Tamil Nadu 600005.
            </p>
          </div>

          <div style={{ marginBottom: "18px" }}>
            <p className="footer-label">Phone</p>
            <a href="tel:7871907000" className="footer-contact-link">
              +91 78719 07000
            </a>
          </div>

          <div>
            <p className="footer-label">Email</p>
            <a
              href="mailto:theringshotel7@gmail.com"
              className="footer-contact-link"
            >
              theringshotel7@gmail.com
            </a>
          </div>
        </div>

        {/* GOOGLE MAP */}
        <div className="footer-col">
          <h3 className="footer-heading">Find Us</h3>

          <div className="footer-map-frame">
            <span className="footer-map-corner mc-tl" aria-hidden="true" />
            <span className="footer-map-corner mc-tr" aria-hidden="true" />
            <span className="footer-map-corner mc-bl" aria-hidden="true" />
            <span className="footer-map-corner mc-br" aria-hidden="true" />

            <div className="footer-map-inner">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6536396808283!2d80.28011819999999!3d13.057704999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52697a803ab601%3A0x3bd590bc47552610!2sThe%20Rings%20Hotel!5e0!3m2!1sen!2sin!4v1798288626303!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  display: "block",
                }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                title="The Rings Hotel Google Maps"
              />
            </div>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=The+Rings+Hotel+Chennai"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-map-link"
          >
            View Larger Map →
          </a>
        </div>
      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <p className="footer-copy">
          © 2026 THE RINGS HOTEL. All Rights Reserved.
        </p>

        <div className="footer-credit">
          <span>Designed &amp; Developed by</span>

          <Image
            src="/wakeup.png"
            alt="Baker Solution"
            width={125}
            height={38}
            style={{
              width: "125px",
              height: "38px",
              objectFit: "contain",
              objectPosition: "left center",
            }}
          />
        </div>
      </div>
    </footer>
  );
}