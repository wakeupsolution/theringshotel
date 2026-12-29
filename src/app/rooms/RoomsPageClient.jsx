"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
const rooms = [
  {
    id: "01",
    name: "Suite Room",
    subtitle: "Classic Elegance",
    description:
      "Experience a relaxing stay in an elegant setting, thoughtfully designed to bring together comfort, convenience and warm hospitality.",
    features: [
      "Air Conditioner",
      "Television",
      "Mini Fridge",
      "Digital Locker",
      "Electric Kettle",
      "24/7 Hot Water",
    ],
    mainImage: "/executive-suite-1.jpg",
    gallery: [
      "/executive-suite-1.jpg",
      "/executive-suite-2.jpg",
      "/executive-suite-3.jpg",
      "/executive-suite-4.jpg",
    ],
    dark: false,
  },
  {
    id: "02",
    name: "Deluxe Room",
    subtitle: "Premium Comfort",
    description:
      "Enjoy a welcoming atmosphere with beautiful interiors and thoughtfully arranged spaces, created to make every stay comfortable and memorable.",
    features: [
      "Air Conditioner",
      "Television",
      "Mini Fridge",
      "Digital Locker",
      "Electric Kettle",
      "24/7 Hot Water",
    ],
    mainImage: "/deluex1.jpg",
    gallery: [
      "/deluex1.jpg",
      "/deluex2.jpg",
      "/deluex3.jpg",
      "/deluex4.jpg",
    ],
    dark: true,
  },
];

export default function RoomsPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const updateScreen = () => {
      setIsMobile(window.innerWidth <= 650);
      setIsTablet(
        window.innerWidth > 650 && window.innerWidth <= 1000
      );
    };

    updateScreen();

    window.addEventListener("resize", updateScreen);

    return () => {
      window.removeEventListener("resize", updateScreen);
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
      {/* =========================================
          TOP ROOMS BANNER
      ========================================= */}

    {/* =========================================
    ROOMS PAGE - ELEGANT HOTEL BANNER
========================================= */}

<section
  style={{
    width: "100%",
    height: "480px",
    position: "relative",
    overflow: "hidden",
    background: "#16284C",
  }}
>
  {/* BACKGROUND IMAGE */}
  <Image
    src="/alterbanner.png"
    alt="The Rings Hotel Suites"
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
        "linear-gradient(90deg, rgba(12,25,48,0.90), rgba(12,25,48,0.62) 48%, rgba(12,25,48,0.18))",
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
      padding: "110px 9% 20px",
    }}
  >
    <div
      style={{
        textAlign: "left",
        maxWidth: "750px",
        width: "100%",
      }}
    >
   {/* MAIN TITLE */}
<h1
  style={{
    color: "#F2E8D0",
    fontFamily: "var(--font-heading), serif",
    fontSize: "clamp(52px, 6vw, 62px)",
    fontWeight: "500",
    lineHeight: "1.1",
    margin: 0,
  }}
>
  Hotel Rooms in Triplicane
</h1>

<h2
  style={{
    color: "#D6A62E",
    fontFamily: "var(--font-heading), serif",
    fontSize: "clamp(43px, 5vw, 55px)",
    fontWeight: "500",
    fontStyle: "italic",
    lineHeight: "1.2",
    margin: "5px 0 0",
  }}
>
  The Rings Hotel Suites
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
            background: "#D6A62E",
          }}
        />

        <span
          style={{
            width: "11px",
            height: "11px",
            background: "#D6A62E",
            transform: "rotate(45deg)",
          }}
        />

        <span
          style={{
            width: "40px",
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
          fontSize: "17px",
          letterSpacing: "1.2px",
          lineHeight: "1.8",
          margin: 0,
        }}
      >
        Comfort, elegance and relaxation.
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

      {/* =========================================
          SUITE SECTIONS
      ========================================= */}

      {rooms.map((room) => (
        <section
          key={room.id}
           id={`room-${room.id}`}
          style={{
            width: "100%",
            background: room.dark ? navy : cream,
            padding: isMobile
              ? "65px 20px"
              : isTablet
                ? "75px 5%"
                : "100px 7%",
          }}
        >
          <div
            style={{
              maxWidth: "1300px",
              margin: "0 auto",
            }}
          >
            {/* MAIN IMAGE + CONTENT */}

            <div
              style={{
                display: "flex",
                flexDirection: isMobile
                  ? "column"
                  : room.dark
                    ? "row-reverse"
                    : "row",
                alignItems: "center",
                gap: isMobile ? "40px" : "65px",
              }}
            >
              {/* ROOM IMAGE */}

              <div
                style={{
                  position: "relative",
                  width: isMobile ? "100%" : "50%",
                  height: isMobile
                    ? "370px"
                    : isTablet
                      ? "430px"
                      : "530px",
                  padding: "10px",
                  border: `1px solid ${gold}`,
                  flexShrink: 0,
                  boxSizing: "border-box",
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
                    src={room.mainImage}
                    alt={`${room.name} at The Rings Hotel`}
                    fill
                    priority={room.id === "01"}
                    sizes="(max-width: 650px) 100vw, 50vw"
                    style={{
                      objectFit: "cover",
                    }}
                  />
                </div>

                {/* GOLD CORNERS */}

                <div
                  style={{
                    position: "absolute",
                    top: "-7px",
                    left: "-7px",
                    width: "65px",
                    height: "65px",
                    borderTop: `3px solid ${gold}`,
                    borderLeft: `3px solid ${gold}`,
                    pointerEvents: "none",
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    bottom: "-7px",
                    right: "-7px",
                    width: "65px",
                    height: "65px",
                    borderBottom: `3px solid ${gold}`,
                    borderRight: `3px solid ${gold}`,
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* ROOM CONTENT */}

              <div
                style={{
                  width: isMobile ? "100%" : "50%",
                  boxSizing: "border-box",
                }}
              >
                <p
                  style={{
                    color: gold,
                    fontSize: "11px",
                    fontWeight: "700",
                    letterSpacing: "4px",
                    marginBottom: "20px",
                  }}
                >
                  THE RINGS HOTEL
                </p>

                <p
                  style={{
                    color: gold,
                    fontFamily: "var(--font-heading), serif",
                    fontSize: "20px",
                    margin: "0 0 8px",
                  }}
                >
                  {room.id}
                </p>

                <h2
                  style={{
                    color: room.dark ? cream : navy,
                    fontFamily: "var(--font-heading), serif",
                    fontSize: isMobile ? "45px" : "60px",
                    fontWeight: "500",
                    lineHeight: "1.1",
                    margin: 0,
                  }}
                >
                  {room.name}
                </h2>

                <h3
                  style={{
                    color: gold,
                    fontFamily: "var(--font-heading), serif",
                    fontSize: isMobile ? "23px" : "28px",
                    fontStyle: "italic",
                    fontWeight: "400",
                    margin: "12px 0 0",
                  }}
                >
                  {room.subtitle}
                </h3>

                {/* DECORATIVE DIVIDER */}

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    margin: "25px 0",
                  }}
                >
                  <span
                    style={{
                      width: "45px",
                      height: "1px",
                      background: gold,
                    }}
                  />

                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      background: gold,
                      transform: "rotate(45deg)",
                    }}
                  />
                </div>

                <p
                  style={{
                    color: room.dark ? "#D2D5DD" : "#5C5C5C",
                    fontFamily: "var(--font-body), sans-serif",
                    fontSize: "15px",
                    lineHeight: "1.9",
                    marginBottom: "28px",
                  }}
                >
                  {room.description}
                </p>

                {/* ROOM AMENITIES */}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "17px 15px",
                    marginBottom: "35px",
                  }}
                >
                  {room.features.map((feature) => (
                    <div
                      key={feature}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        color: room.dark ? cream : navy,
                        fontSize: "13px",
                        fontFamily: "var(--font-body), sans-serif",
                      }}
                    >
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          background: gold,
                          transform: "rotate(45deg)",
                          flexShrink: 0,
                        }}
                      />

                      {feature}
                    </div>
                  ))}
                </div>

                {/* ENQUIRE BUTTON */}

                <a
                  href="/contact"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "25px",
                    padding: "15px 25px",
                    background: room.dark ? gold : navy,
                    border: `1px solid ${gold}`,
                    color: room.dark ? navy : cream,
                    textDecoration: "none",
                    fontSize: "11px",
                    letterSpacing: "2px",
                    fontWeight: "600",
                  }}
                >
                  ENQUIRE NOW

                  <span style={{ fontSize: "18px" }}>
                    →
                  </span>
                </a>
              </div>
            </div>

            {/* =================================
                ROOM GALLERY HEADING
            ================================= */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "25px",
                marginTop: isMobile ? "65px" : "85px",
                marginBottom: "28px",
              }}
            >
              <div>
                <p
                  style={{
                    color: gold,
                    fontSize: "10px",
                    letterSpacing: "3px",
                    fontWeight: "700",
                    marginBottom: "10px",
                  }}
                >
                  EXPLORE THE INTERIORS
                </p>

                <h3
                  style={{
                    color: room.dark ? cream : navy,
                    fontFamily: "var(--font-heading), serif",
                    fontSize: isMobile ? "27px" : "34px",
                    fontWeight: "500",
                    margin: 0,
                  }}
                >
                  {room.name}{" "}
                  <span
                    style={{
                      color: gold,
                      fontStyle: "italic",
                    }}
                  >
                    Gallery
                  </span>
                </h3>
              </div>

              <div
                style={{
                  flex: 1,
                  height: "1px",
                  background: "rgba(214,166,46,0.5)",
                }}
              />
            </div>

            {/* =================================
                GALLERY GRID
            ================================= */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "repeat(2, minmax(0, 1fr))"
                  : "repeat(4, minmax(0, 1fr))",
                gap: isMobile ? "12px" : "18px",
              }}
            >
              {room.gallery.map((image, index) => (
                <div
                  key={image}
                  style={{
                    position: "relative",
                    width: "100%",
                    height: isMobile
                      ? "145px"
                      : isTablet
                        ? "170px"
                        : "215px",
                    padding: "6px",
                    border: `1px solid ${gold}`,
                    boxSizing: "border-box",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={image}
                    alt={`${room.name} gallery ${index + 1}`}
                    fill
                    sizes="(max-width: 650px) 50vw, 25vw"
                    style={{
                      objectFit: "cover",
                      padding: "6px",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}