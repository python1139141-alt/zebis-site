import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Motion from "../components/Motion";
import { SITE } from "../lib/data";

// Type pairing (design plan): IBM Plex Sans for UI/data, Source Serif 4
// for headlines and article titles - editorial, research-led.
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});
const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "ZEBIS \u2014 Impact Beyond Boundaries",
    template: "%s | ZEBIS",
  },
  description: SITE.description,
  openGraph: {
    siteName: "ZEBIS",
    type: "website",
    title: "ZEBIS \u2014 Impact Beyond Boundaries",
    description: SITE.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
