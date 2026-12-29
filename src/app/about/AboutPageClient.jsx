"use client";

import Image from "next/image";
export default function AboutPage() {
  const navy = "#16284C";
  const cream = "#F2E8D0";
  const gold = "#D6A62E";
  const lightGold = "#F5D58D";

  return (
    <main className="about-page">
      <style jsx>{`
        .about-page {
          width: 100%;
          background: ${cream};
          overflow-x: clip;
        }

        /* SECTION 1 - BANNER */
        .about-banner {
          width: 100%;
          height: 460px;
          position: relative;
          overflow: hidden;
          background: ${navy};
        }

        .about-banner-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(12, 25, 48, 0.88),
            rgba(12, 25, 48, 0.55) 50%,
            rgba(12, 25, 48, 0.18)
          );
          z-index: 1;
        }

        .about-banner-content {
          position: relative;
          height: 100%;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 110px 10% 20px;
          box-sizing: border-box;
        }

        .about-banner-inner {
          text-align: left;
          max-width: 650px;
        }

        .about-banner-title {
          color: ${cream};
          font-family: var(--font-heading), serif;
          font-size: clamp(48px, 5.5vw, 62px);
          font-weight: 500;
          line-height: 1.15;
          margin: 0;
        }

        .about-banner-subtitle {
          color: ${gold};
          font-family: var(--font-heading), serif;
          font-size: clamp(42px, 5vw, 55px);
          font-weight: 500;
          font-style: italic;
          line-height: 1.2;
          margin: 0;
        }

        .about-banner-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 25px 0;
        }

        .about-banner-tagline {
          color: ${cream};
          font-family: var(--font-body), sans-serif;
          font-size: 16px;
          letter-spacing: 1px;
          line-height: 1.7;
          margin: 0;
        }

        /* SECTION 2 - ABOUT */
        .about-story {
          width: 100%;
          padding: 110px 7%;
          background: ${cream};
          box-sizing: border-box;
        }

        .about-story-grid {
          max-width: 1250px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 75px;
        }

        .about-image-frame {
          position: relative;
          width: 100%;
          height: 550px;
          padding: 12px;
          border: 1px solid ${gold};
          box-sizing: border-box;
        }

        .about-image-inner {
          width: 100%;
          height: 100%;
          position: relative;
          overflow: hidden;
          background: ${navy};
        }

        .about-corner-tl {
          position: absolute;
          top: -8px;
          left: -8px;
          width: 75px;
          height: 75px;
          border-top: 3px solid ${gold};
          border-left: 3px solid ${gold};
          pointer-events: none;
        }

        .about-corner-br {
          position: absolute;
          bottom: -8px;
          right: -8px;
          width: 75px;
          height: 75px;
          border-bottom: 3px solid ${gold};
          border-right: 3px solid ${gold};
          pointer-events: none;
        }

        .about-eyebrow {
          color: ${gold};
          font-size: 12px;
          letter-spacing: 5px;
          font-weight: 700;
          margin: 0 0 20px;
        }

        .about-heading {
          font-family: var(--font-heading), serif;
          font-size: clamp(36px, 4vw, 56px);
          color: ${navy};
          font-weight: 500;
          line-height: 1.2;
          margin: 0 0 25px;
        }

        .about-copy {
          color: #555555;
          font-size: 15px;
          line-height: 2;
          margin: 0 0 20px;
          font-family: var(--font-body), sans-serif;
        }

        .about-copy--last {
          margin-bottom: 35px;
        }

        /* SECTION 3 - VISION & MISSION */
        .about-vm {
          width: 100%;
          padding: 100px 7% 115px;
          background: ${navy};
          position: relative;
          box-sizing: border-box;
        }

        .about-vm-inner {
          max-width: 1200px;
          margin: 0 auto;
        }

        .about-vm-header {
          text-align: center;
          margin-bottom: 65px;
        }

        .about-vm-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }

        .about-vm-card {
          position: relative;
          padding: 55px 45px;
          min-height: 310px;
          border: 1px solid rgba(214, 166, 46, 0.55);
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.07),
            rgba(255, 255, 255, 0.015)
          );
          box-sizing: border-box;
          overflow: hidden;
        }

        .about-vm-letter {
          position: absolute;
          right: 25px;
          bottom: 15px;
          color: rgba(214, 166, 46, 0.12);
          font-size: 90px;
          font-family: var(--font-heading), serif;
          line-height: 1;
          pointer-events: none;
        }

        /* TABLET & MOBILE */
        @media (max-width: 900px) {
          .about-banner {
            height: auto;
            min-height: 360px;
          }

          .about-banner-overlay {
            background: linear-gradient(
              180deg,
              rgba(12, 25, 48, 0.84) 0%,
              rgba(12, 25, 48, 0.72) 60%,
              rgba(12, 25, 48, 0.9) 100%
            );
          }

          .about-banner-content {
            padding: 112px 6% 44px;
            justify-content: center;
          }

          .about-banner-inner {
            text-align: center;
            max-width: 520px;
          }

          .about-banner-divider {
            justify-content: center;
            margin: 18px 0;
          }

          .about-banner-tagline {
            font-size: 14px;
          }

          .about-story {
            padding: 64px 6%;
          }

          .about-story-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }

          .about-image-frame {
            height: 360px;
            max-width: 440px;
            margin: 0 auto;
          }

          .about-corner-tl,
          .about-corner-br {
            width: 48px;
            height: 48px;
          }

          .about-eyebrow {
            letter-spacing: 3px;
            margin-bottom: 12px;
          }

          .about-copy {
            line-height: 1.8;
          }

          .about-vm {
            padding: 64px 6% 76px;
          }

          .about-vm-header {
            margin-bottom: 40px;
          }

          .about-vm-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .about-vm-card {
            padding: 34px 26px;
            min-height: 0;
          }

          .about-vm-letter {
            font-size: 68px;
            right: 18px;
            bottom: 8px;
          }
        }

        @media (max-width: 480px) {
          .about-image-frame {
            height: 300px;
          }

          .about-banner-title {
            font-size: 42px;
          }

          .about-banner-subtitle {
            font-size: 36px;
          }
        }
      `}</style>

      {/* SECTION 1 - ABOUT PAGE BANNER */}
      <section className="about-banner">
        <Image
          src="/alterbanner.png"
          alt="The Rings Hotel"
          fill
          priority
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        <div className="about-banner-overlay" />

        <div className="about-banner-content">
          <div className="about-banner-inner">
            <h1 className="about-banner-title">
              About The Rings Hotel
            </h1>

            <h2 className="about-banner-subtitle">Triplicane, Chennai</h2>

            <div className="about-banner-divider">
              <span
                style={{
                  width: "65px",
                  height: "1px",
                  background: gold,
                }}
              />
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  background: gold,
                  transform: "rotate(45deg)",
                }}
              />
              <span
                style={{
                  width: "30px",
                  height: "1px",
                  background: gold,
                }}
              />
            </div>

            <p className="about-banner-tagline">
              Comfort, elegance and warm hospitality.
            </p>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "4px",
            background: "linear-gradient(90deg, #9A762A, #F5D58D, #D6A62E)",
            zIndex: 3,
          }}
        />
      </section>

      {/* SECTION 2 - ABOUT THE RINGS HOTEL */}
      <section className="about-story">
        <div className="about-story-grid">
          <div className="about-image-frame">
            <div className="about-image-inner">
              <Image
                src="/hotel-building.png"
                alt="The Rings Hotel accommodation"
                fill
                priority
                sizes="(max-width: 900px) 90vw, 45vw"
                style={{
                  objectFit: "contain",
                  objectPosition: "center",
                }}
              />
            </div>

            <div className="about-corner-tl" />
            <div className="about-corner-br" />
          </div>

          <div>
            <p className="about-eyebrow">WELCOME TO THE RINGS HOTEL</p>

            <h2 className="about-heading">
              A Timeless Stay,
              <br />
              <span style={{ color: gold, fontStyle: "italic" }}>
                A Memorable Experience
              </span>
            </h2>

            <div
              style={{
                width: "75px",
                height: "2px",
                background: gold,
                marginBottom: "28px",
              }}
            />

            <p className="about-copy">
              Welcome to The Rings Hotel, where comfort, elegance and warm
              hospitality come together to create a memorable experience. We
              believe every stay should feel special, with thoughtfully designed
              spaces and welcoming service.
            </p>

            <p className="about-copy about-copy--last">
              Whether you are visiting for business or leisure, our focus is to
              provide a relaxing atmosphere, comfortable accommodation and
              attentive hospitality throughout your stay.
            </p>

            <div
              style={{
                borderLeft: `3px solid ${gold}`,
                paddingLeft: "20px",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-heading), serif",
                  color: navy,
                  fontSize: "24px",
                  fontWeight: "500",
                  margin: "0 0 7px",
                }}
              >
                The Rings Hotel
              </h3>

              <p
                style={{
                  color: "#8A7651",
                  fontSize: "12px",
                  letterSpacing: "2px",
                  margin: 0,
                }}
              >
                COMFORT · ELEGANCE · HOSPITALITY
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - VISION & MISSION */}
      <section className="about-vm">
        <div className="about-vm-inner">
          <div className="about-vm-header">
            <p
              style={{
                color: lightGold,
                fontSize: "12px",
                letterSpacing: "5px",
                fontWeight: "600",
                margin: "0 0 18px",
              }}
            >
              WHAT DEFINES US
            </p>

            <h2
              style={{
                fontFamily: "var(--font-heading), serif",
                color: cream,
                fontSize: "clamp(35px, 4vw, 52px)",
                fontWeight: "500",
                margin: 0,
              }}
            >
              Our Vision &amp;{" "}
              <span style={{ color: gold, fontStyle: "italic" }}>Mission</span>
            </h2>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "12px",
                margin: "25px auto",
              }}
            >
              <span
                style={{
                  width: "55px",
                  height: "1px",
                  background: gold,
                }}
              />
              <span
                style={{
                  width: "9px",
                  height: "9px",
                  background: gold,
                  transform: "rotate(45deg)",
                }}
              />
              <span
                style={{
                  width: "55px",
                  height: "1px",
                  background: gold,
                }}
              />
            </div>

            <p
              style={{
                color: "#D2D5DD",
                fontSize: "15px",
                lineHeight: "1.8",
                maxWidth: "650px",
                margin: "0 auto",
              }}
            >
              Guided by our commitment to hospitality, we strive to make every
              guest experience comfortable, welcoming and memorable.
            </p>
          </div>

          <div className="about-vm-grid">
            <div className="about-vm-card">
              <span
                style={{
                  color: gold,
                  fontFamily: "var(--font-heading), serif",
                  fontSize: "50px",
                  lineHeight: 1,
                }}
              >
                01
              </span>

              <h3
                style={{
                  color: cream,
                  fontFamily: "var(--font-heading), serif",
                  fontSize: "34px",
                  fontWeight: "500",
                  margin: "25px 0 18px",
                }}
              >
                Our Vision
              </h3>

              <div
                style={{
                  width: "55px",
                  height: "2px",
                  background: gold,
                  marginBottom: "22px",
                }}
              />

              <p
                style={{
                  color: "#D2D5DD",
                  fontSize: "15px",
                  lineHeight: "1.9",
                  margin: 0,
                }}
              >
                To become a preferred destination for travellers by creating
                exceptional hospitality experiences built on comfort, quality and
                genuine care.
              </p>

              <div className="about-vm-letter" aria-hidden="true">
                V
              </div>
            </div>

            <div className="about-vm-card">
              <span
                style={{
                  color: gold,
                  fontFamily: "var(--font-heading), serif",
                  fontSize: "50px",
                  lineHeight: 1,
                }}
              >
                02
              </span>

              <h3
                style={{
                  color: cream,
                  fontFamily: "var(--font-heading), serif",
                  fontSize: "34px",
                  fontWeight: "500",
                  margin: "25px 0 18px",
                }}
              >
                Our Mission
              </h3>

              <div
                style={{
                  width: "55px",
                  height: "2px",
                  background: gold,
                  marginBottom: "22px",
                }}
              />

              <p
                style={{
                  color: "#D2D5DD",
                  fontSize: "15px",
                  lineHeight: "1.9",
                  margin: 0,
                }}
              >
                To deliver warm and personalised service, maintain comfortable
                accommodation and create a welcoming environment where every guest
                feels valued.
              </p>

              <div className="about-vm-letter" aria-hidden="true">
                M
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}