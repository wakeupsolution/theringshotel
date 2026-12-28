
import Link from "next/link";

export default function AboutSection() {
  const colors = {
    navy: "#16284C",
    cream: "#F2E8D0",
    gold: "#D6A62E",
    amber: "#FFB547",
  };

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        padding: "110px 6% 100px",
        overflow: "hidden",
        backgroundColor: "transparent",
      }}
    >

      {/* BACKGROUND DECORATION */}

      <div
        style={{
          position: "absolute",
          top: "0",
          left: "0",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at center, rgba(255,181,71,0.06), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* MAIN CONTAINER */}

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1250px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >

        {/* TOP DECORATIVE DIVIDER */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "30px",
            marginBottom: "38px",
          }}
        >

          <div
            style={{
              flex: 1,
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(214,166,46,0.8))",
            }}
          />

          <span
            style={{
              color: colors.gold,
              fontSize: "30px",
              lineHeight: 1,
            }}
          >
            ✥
          </span>

          <div
            style={{
              flex: 1,
              height: "1px",
              background:
                "linear-gradient(90deg, rgba(214,166,46,0.8), transparent)",
            }}
          />

        </div>

        {/* WELCOME TEXT */}

        <p
          style={{
            fontFamily: "var(--font-heading), serif",
            fontSize: "27px",
            fontStyle: "italic",
            color: colors.gold,
            marginBottom: "12px",
            letterSpacing: "1px",
          }}
        >
          Welcome to
        </p>

        {/* HOTEL NAME */}

        <h2
          style={{
            fontFamily: "var(--font-heading), serif",
            fontSize: "clamp(38px, 5vw, 65px)",
            fontWeight: 500,
            letterSpacing: "7px",
            lineHeight: 1.2,
            color: colors.navy,
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          The Rings Hotel
        </h2>

        {/* SUBTITLE */}

        <p
          style={{
            fontFamily: "var(--font-body), sans-serif",
            color: colors.gold,
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "5px",
            textTransform: "uppercase",
            marginBottom: "38px",
          }}
        >
          Hospitality & Luxury
        </p>

        {/* DECORATIVE SMALL DIVIDER */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "12px",
            marginBottom: "30px",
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
              width: "7px",
              height: "7px",
              border: `1px solid ${colors.gold}`,
              transform: "rotate(45deg)",
            }}
          />

          <span
            style={{
              width: "55px",
              height: "1px",
              backgroundColor: colors.gold,
            }}
          />
        </div>

        {/* ABOUT DESCRIPTION */}

        <p
          style={{
            fontFamily: "var(--font-body), sans-serif",
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: 2,
            color: colors.navy,
            maxWidth: "1050px",
            margin: "0 auto 35px",
            opacity: 0.85,
          }}
        >
          At The Rings Hotel, we believe that exceptional hospitality
          begins with thoughtful details and genuine care. Our aim is
          to create a welcoming atmosphere where comfort, elegance
          and personalised service come together to make every stay
          a memorable experience.
        </p>

        {/* SIGNATURE */}

        <p
          style={{
            fontFamily: "var(--font-heading), serif",
            fontSize: "22px",
            fontStyle: "italic",
            color: colors.gold,
            marginBottom: "35px",
          }}
        >
          Hospitality Beyond Expectations
        </p>

        {/* BUTTON */}

        <Link
          href="/about"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "15px",
            padding: "15px 32px",
            backgroundColor: colors.navy,
            border: `1px solid ${colors.gold}`,
            color: colors.cream,
            textDecoration: "none",
            fontFamily: "var(--font-body), sans-serif",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "2px",
            textTransform: "uppercase",
            transition: "all 0.3s ease",
          }}
        >
          DISCOVER OUR STORY <span>↗</span>
        </Link>

        {/* BOTTOM DECORATIVE DIVIDER */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "25px",
            marginTop: "65px",
          }}
        >
          <div
            style={{
              width: "1px",
              height: "35px",
              backgroundColor: "rgba(214,166,46,0.6)",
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

          <div
            style={{
              width: "1px",
              height: "35px",
              backgroundColor: "rgba(214,166,46,0.6)",
            }}
          />
        </div>

      </div>
    </section>
  );
}
