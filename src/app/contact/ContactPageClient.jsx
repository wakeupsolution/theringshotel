
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
const navy = "#16284C";
const cream = "#F2E8D0";
const gold = "#D6A62E";

const HOTEL_PHONE = "7871907000";
const HOTEL_EMAIL = "theringshotel7@gmail.com";
const HOTEL_ADDRESS =
  "No. 7, Bharathi Salai, Pycrofts Rd, Chennai, Tamil Nadu 600005";

export default function ContactPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    
    message: "",
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      form.subject || "Hotel Enquiry"
    );

    const body = encodeURIComponent(
      `New Enquiry - The Rings Hotel\n\n` +
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone}\n` +
      `Subject: ${form.subject}\n\n` +
      `Message:\n${form.message}`
    );

    window.location.href =
      `mailto:${HOTEL_EMAIL}?subject=${subject}&body=${body}`;
  };

  const contactCards = [
    {
      icon: "☎",
      title: "Call Us",
      detail: HOTEL_PHONE,
      description: "Speak directly with our hotel team.",
      href: `tel:${HOTEL_PHONE}`,
    },
    {
      icon: "✉",
      title: "Email Us",
      detail: HOTEL_EMAIL,
      description: "Send us your questions and enquiries.",
      href: `mailto:${HOTEL_EMAIL}`,
    },
    {
      icon: "⌖",
      title: "Visit Us",
      detail: "The Rings Hotel",
      description: HOTEL_ADDRESS,
      href: "https://www.google.com/maps/search/?api=1&query=The+Rings+Hotel+No+7+Bharathi+Salai+Chennai",
    },
  ];

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px 15px",
    border: "1px solid #D8CDB7",
    background: "#FFFFFF",
    color: navy,
    fontFamily: "var(--font-body), sans-serif",
    fontSize: "14px",
    borderRadius: "0",
  };

  const labelStyle = {
    display: "block",
    color: navy,
    fontSize: "13px",
    fontWeight: "600",
    marginBottom: "9px",
  };

  return (
    <main
      style={{
        background: cream,
        minHeight: "100vh",
        fontFamily: "var(--font-body), sans-serif",
      }}
    >
      {/* =====================================
          CONTACT BANNER
      ===================================== */}

      <section
        style={{
          width: "100%",
          height: isMobile ? "360px" : "460px",
          position: "relative",
          overflow: "hidden",
          background: navy,
        }}
      >
        <Image
          src="/alterbanner.png"
          alt="Contact The Rings Hotel"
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
            background:
              "linear-gradient(90deg, rgba(12,25,48,0.88), rgba(12,25,48,0.55) 50%, rgba(12,25,48,0.18))",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            padding: isMobile
              ? "80px 25px 20px"
              : "110px 9% 20px",
            boxSizing: "border-box",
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
              Contact The Rings Hotel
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
              Triplicane, Chennai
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
                fontSize: "16px",
                letterSpacing: "1px",
                lineHeight: "1.8",
                margin: 0,
              }}
            >
              We would be delighted to hear from you.
              Connect with us for reservations and enquiries.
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

      {/* =====================================
          INTRODUCTION
      ===================================== */}

      <section
        style={{
          textAlign: "center",
          padding: isMobile
            ? "60px 20px 35px"
            : "80px 20px 45px",
        }}
      >
        <p
          style={{
            color: "#A17A2D",
            fontSize: "12px",
            fontWeight: "700",
            letterSpacing: "4px",
            marginBottom: "15px",
          }}
        >
          WE ARE HERE FOR YOU
        </p>

        <h2
          style={{
            fontFamily: "var(--font-heading), serif",
            color: navy,
            fontSize: "clamp(32px, 4vw, 48px)",
            fontWeight: "500",
            margin: "0 0 18px",
          }}
        >
          Let Us Make Your Stay Special
        </h2>

        <p
          style={{
            maxWidth: "650px",
            margin: "0 auto",
            color: "#6E6A61",
            fontSize: "15px",
            lineHeight: "1.9",
          }}
        >
          Whether you are planning a stay, have a question about
          our facilities or need assistance, our team is ready
          to help you.
        </p>
      </section>

      {/* =====================================
          CONTACT INFORMATION CARDS
      ===================================== */}

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: isMobile
            ? "20px 18px 60px"
            : "20px 25px 75px",
          display: "grid",
          gridTemplateColumns: isMobile
            ? "1fr"
            : "repeat(3, minmax(0, 1fr))",
          gap: "22px",
          boxSizing: "border-box",
        }}
      >
        {contactCards.map((item, index) => (
          <a
            key={index}
            href={item.href}
            target={index === 2 ? "_blank" : undefined}
            rel={index === 2 ? "noopener noreferrer" : undefined}
            style={{
              display: "block",
              textDecoration: "none",
              background: "#FAF6EC",
              border: "1px solid #D8C69D",
              padding: "35px 22px",
              textAlign: "center",
              boxShadow: "0 8px 25px rgba(22,40,76,0.06)",
              boxSizing: "border-box",
              color: navy,
            }}
          >
            <div
              style={{
                width: "55px",
                height: "55px",
                border: "1px solid #D6A62E",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                color: navy,
                fontSize: "25px",
              }}
            >
              {item.icon}
            </div>

            <h3
              style={{
                color: navy,
                fontFamily: "var(--font-heading), serif",
                fontSize: "23px",
                fontWeight: "500",
                margin: "0 0 12px",
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                color: "#8C6826",
                fontSize: "14px",
                fontWeight: "600",
                overflowWrap: "anywhere",
                margin: "0 0 10px",
              }}
            >
              {item.detail}
            </p>

            <p
              style={{
                color: "#777166",
                fontSize: "13px",
                lineHeight: "1.7",
                margin: 0,
              }}
            >
              {item.description}
            </p>
          </a>
        ))}
      </section>

      {/* =====================================
          CONTACT FORM
      ===================================== */}

      <section
        style={{
          background: navy,
          padding: isMobile
            ? "65px 18px"
            : "85px 25px",
        }}
      >
        <div
          style={{
            maxWidth: "1150px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : "0.9fr 1.1fr",
            gap: isMobile ? "40px" : "65px",
            alignItems: "center",
          }}
        >
          {/* LEFT CONTENT */}

          <div>
            <p
              style={{
                color: gold,
                fontSize: "12px",
                letterSpacing: "4px",
                fontWeight: "700",
                marginBottom: "18px",
              }}
            >
              SEND AN ENQUIRY
            </p>

            <h2
              style={{
                fontFamily: "var(--font-heading), serif",
                color: cream,
                fontSize: "clamp(35px, 4vw, 52px)",
                fontWeight: "500",
                lineHeight: "1.2",
                margin: "0 0 25px",
              }}
            >
              We Would Love To Hear From You
            </h2>

            <div
              style={{
                width: "75px",
                height: "2px",
                background: gold,
                marginBottom: "25px",
              }}
            />

            <p
              style={{
                color: "#D9D5CB",
                fontSize: "15px",
                lineHeight: "2",
                maxWidth: "440px",
              }}
            >
              Have a question or planning your next visit?
              Share your requirements with us. We look forward
              to helping you enjoy a comfortable and memorable
              experience at The Rings Hotel.
            </p>

            <div
              style={{
                marginTop: "35px",
                borderLeft: `3px solid ${gold}`,
                paddingLeft: "20px",
              }}
            >
              <p
                style={{
                  color: "#F5D58D",
                  fontFamily: "var(--font-heading), serif",
                  fontSize: "21px",
                  fontStyle: "italic",
                  margin: 0,
                }}
              >
                Your comfort is our priority.
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}

          <form
            onSubmit={handleSubmit}
            style={{
              background: "#F9F4E9",
              padding: isMobile ? "25px 20px" : "35px",
              border: "1px solid #D6A62E",
              boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
              boxSizing: "border-box",
              width: "100%",
            }}
          >
            <h3
              style={{
                color: navy,
                fontFamily: "var(--font-heading), serif",
                fontSize: "29px",
                fontWeight: "500",
                margin: "0 0 28px",
              }}
            >
              Send Your Message
            </h3>

            {[
              {
                name: "name",
                label: "Full Name",
                placeholder: "Enter your name",
                type: "text",
                required: true,
              },
              {
                name: "email",
                label: "Email Address",
                placeholder: "Enter your email",
                type: "email",
                required: true,
              },
              {
                name: "phone",
                label: "Phone Number",
                placeholder: "Enter your phone number",
                type: "tel",
                required: false,
              },
              {
                name: "subject",
                label: "Subject",
                placeholder: "Enter subject",
                type: "text",
                required: true,
              },
            ].map((field) => (
              <div
                key={field.name}
                style={{ marginBottom: "19px" }}
              >
                <label style={labelStyle}>
                  {field.label}
                  {field.required ? " *" : ""}
                </label>

                <input
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={handleChange}
                  required={field.required}
                  style={inputStyle}
                />
              </div>
            ))}

            <div style={{ marginBottom: "19px" }}>
              <label style={labelStyle}>
                Your Message *
              </label>

              <textarea
                name="message"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                style={{
                  ...inputStyle,
                  resize: "vertical",
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "16px 20px",
                background: navy,
                border: "1px solid #D6A62E",
                color: cream,
                fontSize: "13px",
                letterSpacing: "2px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              SEND MESSAGE →
            </button>

            <p
              style={{
                fontSize: "11px",
                color: "#777166",
                lineHeight: "1.6",
                margin: "15px 0 0",
                textAlign: "center",
              }}
            >
              Your email application will open to send this enquiry.
            </p>
          </form>
        </div>
      </section>

      {/* =====================================
          HOTEL LOCATION
      ===================================== */}

      <section
        style={{
          padding: isMobile
            ? "65px 18px"
            : "85px 25px",
          background: cream,
        }}
      >
        <div
          style={{
            maxWidth: "1150px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <p
            style={{
              color: "#A17A2D",
              fontSize: "12px",
              letterSpacing: "4px",
              fontWeight: "700",
              marginBottom: "15px",
            }}
          >
            FIND OUR LOCATION
          </p>

          <h2
            style={{
              fontFamily: "var(--font-heading), serif",
              color: navy,
              fontSize: "clamp(32px, 4vw, 46px)",
              fontWeight: "500",
              margin: "0 0 18px",
            }}
          >
            Visit The Rings Hotel
          </h2>

          <p
            style={{
              color: "#777166",
              fontSize: "15px",
              lineHeight: "1.8",
              margin: "0 auto 12px",
            }}
          >
            {HOTEL_ADDRESS}
          </p>

          <p
            style={{
              color: "#A17A2D",
              fontSize: "14px",
              margin: "0 auto 35px",
            }}
          >
            Phone: {HOTEL_PHONE}
          </p>

          {/* GOOGLE MAP */}

          <div
            style={{
              width: "100%",
              height: isMobile ? "320px" : "450px",
              border: "8px solid #FAF6EC",
              outline: "1px solid #D6A62E",
              boxShadow: "0 10px 35px rgba(22,40,76,0.12)",
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6536396808283!2d80.28011819999999!3d13.057704999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52697a803ab601%3A0x3bd590bc47552610!2sThe%20Rings%20Hotel!5e0!3m2!1sen!2sin!4v1798288626303!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{
                border: 0,
                display: "block",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="The Rings Hotel Location Map"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
