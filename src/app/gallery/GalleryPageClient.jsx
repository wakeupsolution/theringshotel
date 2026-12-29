
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
const navy = "#16284C";
const cream = "#F2E8D0";
const gold = "#D6A62E";

const images = [
  "/gallery/gallery (1).jpg",
  "/gallery/gallery (2).jpg",
  "/gallery/gallery (3).jpg",
  "/gallery/gallery (4).jpg",
  "/gallery/gallery (5).jpg",
  "/gallery/gallery (6).jpg",
  "/gallery/gallery (7).jpg",
  "/gallery/gallery (8).jpg",
  "/gallery/gallery (9).jpg",
  "/gallery/gallery (10).jpg",
  "/gallery/gallery (11).jpg",
  "/gallery/gallery (12).jpg",
  "/gallery/gallery (13).jpg",
  "/gallery/gallery (14).jpg",
  "/gallery/gallery (15).jpg",
  "/gallery/gallery (16).jpg",
  "/gallery/gallery (17).jpg",
  "/gallery/gallery (18).jpg",
  "/gallery/gallery (19).jpg",
  "/gallery/gallery (20).jpg",
  "/gallery/gallery (21).jpg",
  "/gallery/gallery (22).jpg",
  "/gallery/gallery (23).jpg",
];

export default function GalleryPage() {
  const [selected, setSelected] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const resize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    resize();

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    if (selected === null) return;

    const handleKey = (e) => {
      if (e.key === "Escape") {
        setSelected(null);
      }

      if (e.key === "ArrowRight") {
        setSelected((prev) => (prev + 1) % images.length);
      }

      if (e.key === "ArrowLeft") {
        setSelected(
          (prev) => (prev - 1 + images.length) % images.length
        );
      }
    };

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [selected]);

  const mobileNavStyle = {
    width: "44px",
    height: "44px",
    border: `1px solid ${gold}`,
    borderRadius: "50%",
    backgroundColor: navy,
    color: "#F5D58D",
    fontSize: "25px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  };

  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: cream,
        fontFamily: "var(--font-body), sans-serif",
        overflowX: "clip",
      }}
    >

      {/* =========================================
          HERO BANNER
      ========================================= */}

      <section
        style={{
          width: "100%",
          height: isMobile ? "auto" : "460px",
          minHeight: isMobile ? "300px" : "460px",
          position: "relative",
          overflow: "hidden",
          backgroundColor: navy,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Image
          src="/alterbanner.png"
          alt="The Rings Hotel Gallery"
          fill
          priority
          sizes="100vw"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isMobile
              ? "linear-gradient(180deg, rgba(12,25,48,0.78), rgba(12,25,48,0.92))"
              : "linear-gradient(90deg, rgba(12,25,48,0.88), rgba(12,25,48,0.55) 50%, rgba(12,25,48,0.18))",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            padding: isMobile
              ? "85px 20px 45px"
              : "110px 9% 20px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              textAlign: isMobile ? "center" : "left",
              maxWidth: "750px",
              width: "100%",
              margin: isMobile ? "0 auto" : "0",
            }}
          >
            <h1
              style={{
                color: cream,
                fontFamily: "var(--font-heading), serif",
                fontSize: isMobile
                  ? "clamp(37px, 10vw, 48px)"
                  : "clamp(48px, 5.5vw, 62px)",
                fontWeight: 500,
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              The Rings Hotel Gallery
            </h1>

            <h2
              style={{
                color: gold,
                fontFamily: "var(--font-heading), serif",
                fontSize: isMobile
                  ? "clamp(32px, 9vw, 44px)"
                  : "clamp(43px, 5vw, 55px)",
                fontWeight: 500,
                fontStyle: "italic",
                lineHeight: 1.18,
                margin: "5px 0 0",
              }}
            >
              Triplicane, Chennai
            </h2>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: isMobile ? "center" : "flex-start",
                gap: "12px",
                margin: isMobile ? "18px 0" : "30px 0",
              }}
            >
              <span
                style={{
                  width: isMobile ? "42px" : "80px",
                  height: "1px",
                  backgroundColor: gold,
                }}
              />

              <span
                style={{
                  width: "10px",
                  height: "10px",
                  backgroundColor: gold,
                  transform: "rotate(45deg)",
                }}
              />

              <span
                style={{
                  width: isMobile ? "25px" : "40px",
                  height: "1px",
                  backgroundColor: gold,
                }}
              />
            </div>

            <p
              style={{
                color: cream,
                fontSize: isMobile ? "13px" : "16px",
                letterSpacing: isMobile ? "0.3px" : "1px",
                lineHeight: 1.7,
                maxWidth: "540px",
                margin: isMobile ? "0 auto" : "0",
              }}
            >
              Explore the elegance, comfort and memorable
              experiences of The Rings Hotel.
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
            background:
              "linear-gradient(90deg, #9A762A, #F5D58D, #D6A62E)",
          }}
        />
      </section>


      {/* =========================================
          GALLERY GRID
      ========================================= */}

      <section
        style={{
          width: "100%",
          padding: isMobile
            ? "28px 12px 50px"
            : "75px 35px 90px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            maxWidth: "1450px",
            margin: "0 auto",
            padding: isMobile ? "0" : "18px",
            border: isMobile ? "none" : "1px solid #B99A59",
            outline: isMobile
              ? "none"
              : "1px solid rgba(185,154,89,0.35)",
            outlineOffset: "6px",
            backgroundColor: cream,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              border: isMobile ? "none" : `1px solid ${gold}`,
              padding: isMobile ? "0" : "15px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "repeat(2, minmax(0, 1fr))"
                  : "repeat(4, minmax(0, 1fr))",
                gap: isMobile ? "12px" : "17px",
              }}
            >
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-label={`View gallery image ${index + 1}`}
                  style={{
                    width: "100%",
                    height: isMobile ? "auto" : "255px",
                    aspectRatio: isMobile ? "1 / 1" : "auto",
                    padding: isMobile ? "3px" : "5px",
                    border: "1px solid #B99A59",
                    backgroundColor: "#fff",
                    cursor: "pointer",
                    overflow: "hidden",
                    boxShadow: "0 3px 12px rgba(22,40,76,0.08)",
                    boxSizing: "border-box",
                  }}
                >
                  <img
                    src={src}
                    alt={`The Rings Hotel gallery ${index + 1}`}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "block",
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* =========================================
          LIGHTBOX
      ========================================= */}

      {selected !== null && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999999,
            backgroundColor: "rgba(10,18,35,0.97)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: isMobile
              ? "55px 2vw 15px"
              : "65px 80px 35px",
            boxSizing: "border-box",
          }}
        >

          {/* CLOSE BUTTON */}

          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close gallery"
            style={{
              position: "absolute",
              top: "12px",
              right: "16px",
              background: "none",
              border: "none",
              color: "#F5D58D",
              fontSize: "40px",
              lineHeight: 1,
              cursor: "pointer",
              zIndex: 10,
            }}
          >
            ×
          </button>


          {/* IMAGE STAGE */}

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: isMobile ? "96vw" : "100%",
              maxWidth: isMobile ? "600px" : "1040px",
              height: isMobile ? "82vh" : "75vh",
              maxHeight: isMobile ? "780px" : "850px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
              boxSizing: "border-box",
            }}
          >

            {/* DESKTOP PREVIOUS */}

            {!isMobile && (
              <button
                type="button"
                onClick={() =>
                  setSelected(
                    (selected - 1 + images.length) % images.length
                  )
                }
                aria-label="Previous image"
                style={{
                  position: "absolute",
                  left: "-65px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "48px",
                  height: "48px",
                  border: `1px solid ${gold}`,
                  borderRadius: "50%",
                  backgroundColor: navy,
                  color: "#F5D58D",
                  fontSize: "30px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ‹
              </button>
            )}


            {/* IMAGE FRAME */}

            <div
              style={{
                width: isMobile ? "100%" : "auto",
                maxWidth: "100%",
                height: "100%",
                padding: isMobile ? "8px" : "5px",
                border: `3px solid ${gold}`,
                backgroundColor: cream,
                boxShadow: "0 15px 60px rgba(0,0,0,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
                overflow: "hidden",
              }}
            >
              <img
                src={images[selected]}
                alt={`The Rings Hotel gallery ${selected + 1}`}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "center",
                }}
              />
            </div>


            {/* DESKTOP NEXT */}

            {!isMobile && (
              <button
                type="button"
                onClick={() =>
                  setSelected((selected + 1) % images.length)
                }
                aria-label="Next image"
                style={{
                  position: "absolute",
                  right: "-65px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "48px",
                  height: "48px",
                  border: `1px solid ${gold}`,
                  borderRadius: "50%",
                  backgroundColor: navy,
                  color: "#F5D58D",
                  fontSize: "30px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ›
              </button>
            )}

          </div>


          {/* IMAGE COUNTER */}

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "15px",
              marginTop: isMobile ? "12px" : "18px",
              color: cream,
              fontSize: "14px",
              letterSpacing: "2px",
            }}
          >
            <span>
              {selected + 1} / {images.length}
            </span>
          </div>

        </div>
      )}

    </main>
  );
}
