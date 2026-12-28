"use client";

import Image from "next/image";

export default function AboutPage() {
  const navy = "#16284C";
  const cream = "#F2E8D0";
  const gold = "#D6A62E";
  const lightGold = "#F5D58D";

  return (
    <main
      style={{
        width: "100%",
        background: cream,
        overflow: "hidden",
      }}
    >
      {/* =====================================================
          SECTION 1 - ABOUT PAGE BANNER
      ===================================================== */}

     {/* =========================================
    ABOUT PAGE - ELEGANT HOTEL BANNER
========================================= */}

<section
  style={{
    width: "100%",
    height: "460px",
    position: "relative",
    overflow: "hidden",
    background: "#16284C",
  }}
>
  {/* BACKGROUND IMAGE */}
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

  {/* DARK OVERLAY */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(90deg, rgba(12,25,48,0.88), rgba(12,25,48,0.55) 50%, rgba(12,25,48,0.18))",
    }}
  />

  {/* LEFT CONTENT */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      zIndex: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-start",
      padding: "110px 10% 20px",
    }}
  >
    <div
      style={{
        textAlign: "left",
        maxWidth: "650px",
      }}
    >
      {/* MAIN TITLE */}
      <h1
        style={{
          color: "#F2E8D0",
          fontFamily: "var(--font-heading), serif",
          fontSize: "clamp(48px, 5.5vw, 72px)",
          fontWeight: "500",
          lineHeight: "1.15",
          margin: 0,
        }}
      >
        About
      </h1>

      <h2
        style={{
          color: "#D6A62E",
          fontFamily: "var(--font-heading), serif",
          fontSize: "clamp(42px, 5vw, 65px)",
          fontWeight: "500",
          fontStyle: "italic",
          lineHeight: "1.2",
          margin: "0",
        }}
      >
        The Rings Hotel
      </h2>

      {/* GOLD DIVIDER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          margin: "25px 0",
        }}
      >
        <span
          style={{
            width: "65px",
            height: "1px",
            background: "#D6A62E",
          }}
        />

        <span
          style={{
            width: "10px",
            height: "10px",
            background: "#D6A62E",
            transform: "rotate(45deg)",
          }}
        />

        <span
          style={{
            width: "30px",
            height: "1px",
            background: "#D6A62E",
          }}
        />
      </div>

      {/* SHORT TAGLINE */}
      <p
        style={{
          color: "#F2E8D0",
          fontFamily: "var(--font-body), sans-serif",
          fontSize: "16px",
          letterSpacing: "1px",
          lineHeight: "1.7",
          margin: 0,
        }}
      >
        Comfort, elegance and warm hospitality.
      </p>
    </div>
  </div>

  {/* BOTTOM GOLD BORDER */}
  <div
    style={{
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      height: "4px",
      background:
        "linear-gradient(90deg, #9A762A, #F5D58D, #D6A62E)",
      zIndex: 3,
    }}
  />
</section>

      {/* =====================================================
          SECTION 2 - ABOUT THE RINGS HOTEL
      ===================================================== */}

      <section
        style={{
          width: "100%",
          padding: "110px 7%",
          background: cream,
        }}
      >
        <div
          style={{
            maxWidth: "1250px",
            margin: "auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
            gap: "75px",
          }}
        >
          {/* LEFT IMAGE */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "550px",
              padding: "12px",
              border: `1px solid ${gold}`,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                position: "relative",
                overflow: "hidden",
                background: navy,
              }}
            >
              <Image
    src="/hotel-building.png"
    alt="The Rings Hotel accommodation"
    fill
    priority
    sizes="(max-width: 768px) 90vw, 45vw"
    style={{
      objectFit: "contain",
      objectPosition: "center",
    }}
  />
            </div>

            {/* Top Left Decoration */}
            <div
              style={{
                position: "absolute",
                top: "-8px",
                left: "-8px",
                width: "75px",
                height: "75px",
                borderTop: `3px solid ${gold}`,
                borderLeft: `3px solid ${gold}`,
                pointerEvents: "none",
              }}
            />

            {/* Bottom Right Decoration */}
            <div
              style={{
                position: "absolute",
                bottom: "-8px",
                right: "-8px",
                width: "75px",
                height: "75px",
                borderBottom: `3px solid ${gold}`,
                borderRight: `3px solid ${gold}`,
                pointerEvents: "none",
              }}
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <p
              style={{
                color: gold,
                fontSize: "12px",
                letterSpacing: "5px",
                fontWeight: "700",
                marginBottom: "20px",
              }}
            >
              WELCOME TO THE RINGS HOTEL
            </p>

            <h2
              style={{
                fontFamily: "var(--font-heading), serif",
                fontSize: "clamp(36px, 4vw, 56px)",
                color: navy,
                fontWeight: "500",
                lineHeight: "1.2",
                margin: "0 0 25px",
              }}
            >
              A Timeless Stay,
              <br />

              <span
                style={{
                  color: gold,
                  fontStyle: "italic",
                }}
              >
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

            <p
              style={{
                color: "#555555",
                fontSize: "15px",
                lineHeight: "2",
                marginBottom: "20px",
                fontFamily: "var(--font-body), sans-serif",
              }}
            >
              Welcome to The Rings Hotel, where comfort, elegance
              and warm hospitality come together to create a
              memorable experience. We believe every stay should
              feel special, with thoughtfully designed spaces and
              welcoming service.
            </p>

            <p
              style={{
                color: "#555555",
                fontSize: "15px",
                lineHeight: "2",
                marginBottom: "35px",
                fontFamily: "var(--font-body), sans-serif",
              }}
            >
              Whether you are visiting for business or leisure,
              our focus is to provide a relaxing atmosphere,
              comfortable accommodation and attentive hospitality
              throughout your stay.
            </p>

            {/* HOTEL SIGNATURE */}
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

      {/* =====================================================
          SECTION 3 - VISION & MISSION
      ===================================================== */}

      <section
        style={{
          width: "100%",
          padding: "100px 7% 115px",
          background: navy,
          position: "relative",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
          }}
        >
          {/* SECTION HEADING */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "65px",
            }}
          >
            <p
              style={{
                color: lightGold,
                fontSize: "12px",
                letterSpacing: "5px",
                fontWeight: "600",
                marginBottom: "18px",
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
              Our Vision &{" "}
              <span
                style={{
                  color: gold,
                  fontStyle: "italic",
                }}
              >
                Mission
              </span>
            </h2>

            {/* DECORATIVE DIVIDER */}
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
                margin: "auto",
              }}
            >
              Guided by our commitment to hospitality, we strive
              to make every guest experience comfortable,
              welcoming and memorable.
            </p>
          </div>

          {/* VISION & MISSION GRID */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "30px",
            }}
          >
            {/* VISION CARD */}
            <div
              style={{
                position: "relative",
                padding: "55px 45px",
                minHeight: "310px",
                border: "1px solid rgba(214,166,46,0.55)",
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.015))",
              }}
            >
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
                To become a preferred destination for travellers
                by creating exceptional hospitality experiences
                built on comfort, quality and genuine care.
              </p>

              <div
                style={{
                  position: "absolute",
                  right: "25px",
                  bottom: "15px",
                  color: "rgba(214,166,46,0.12)",
                  fontSize: "90px",
                  fontFamily: "var(--font-heading), serif",
                  pointerEvents: "none",
                }}
              >
                V
              </div>
            </div>

            {/* MISSION CARD */}
            <div
              style={{
                position: "relative",
                padding: "55px 45px",
                minHeight: "310px",
                border: "1px solid rgba(214,166,46,0.55)",
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.015))",
              }}
            >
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
                To deliver warm and personalised service,
                maintain comfortable accommodation and create
                a welcoming environment where every guest
                feels valued.
              </p>

              <div
                style={{
                  position: "absolute",
                  right: "25px",
                  bottom: "15px",
                  color: "rgba(214,166,46,0.12)",
                  fontSize: "90px",
                  fontFamily: "var(--font-heading), serif",
                  pointerEvents: "none",
                }}
              >
                M
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}