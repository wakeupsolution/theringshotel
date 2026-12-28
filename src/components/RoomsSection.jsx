
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function RoomsSection() {
  const colors = {
    navy: "#16284C",
    cream: "#F2E8D0",
    gold: "#D6A62E",
    amber: "#FFB547",
  };

  const suites = [
    {
      number: "01",
      name: "Luxury Suite",
      subtitle: "A Refined Experience",
      description:
        "Discover a beautiful blend of comfort and elegance. Our Luxury Suite offers thoughtfully designed interiors, relaxing surroundings and everything you need for a memorable stay.",
      features: [
        "Elegant Bedroom",
        "Premium Bedding",
        "Air Conditioning",
        "Modern Bathroom",
        "Complimentary Wi-Fi",
        "24/7 Guest Assistance",
      ],
      images: [
        "/luxury-suite-1.jpg",
        "/luxury-suite-2.jpg",
        "/luxury-suite-3.jpg",
      ],
      href: "/rooms",
    },

    {
      number: "02",
      name: "Executive Suite",
      subtitle: "Experience Elevated Comfort",
      description:
        "Enjoy a more spacious and sophisticated stay with our Executive Suite. Designed with attention to detail, it offers an inviting atmosphere for guests seeking additional comfort and privacy.",
      features: [
        "Spacious Bedroom",
        "Premium Interiors",
        "Air Conditioning",
        "Modern Bathroom",
        "Complimentary Wi-Fi",
        "24/7 Guest Assistance",
      ],
      images: [
        "/executive-suite-1.jpg",
        "/executive-suite-2.jpg",
        "/executive-suite-3.jpg",
      ],
      href: "/rooms",
    },
  ];

  const [activeImages, setActiveImages] = useState([0, 0]);
  const [hoveredSuite, setHoveredSuite] = useState(null);

  // AUTOMATIC IMAGE SLIDER

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImages((previous) =>
        previous.map((imageIndex, suiteIndex) => {
          return (
            (imageIndex + 1) % suites[suiteIndex].images.length
          );
        })
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // IMAGE NAVIGATION

  const changeImage = (suiteIndex, direction) => {
    setActiveImages((previous) =>
      previous.map((current, index) => {
        if (index !== suiteIndex) return current;

        const total = suites[suiteIndex].images.length;

        return (current + direction + total) % total;
      })
    );
  };

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        padding: "0px 5% 120px",
        overflow: "hidden",
        backgroundColor: "transparent",
      }}
    >
      {/* BACKGROUND DECORATION */}

      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "-150px",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(214,166,46,0.09), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "5%",
          right: "-150px",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(214,166,46,0.08), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1550px",
          margin: "0 auto",
          position: "relative",
          zIndex: 2,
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
              color: colors.gold,
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "5px",
              textTransform: "uppercase",
              marginBottom: "15px",
            }}
          >
            Discover Your Perfect Stay
          </p>

          <h2
            style={{
              color: colors.navy,
              fontFamily: "var(--font-heading), serif",
              fontSize: "clamp(40px, 5vw, 65px)",
              fontWeight: 500,
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Rooms &{" "}
            <span
              style={{
                color: colors.gold,
                fontStyle: "italic",
              }}
            >
              Suites
            </span>
          </h2>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "15px",
              margin: "22px auto",
            }}
          >
            <span
              style={{
                width: "55px",
                height: "1px",
                backgroundColor: colors.gold,
              }}
            />

            <span
              style={{
                color: colors.gold,
                fontSize: "20px",
              }}
            >
              ✥
            </span>

            <span
              style={{
                width: "55px",
                height: "1px",
                backgroundColor: colors.gold,
              }}
            />
          </div>

          <p
            style={{
              maxWidth: "650px",
              margin: "auto",
              color: colors.navy,
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "15px",
              lineHeight: 1.9,
              opacity: 0.8,
            }}
          >
            Discover thoughtfully designed spaces where timeless
            elegance, exceptional comfort and warm hospitality
            come together to create an unforgettable stay.
          </p>

        </div>

        {/* SUITE SHOWCASE */}

        <div
          className="hotel-suites-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "35px",
          }}
        >

          {suites.map((suite, index) => (
            <article
              key={suite.number}
              onMouseEnter={() => setHoveredSuite(index)}
              onMouseLeave={() => setHoveredSuite(null)}
              style={{
                position: "relative",
                backgroundColor: "rgba(242,232,208,0.78)",
                border: "1px solid rgba(214,166,46,0.35)",
                overflow: "hidden",
                boxShadow:
                  hoveredSuite === index
                    ? "0 25px 65px rgba(22,40,76,0.16)"
                    : "0 12px 35px rgba(22,40,76,0.07)",
                transform:
                  hoveredSuite === index
                    ? "translateY(-8px)"
                    : "translateY(0)",
                transition: "all 0.45s ease",
              }}
            >

              {/* IMAGE AREA */}

              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "390px",
                  overflow: "hidden",
                  backgroundColor: colors.navy,
                }}
              >

                {suite.images.map((image, imageIndex) => (
                  <Image
                    key={image}
                    src={image}
                    alt={`${suite.name} interior ${imageIndex + 1}`}
                    fill
                    priority={index === 0 && imageIndex === 0}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{
                      objectFit: "cover",
                      objectPosition: "center",
                      opacity:
                        activeImages[index] === imageIndex ? 1 : 0,
                      transform:
                        activeImages[index] === imageIndex
                          ? "scale(1.04)"
                          : "scale(1)",
                      transition:
                        "opacity 1s ease, transform 5s ease",
                    }}
                  />
                ))}

                {/* IMAGE DARK GRADIENT */}

                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.05), transparent 45%, rgba(0,0,0,0.55))",
                    pointerEvents: "none",
                  }}
                />

                {/* SUITE NUMBER */}

                <div
                  style={{
                    position: "absolute",
                    top: "22px",
                    left: "22px",
                    width: "55px",
                    height: "55px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(255,255,255,0.7)",
                    backgroundColor: "rgba(22,40,76,0.65)",
                    backdropFilter: "blur(8px)",
                    color: colors.cream,
                    fontFamily: "var(--font-heading), serif",
                    fontSize: "23px",
                  }}
                >
                  {suite.number}
                </div>

                {/* SLIDER CONTROLS */}

                <div
                  style={{
                    position: "absolute",
                    right: "22px",
                    bottom: "22px",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >

                  <button
                    onClick={() => changeImage(index, -1)}
                    aria-label={`Previous ${suite.name} image`}
                    style={{
                      width: "38px",
                      height: "38px",
                      border: "1px solid rgba(255,255,255,0.7)",
                      backgroundColor: "rgba(22,40,76,0.65)",
                      color: "#FFFFFF",
                      cursor: "pointer",
                      fontSize: "20px",
                    }}
                  >
                    ‹
                  </button>

                  <span
                    style={{
                      color: "#FFFFFF",
                      fontSize: "12px",
                      letterSpacing: "2px",
                    }}
                  >
                    {String(activeImages[index] + 1).padStart(2, "0")}
                    {" / "}
                    {String(suite.images.length).padStart(2, "0")}
                  </span>

                  <button
                    onClick={() => changeImage(index, 1)}
                    aria-label={`Next ${suite.name} image`}
                    style={{
                      width: "38px",
                      height: "38px",
                      border: "1px solid rgba(255,255,255,0.7)",
                      backgroundColor: "rgba(22,40,76,0.65)",
                      color: "#FFFFFF",
                      cursor: "pointer",
                      fontSize: "20px",
                    }}
                  >
                    ›
                  </button>

                </div>

                {/* IMAGE INDICATORS */}

                <div
                  style={{
                    position: "absolute",
                    bottom: "38px",
                    left: "25px",
                    display: "flex",
                    gap: "7px",
                  }}
                >
                  {suite.images.map((_, imageIndex) => (
                    <button
                      key={imageIndex}
                      onClick={() =>
                        setActiveImages((previous) =>
                          previous.map((value, i) =>
                            i === index ? imageIndex : value
                          )
                        )
                      }
                      aria-label={`Show image ${imageIndex + 1}`}
                      style={{
                        width:
                          activeImages[index] === imageIndex
                            ? "28px"
                            : "8px",
                        height: "3px",
                        border: "none",
                        backgroundColor:
                          activeImages[index] === imageIndex
                            ? colors.amber
                            : "rgba(255,255,255,0.65)",
                        cursor: "pointer",
                        padding: 0,
                        transition: "all 0.35s ease",
                      }}
                    />
                  ))}
                </div>

              </div>

              {/* SUITE CONTENT */}

              <div
                style={{
                  padding: "35px 35px 38px",
                }}
              >

                <p
                  style={{
                    color: colors.gold,
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                  }}
                >
                  {suite.subtitle}
                </p>

                <h3
                  style={{
                    color: colors.navy,
                    fontFamily: "var(--font-heading), serif",
                    fontSize: "38px",
                    fontWeight: 500,
                    margin: "0 0 18px",
                  }}
                >
                  {suite.name}
                </h3>

                <div
                  style={{
                    width: "55px",
                    height: "1px",
                    backgroundColor: colors.gold,
                    marginBottom: "22px",
                  }}
                />

                <p
                  style={{
                    color: colors.navy,
                    fontFamily: "var(--font-body), sans-serif",
                    fontSize: "14px",
                    lineHeight: 1.9,
                    opacity: 0.82,
                    marginBottom: "25px",
                  }}
                >
                  {suite.description}
                </p>

                {/* ROOM FACILITIES */}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "15px 20px",
                    marginBottom: "30px",
                  }}
                >
                  {suite.features.map((feature) => (
                    <div
                      key={feature}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        color: colors.navy,
                        fontSize: "12px",
                        fontWeight: 500,
                      }}
                    >
                      <span
                        style={{
                          color: colors.gold,
                          fontSize: "15px",
                        }}
                      >
                        ✧
                      </span>

                      {feature}
                    </div>
                  ))}
                </div>

                {/* BOOKING BUTTON */}

                <Link
                  href={suite.href}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "18px",
                    padding: "15px 25px",
                    backgroundColor: colors.navy,
                    color: colors.cream,
                    border: `1px solid ${colors.gold}`,
                    textDecoration: "none",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1.8px",
                    textTransform: "uppercase",
                    transition: "all 0.35s ease",
                  }}
                >
                  EXPLORE SUITE <span>↗</span>
                </Link>

              </div>

            </article>
          ))}

        </div>

        {/* BOTTOM SIGNATURE */}

        <div
          style={{
            textAlign: "center",
            marginTop: "70px",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading), serif",
              color: colors.gold,
              fontSize: "23px",
              fontStyle: "italic",
            }}
          >
            Your Comfort, Our Signature
          </p>
        </div>

      </div>
    </section>
  );
}
