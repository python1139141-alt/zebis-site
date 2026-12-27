import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE } from "../lib/data";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "ZEBIS — Impact Beyond Boundaries",
    template: "%s | ZEBIS",
  },
  description: SITE.description,
  openGraph: {
    siteName: "ZEBIS",
    type: "website",
    title: "ZEBIS — Impact Beyond Boundaries",
    description: SITE.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
