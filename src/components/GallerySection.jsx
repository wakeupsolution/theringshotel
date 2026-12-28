"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

const images = Array.from(
  { length: 23 },
  (_, index) => `/gallery/gallery (${index + 1}).jpg`
);

export default function GallerySection() {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [paused, setPaused] = useState(false);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const navy = "#16284C";
  const gold = "#D6A62E";
  const lightGold = "#F5D58D";

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, []);

  const previous = useCallback(() => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  }, []);

  // Automatic sliding
  useEffect(() => {
    if (paused || lightbox) return;

    const timer = setInterval(() => {
      next();
    }, 7000);

    return () => clearInterval(timer);
  }, [paused, lightbox, next]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!lightbox) return;

      if (event.key === "Escape") {
        setLightbox(false);
      }

      if (event.key === "ArrowRight") {
        next();
      }

      if (event.key === "ArrowLeft") {
        previous();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox, next, previous]);

  // Prevent background scrolling while lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  // Desktop 3D slide positioning
  const getPosition = (index) => {
    let difference = index - current;

    if (difference > images.length / 2) {
      difference -= images.length;
    }

    if (difference < -images.length / 2) {
      difference += images.length;
    }

    return difference;
  };

  const openLightbox = (index) => {
    setCurrent(index);
    setLightbox(true);
  };

  // Mobile swipe controls
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
    touchEndX.current = event.touches[0].clientX;
  };

  const handleTouchMove = (event) => {
    touchEndX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;

    if (Math.abs(distance) < 45) return;

    if (distance > 0) {
      next();
    } else {
      previous();
    }
  };

  return (
    <section
      id="gallery"
      style={{
        width: "100%",
        padding: "70px 20px 110px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* SECTION HEADING */}
      <div
        style={{
          maxWidth: "850px",
          margin: "0 auto 65px",
          textAlign: "center",
        }}
      >
     
        <h2
          style={{
            color: navy,
            fontSize: "clamp(34px, 5vw, 58px)",
            fontWeight: "500",
            lineHeight: "1.15",
            margin: "0",
            fontFamily: "var(--font-heading), serif",
          }}
        >
          Discover Our{" "}
          <span
            style={{
              color: gold,
              fontStyle: "italic",
            }}
          >
            Gallery
          </span>
        </h2>

        {/* DECORATIVE DIVIDER */}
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
            color: "#626262",
            fontSize: "15px",
            lineHeight: "1.9",
            maxWidth: "650px",
            margin: "0 auto",
            fontFamily: "var(--font-body), sans-serif",
          }}
        >
          Explore the elegance, comfort and beautiful experiences that make
          every moment at The Rings Hotel special.
        </p>
      </div>

      {/* =========================================
          DESKTOP GALLERY - ORIGINAL 3D DESIGN
      ========================================= */}
      <div
        className="desktop-gallery"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={{
          width: "100%",
          maxWidth: "1250px",
          height: "530px",
          margin: "0 auto",
          position: "relative",
          perspective: "1400px",
        }}
      >
        {images.map((src, index) => {
          const position = getPosition(index);

          if (Math.abs(position) > 1) return null;

          const isCenter = position === 0;

          return (
            <div
              key={src}
              onClick={() => {
                if (isCenter) {
                  openLightbox(index);
                } else if (position === 1) {
                  next();
                } else {
                  previous();
                }
              }}
              style={{
                position: "absolute",
                top: isCenter ? "0" : "55px",
                left: "50%",
                width: isCenter ? "48%" : "34%",
                height: isCenter ? "470px" : "370px",
                transform: `
                  translateX(-50%)
                  translateX(${position * (isCenter ? 0 : 390)}px)
                  scale(${isCenter ? 1 : 0.86})
                `,
                opacity: isCenter ? 1 : 0.65,
                zIndex: isCenter ? 5 : 2,
                transition:
                  "all 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
                cursor: "pointer",
              }}
            >
              {/* OUTER GOLD FRAME */}
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  padding: "10px",
                  background: `linear-gradient(135deg, ${lightGold}, ${gold}, #9A6C16, ${lightGold})`,
                  boxShadow: isCenter
                    ? "0 25px 60px rgba(22,40,76,0.22)"
                    : "0 12px 30px rgba(22,40,76,0.15)",
                  position: "relative",
                }}
              >
                {/* INNER FRAME */}
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "1px solid rgba(255,255,255,0.8)",
                    padding: "5px",
                    position: "relative",
                    background: "#fff",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={src}
                      alt={`The Rings Hotel gallery image ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 85vw, 50vw"
                      style={{
                        objectFit: "cover",
                        transition: "transform 1.4s ease",
                      }}
                      priority={isCenter}
                    />
                  </div>
                </div>

                {/* GOLD CORNER DECORATIONS */}
                {[
                  { top: "0", left: "0" },
                  { top: "0", right: "0" },
                  { bottom: "0", left: "0" },
                  { bottom: "0", right: "0" },
                ].map((corner, i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      width: "35px",
                      height: "35px",
                      borderColor: lightGold,
                      borderStyle: "solid",
                      borderWidth:
                        i === 0
                          ? "2px 0 0 2px"
                          : i === 1
                            ? "2px 2px 0 0"
                            : i === 2
                              ? "0 0 2px 2px"
                              : "0 2px 2px 0",
                      ...corner,
                      pointerEvents: "none",
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {/* PREVIOUS BUTTON */}
        <button
          onClick={previous}
          aria-label="Previous image"
          style={{
            position: "absolute",
            left: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            border: `1px solid ${gold}`,
            background: navy,
            color: lightGold,
            fontSize: "25px",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          &#8592;
        </button>

        {/* NEXT BUTTON */}
        <button
          onClick={next}
          aria-label="Next image"
          style={{
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            border: `1px solid ${gold}`,
            background: navy,
            color: lightGold,
            fontSize: "25px",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          &#8594;
        </button>
      </div>

      {/* =========================================
          MOBILE GALLERY - SIMPLE HORIZONTAL SLIDER
      ========================================= */}
      <div
        className="mobile-gallery"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* IMAGE FRAME */}
        <div className="mobile-gallery-frame">
          <div className="mobile-gallery-inner">
            <Image
              key={images[current]}
              src={images[current]}
              alt={`The Rings Hotel gallery image ${current + 1}`}
              fill
              sizes="95vw"
              priority={current === 0}
              onClick={() => openLightbox(current)}
              style={{
  objectFit: "cover",
  objectPosition: "center",
  cursor: "pointer",
}}
            />
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        <div className="mobile-gallery-controls">
          <button
            onClick={previous}
            aria-label="Previous image"
            className="mobile-gallery-arrow"
          >
            &#8592;
          </button>

          <span className="mobile-gallery-count">
            {String(current + 1).padStart(2, "0")}
            <span> / </span>
            {String(images.length).padStart(2, "0")}
          </span>

          <button
            onClick={next}
            aria-label="Next image"
            className="mobile-gallery-arrow"
          >
            &#8594;
          </button>
        </div>

        <p className="mobile-gallery-hint">
          Swipe to explore
        </p>
      </div>

      {/* SLIDE INDICATORS */}
      <div className="gallery-indicators">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to image ${index + 1}`}
            style={{
              width: current === index ? "30px" : "9px",
              height: "9px",
              border: "none",
              borderRadius: "20px",
              background: current === index ? gold : "#B9AE96",
              cursor: "pointer",
              transition: "all 0.4s ease",
              padding: 0,
              flexShrink: 0,
            }}
          />
        ))}
      </div>

      {/* =========================================
          LIGHTBOX
      ========================================= */}
      {lightbox && (
        <div
          onClick={() => setLightbox(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(8,18,38,0.97)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 70px",
          }}
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={() => setLightbox(false)}
            aria-label="Close gallery"
            style={{
              position: "absolute",
              top: "25px",
              right: "35px",
              border: "none",
              background: "transparent",
              color: lightGold,
              fontSize: "38px",
              cursor: "pointer",
              zIndex: 5,
            }}
          >
            &times;
          </button>

          {/* PREVIOUS */}
          <button
            onClick={(event) => {
              event.stopPropagation();
              previous();
            }}
            aria-label="Previous image"
            className="lightbox-arrow lightbox-prev"
          >
            &#8592;
          </button>

          {/* IMAGE */}
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "1100px",
              height: "80vh",
              position: "relative",
              border: `1px solid ${gold}`,
              padding: "8px",
            }}
          >
            <Image
              src={images[current]}
              alt={`The Rings Hotel gallery image ${current + 1}`}
              fill
              sizes="90vw"
              style={{
                objectFit: "contain",
              }}
              priority
            />
          </div>

          {/* NEXT */}
          <button
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="lightbox-arrow lightbox-next"
          >
            &#8594;
          </button>
        </div>
      )}

      {/* RESPONSIVE STYLES */}
      <style jsx>{`
        .mobile-gallery {
          display: none;
        }

        .gallery-indicators {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          margin: 35px auto 0;
          max-width: 100%;
          overflow-x: auto;
          padding: 5px 10px;
          scrollbar-width: none;
        }

        .gallery-indicators::-webkit-scrollbar {
          display: none;
        }

        .lightbox-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 1px solid ${gold};
          background: transparent;
          color: ${lightGold};
          font-size: 25px;
          cursor: pointer;
          z-index: 5;
        }

        .lightbox-prev {
          left: 25px;
        }

        .lightbox-next {
          right: 25px;
        }

        @media (max-width: 768px) {
          .desktop-gallery {
            display: none !important;
          }

          .mobile-gallery {
            display: block;
            width: 100%;
            max-width: 500px;
            margin: 0 auto;
            touch-action: pan-y;
            user-select: none;
          }

          .mobile-gallery-frame {
            width: 100%;
            aspect-ratio: 16 / 9;
            min-height: 190px;
            max-height: 280px;
            padding: 7px;
            background: linear-gradient(
              135deg,
              ${lightGold},
              ${gold},
              #9a6c16,
              ${lightGold}
            );
            box-shadow: 0 15px 35px rgba(22, 40, 76, 0.16);
          }

          .mobile-gallery-inner {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background: #fff;
            border: 1px solid rgba(255, 255, 255, 0.9);
          }

          .mobile-gallery-controls {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 30px;
            margin-top: 22px;
          }

          .mobile-gallery-arrow {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            border: 1px solid ${gold};
            background: ${navy};
            color: ${lightGold};
            font-size: 21px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
          }

          .mobile-gallery-count {
            color: ${navy};
            font-size: 14px;
            font-weight: 600;
            letter-spacing: 2px;
          }

          .mobile-gallery-count span {
            color: ${gold};
            padding: 0 5px;
          }

          .mobile-gallery-hint {
            text-align: center;
            font-size: 11px;
            color: #898989;
            letter-spacing: 2px;
            margin: 12px 0 0;
            text-transform: uppercase;
          }

          .gallery-indicators {
            margin-top: 22px;
            justify-content: flex-start;
            max-width: 100%;
            padding: 5px 0;
          }
        }

        @media (max-width: 480px) {
          #gallery {
            padding-left: 12px;
            padding-right: 12px;
          }

          .mobile-gallery-frame {
            aspect-ratio: 16 / 9;
            min-height: 175px;
            max-height: 240px;
          }

          .lightbox-arrow {
            width: 38px;
            height: 38px;
            font-size: 19px;
          }

          .lightbox-prev {
            left: 8px;
          }

          .lightbox-next {
            right: 8px;
          }
        }
      `}</style>
    </section>
  );
}