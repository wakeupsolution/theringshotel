"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
const facilities = [
  {
    number: "01",
    title: "Air Conditioned Comfort",
    description:
      "Enjoy a cool and relaxing atmosphere with comfortable air-conditioned rooms designed for a pleasant stay.",
    image: "/facilities/air.jpg",
  },
  {
    number: "02",
    title: "Entertainment & Television",
    description:
      "Unwind in your room with television entertainment and a comfortable space to relax after a busy day.",
    image: "/facilities/tv.jpg",
  },
  {
    number: "03",
    title: "Mini Refrigerator",
    description:
      "Keep your refreshments and essentials conveniently stored with the in-room mini refrigerator.",
    image: "/facilities/cold.jpg",
  },
  {
    number: "04",
    title: "Digital Safety Locker",
    description:
      "Enjoy added convenience with a digital locker for keeping your personal belongings secure.",
    image: "/facilities/lock.jpg",
  },
  {
    number: "05",
    title: "Tea & Coffee Facilities",
    description:
      "Enjoy a refreshing cup of tea or coffee with convenient in-room beverage facilities.",
    image: "/facilities/tea.jpg",
  },
  {
    number: "06",
    title: "Modern Bathroom Amenities",
    description:
      "Experience everyday convenience with essential toiletries, fresh towels and thoughtfully provided bathroom amenities.",
    image: "/facilities/bathroom.jpg",
  },
  {
    number: "07",
    title: "24/7 Hot Water",
    description:
      "Enjoy the convenience of hot water whenever you need it during your stay.",
    image: "/facilities/hotwater.jpg",
  },
  {
    number: "08",
    title: "Attentive Room Service",
    description:
      "Our hospitality team is dedicated to making your stay comfortable with attentive service and assistance.",
    image: "/facilities/roomservice.jpg",
  },
];

export default function FacilitiesPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 650);
      setIsTablet(
        window.innerWidth > 650 && window.innerWidth <= 1000
      );
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const navy = "#16284C";
  const cream = "#F2E8D0";
  const gold = "#D6A62E";
  const lightGold = "#F5D58D";

  return (
    <main
      style={{
        width: "100%",
        overflow: "hidden",
        background: cream,
      }}
    >
      {/* =================================================
          SECTION 1 - ELEGANT FACILITIES BANNER
      ================================================= */}

      <section
        style={{
          width: "100%",
          height: "460px",
          position: "relative",
          overflow: "hidden",
          background: navy,
        }}
      >
        {/* BACKGROUND IMAGE */}

        <Image
          src="/alterbanner.png"
          alt="The Rings Hotel Facilities"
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
            padding: isMobile
              ? "100px 25px 20px"
              : "110px 9% 20px",
          }}
        >
          <div
            style={{
              textAlign: "left",
              maxWidth: "750px",
              width: "100%",
            }}
          >
            <h1
              style={{
                color: cream,
                fontFamily: "var(--font-heading), serif",
                fontSize: "clamp(48px, 5.5vw, 62px)",
                fontWeight: "500",
                lineHeight: "1.12",
                margin: 0,
              }}
            >
              Hotel Facilities in Triplicane
            </h1>

            <h2
              style={{
                color: gold,
                fontFamily: "var(--font-heading), serif",
                fontSize: "clamp(43px, 5vw, 55px)",
                fontWeight: "500",
                fontStyle: "italic",
                lineHeight: "1.2",
                margin: "4px 0 0",
              }}
            >
              The Rings Hotel
            </h2>

            {/* GOLD DIVIDER */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                margin: "30px 0",
              }}
            >
              <span
                style={{
                  width: "80px",
                  height: "1px",
                  background: gold,
                }}
              />

              <span
                style={{
                  width: "11px",
                  height: "11px",
                  background: gold,
                  transform: "rotate(45deg)",
                }}
              />

              <span
                style={{
                  width: "40px",
                  height: "1px",
                  background: gold,
                }}
              />
            </div>

            {/* TAGLINE */}

            <p
              style={{
                color: cream,
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "16px",
                letterSpacing: "1px",
                lineHeight: "1.8",
                margin: 0,
              }}
            >
              Thoughtful comforts for a memorable stay.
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

      {/* =================================================
          SECTION 2 - FACILITIES IMAGE CARDS
      ================================================= */}

      <section
        style={{
          width: "100%",
          background: cream,
          padding: isMobile
            ? "65px 20px 75px"
            : isTablet
              ? "80px 5%"
              : "110px 7%",
        }}
      >
        <div
          style={{
            maxWidth: "1300px",
            margin: "0 auto",
          }}
        >
          {/* SECTION HEADING */}

          <div
            style={{
              textAlign: "center",
              maxWidth: "750px",
              margin: "0 auto 65px",
            }}
          >
            <p
              style={{
                color: gold,
                fontSize: "11px",
                fontWeight: "700",
                letterSpacing: "5px",
                marginBottom: "18px",
              }}
            >
              COMFORT IN EVERY DETAIL
            </p>

            <h2
              style={{
                color: navy,
                fontFamily: "var(--font-heading), serif",
                fontSize: isMobile ? "37px" : "55px",
                fontWeight: "500",
                lineHeight: "1.2",
                margin: 0,
              }}
            >
              Facilities &{" "}
              <span
                style={{
                  color: gold,
                  fontStyle: "italic",
                }}
              >
                Amenities
              </span>
            </h2>

            {/* DIVIDER */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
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
                color: "#66615A",
                fontSize: "15px",
                lineHeight: "1.9",
                margin: 0,
              }}
            >
              Discover thoughtfully selected facilities and
              everyday conveniences designed to make your stay
              comfortable, relaxing and enjoyable.
            </p>
          </div>

          {/* FACILITIES GRID */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : isTablet
                  ? "repeat(2, minmax(0, 1fr))"
                  : "repeat(4, minmax(0, 1fr))",
              gap: isMobile ? "25px" : "28px 22px",
            }}
          >
            {facilities.map((facility) => (
              <div
                key={facility.number}
                style={{
                  background: "#FAF5E9",
                  border: "1px solid rgba(214,166,46,0.65)",
                  padding: "9px",
                  position: "relative",
                  boxShadow:
                    "0 12px 30px rgba(22,40,76,0.07)",
                }}
              >
                {/* IMAGE */}

                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: isMobile ? "240px" : "190px",
                    overflow: "hidden",
                    background: navy,
                  }}
                >
                  <Image
                    src={facility.image}
                    alt={facility.title}
                    fill
                    sizes="(max-width: 650px) 100vw, 25vw"
                    style={{
                      objectFit: "cover",
                      transition: "transform 0.6s ease",
                    }}
                  />

                  {/* IMAGE FRAME */}

                  <div
                    style={{
                      position: "absolute",
                      inset: "8px",
                      border: "1px solid rgba(245,213,141,0.8)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* NUMBER */}

                  <div
                    style={{
                      position: "absolute",
                      top: "15px",
                      left: "15px",
                      width: "38px",
                      height: "38px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: navy,
                      border: `1px solid ${gold}`,
                      color: lightGold,
                      fontFamily: "var(--font-heading), serif",
                      fontSize: "15px",
                      zIndex: 2,
                    }}
                  >
                    {facility.number}
                  </div>
                </div>

                {/* CARD CONTENT */}

                <div
                  style={{
                    padding: "22px 15px 24px",
                    textAlign: "center",
                    position: "relative",
                  }}
                >
                  <h3
                    style={{
                      color: navy,
                      fontFamily: "var(--font-heading), serif",
                      fontSize: "22px",
                      fontWeight: "500",
                      lineHeight: "1.35",
                      margin: "0 0 13px",
                    }}
                  >
                    {facility.title}
                  </h3>

                  {/* GOLD DECORATION */}

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "15px",
                    }}
                  >
                    <span
                      style={{
                        width: "30px",
                        height: "1px",
                        background: gold,
                      }}
                    />

                    <span
                      style={{
                        width: "7px",
                        height: "7px",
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

                  <p
                    style={{
                      color: "#68635C",
                      fontSize: "13px",
                      lineHeight: "1.8",
                      margin: 0,
                      fontFamily: "var(--font-body), sans-serif",
                    }}
                  >
                    {facility.description}
                  </p>
                </div>

                {/* BOTTOM GOLD DETAIL */}

                <div
                  style={{
                    height: "3px",
                    width: "45px",
                    background: gold,
                    margin: "0 auto 5px",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}