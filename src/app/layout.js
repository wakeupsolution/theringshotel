import "./globals.css";

import { Cormorant_Garamond, Lato } from "next/font/google";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatIcon from "@/components/FloatIcon";
import FloatingButtons from "@/components/FloatingButtons";
const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

const bodyFont = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-body",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${headingFont.variable} ${bodyFont.variable}`}
      >
        <Header />

        {children}

        <Footer />

        <FloatIcon />
         <FloatingButtons />
      </body>
    </html>
  );
}