import { IBM_Plex_Sans, Source_Serif_4, Noto_Sans_Arabic } from "next/font/google";
import { LanguageProvider, SkipLink } from "../lib/i18n";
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
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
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
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/zebis-logo.jpg`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/zebis-logo.jpg`,
  },
  openGraph: {
    siteName: "ZEBIS",
    type: "website",
    title: "ZEBIS \u2014 Impact Beyond Boundaries",
    description: SITE.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${arabic.variable}`}>
      <body>
        <LanguageProvider>
          <SkipLink />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Motion />
        </LanguageProvider>
      </body>
    </html>
  );
}
