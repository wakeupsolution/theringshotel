"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
const attractions = [
  {
    number: "01",
    name: "Government Museum Chennai",
    location: "Egmore, Chennai",
    category: "ART & ARCHAEOLOGICAL HERITAGE",
    distance: "Approx. 6 km",
    description:
      "Discover one of India's oldest museums, featuring remarkable collections of ancient bronze sculptures, archaeological discoveries, traditional art and historical artefacts. A fascinating destination for visitors interested in India's rich cultural heritage.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/66/Madras_museum_theatre_in_October_2007.jpg",
    fallbackImage: "/images/attractions/government-museum.jpg",
    sourcePage: "https://en.wikipedia.org/wiki/Government_Museum,_Chennai",
  },
  {
    number: "02",
    name: "Fort St. George Museum",
    location: "Rajaji Salai, Chennai",
    category: "COLONIAL HISTORY",
    distance: "Approx. 5 km",
    description:
      "Explore an important landmark in Chennai's colonial history. Fort St. George offers a glimpse into the city's early development through historic buildings, military collections, paintings and fascinating exhibits.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b0/Fort_St._George%2C_Chennai_2.jpg",
    fallbackImage: "/images/attractions/fort-st-george.jpg",
    sourcePage: "https://en.wikipedia.org/wiki/Fort_St._George",
  },
  {
    number: "03",
    name: "Kapaleeshwarar Temple",
    location: "Mylapore, Chennai",
    category: "SPIRITUAL & CULTURAL HERITAGE",
    distance: "Approx. 5 km",
    description:
      "Experience the beauty of traditional Dravidian architecture at this celebrated Shiva temple. Its magnificent colourful gopuram, intricate sculptures and vibrant surroundings make it a memorable cultural destination.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/99/Kapaleeswarar1.jpg",
    fallbackImage: "/images/attractions/kapaleeshwarar.jpg",
    sourcePage: "https://en.wikipedia.org/wiki/Kapaleeshwarar_Temple",
  },
  {
    number: "04",
    name: "Arulmigu Marundeeswarar Temple",
    location: "Thiruvanmiyur, Chennai",
    category: "HISTORY & SPIRITUALITY",
    distance: "Approx. 12 km",
    description:
      "Visit this historic Shiva temple in Thiruvanmiyur, admired for its traditional South Indian architecture, beautifully decorated temple towers and peaceful spiritual atmosphere.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/31/Marundeeswarar7.jpg",
    fallbackImage: "/images/attractions/marundeeswarar.jpg",
    sourcePage: "https://en.wikipedia.org/wiki/Marundeeswarar_Temple",
  },
  {
    number: "05",
    name: "San Thome Cathedral Basilica",
    location: "Santhome, Chennai",
    category: "RELIGIOUS & ARCHITECTURAL HERITAGE",
    distance: "Approx. 5 km",
    description:
      "Admire the striking white Neo-Gothic architecture of San Thome Basilica. Built over the traditional burial site of Saint Thomas the Apostle, it is an important Christian pilgrimage destination and one of Chennai's most recognisable landmarks.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/a/aa/Santhome_Basilica.jpg",
    fallbackImage: "/images/attractions/san-thome.jpg",
    sourcePage:
      "https://en.wikipedia.org/wiki/St._Thomas_Cathedral_Basilica,_Chennai",
  },
  {
    number: "06",
    name: "Vivekananda House",
    location: "Marina Beach Road, Chennai",
    category: "CULTURE & HISTORY",
    distance: "Approx. 2 km",
    description:
      "Discover the historic building associated with Swami Vivekananda's visit to Chennai. Explore its exhibitions and learn about his life, teachings and influence on Indian culture.",
    image:
      "https://vivekanandahouse.org/Slider%20images/Vivekananda_House1.jpg",
    fallbackImage: "/images/attractions/vivekananda-house.jpg",
    sourcePage: "https://vivekanandahouse.org/",
  },
  {
    number: "07",
    name: "Marina & Besant Nagar Beaches",
    location: "Chennai Coastline",
    category: "BEACH & COASTAL EXPERIENCE",
    distance: "Approx. 1.5–9 km",
    description:
      "Enjoy Chennai's beautiful coastline, refreshing sea breeze and lively beachfront atmosphere. Marina Beach offers a memorable city experience, while Besant Nagar Beach is a favourite spot for relaxing seaside visits.",
    image: "https://images.indianexpress.com/2023/02/chennaibeach.jpeg",
    fallbackImage: "/images/attractions/chennai-beaches.jpg",
    sourcePage:
      "https://indianexpress.com/article/cities/chennai/besant-nagar-ranked-cleanest-beach-in-chennai-marina-second-8429544/",
  },
  {
    number: "08",
    name: "M. A. Chidambaram Stadium",
    location: "Chepauk, Chennai",
    category: "SPORTS & CRICKET",
    distance: "Approx. 2.5 km",
    description:
      "Discover the legendary Chepauk cricket ground, one of India's historic international cricket venues and home of Chennai Super Kings. A must-visit destination for cricket enthusiasts and sports travellers.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/d7/M.A.Chidambaram_Stadium_before_IND_vs_AUS_3rd_ODI_2023.jpg",
    fallbackImage: "/images/attractions/chepauk-stadium.jpg",
    sourcePage:
      "https://en.wikipedia.org/wiki/M._A._Chidambaram_Stadium",
  },
  {
    number: "09",
    name: "Mahabalipuram Shore Temple",
    location: "Mahabalipuram, Tamil Nadu",
    category: "UNESCO WORLD HERITAGE",
    distance: "Approx. 58 km",
    description:
      "Marvel at one of South India's oldest structural stone temples overlooking the Bay of Bengal. Built in the 8th century under the Pallava dynasty, its weathered granite towers and coastal setting make it a standout heritage destination near Chennai.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/7/74/Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg",
    fallbackImage: "/images/attractions/mahabalipuram-shore-temple.jpg",
    sourcePage: "https://en.wikipedia.org/wiki/Shore_Temple",
  },
];

export default function AttractionsPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 650);
      setIsTablet(
        window.innerWidth > 650 && window.innerWidth <= 1050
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
      {/* =========================================
          SECTION 1 - ELEGANT HOTEL BANNER
      ========================================= */}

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
          alt="Explore Chennai attractions"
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
              Places to Visit Near Triplicane
            </h1>

            <h2
              style={{
                color: gold,
                fontFamily: "var(--font-heading), serif",
                fontSize: "clamp(42px, 5vw, 55px)",
                fontWeight: "500",
                fontStyle: "italic",
                lineHeight: "1.2",
                margin: "4px 0 0",
              }}
            >
              Chennai Attractions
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
              Explore the culture, heritage and beauty of Chennai.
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
          SECTION 2 - ATTRACTIONS INTRODUCTION
      ========================================= */}

      <section
        style={{
          background: cream,
          padding: isMobile ? "65px 20px 35px" : "90px 7% 45px",
        }}
      >
        <div
          style={{
            maxWidth: "850px",
            margin: "auto",
            textAlign: "center",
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
            EXPLORE THE CITY
          </p>

          <h2
            style={{
              color: navy,
              fontFamily: "var(--font-heading), serif",
              fontSize: isMobile ? "35px" : "53px",
              fontWeight: "500",
              lineHeight: "1.2",
              margin: 0,
            }}
          >
            Places Worth{" "}
            <span
              style={{
                color: gold,
                fontStyle: "italic",
              }}
            >
              Discovering
            </span>
          </h2>

          {/* DIVIDER */}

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
              color: "#66615A",
              fontSize: "15px",
              lineHeight: "1.9",
              margin: 0,
            }}
          >
            From historic landmarks and ancient temples to
            beautiful beaches and sporting destinations,
            discover the memorable experiences of Chennai.
          </p>

          <div
            style={{
              display: "inline-block",
              marginTop: "25px",
              padding: "10px 20px",
              border: `1px solid ${gold}`,
              color: navy,
              fontSize: "11px",
              letterSpacing: "2px",
              fontWeight: "600",
            }}
          >
            EXPLORE CHENNAI'S POPULAR DESTINATIONS
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3 - ATTRACTION CARDS
      ========================================= */}

      <section
        style={{
          background: cream,
          padding: isMobile
            ? "25px 20px 85px"
            : "35px 7% 110px",
        }}
      >
        <div
          style={{
            maxWidth: "1300px",
            margin: "auto",
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : isTablet
                ? "repeat(2, minmax(0, 1fr))"
                : "repeat(3, minmax(0, 1fr))",
            gap: isMobile ? "30px" : "35px 25px",
          }}
        >
          {attractions.map((place) => (
            <article
              key={place.number}
              style={{
                position: "relative",
                background: "#FAF5E9",
                padding: "10px",
                border: `1px solid ${gold}`,
                boxShadow: "0 12px 35px rgba(22,40,76,0.09)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* IMAGE */}

              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: isMobile ? "260px" : "235px",
                  overflow: "hidden",
                  background: navy,
                }}
              >
                <Image
                  src={place.image}
                  alt={place.name}
                  fill
                  sizes="(max-width: 650px) 100vw, (max-width: 1050px) 50vw, 33vw"
                  style={{
                    objectFit: "cover",
                  }}
                />

                {/* GOLD IMAGE FRAME */}

                <div
                  style={{
                    position: "absolute",
                    inset: "9px",
                    border: "1px solid rgba(245,213,141,0.85)",
                    pointerEvents: "none",
                  }}
                />

                {/* NUMBER BADGE */}

                <div
                  style={{
                    position: "absolute",
                    top: "18px",
                    left: "18px",
                    width: "42px",
                    height: "42px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: navy,
                    border: `1px solid ${gold}`,
                    color: lightGold,
                    fontFamily: "var(--font-heading), serif",
                    fontSize: "16px",
                    zIndex: 2,
                  }}
                >
                  {place.number}
                </div>

                {/* DISTANCE */}

                <div
                  style={{
                    position: "absolute",
                    right: "15px",
                    bottom: "15px",
                    background: navy,
                    color: lightGold,
                    padding: "9px 13px",
                    border: `1px solid ${gold}`,
                    fontSize: "10px",
                    letterSpacing: "1px",
                    zIndex: 2,
                  }}
                >
                  {place.distance}
                </div>
              </div>

              {/* CARD CONTENT */}

              <div
                style={{
                  padding: "25px 18px 22px",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <p
                  style={{
                    color: gold,
                    fontSize: "9px",
                    letterSpacing: "2.5px",
                    fontWeight: "700",
                    margin: "0 0 12px",
                  }}
                >
                  {place.category}
                </p>

                <h3
                  style={{
                    color: navy,
                    fontFamily: "var(--font-heading), serif",
                    fontSize: "27px",
                    fontWeight: "500",
                    lineHeight: "1.3",
                    margin: "0 0 15px",
                  }}
                >
                  {place.name}
                </h3>

                <p
                  style={{
                    color: "#8A7651",
                    fontSize: "12px",
                    letterSpacing: "0.5px",
                    margin: "0 0 15px",
                  }}
                >
                  {place.location}
                </p>

                {/* GOLD DIVIDER */}

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "17px",
                  }}
                >
                  <span
                    style={{
                      width: "35px",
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
                </div>

                {/* DESCRIPTION */}

                <p
                  style={{
                    color: "#68635C",
                    fontSize: "13px",
                    lineHeight: "1.9",
                    margin: 0,
                  }}
                >
                  {place.description}
                </p>
              </div>

              {/* BOTTOM GOLD DETAIL */}

              <div
                style={{
                  width: "55px",
                  height: "3px",
                  background: gold,
                  margin: "0 auto 5px",
                }}
              />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}