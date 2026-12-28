import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import { T } from "../../lib/i18n";

export const metadata = {
  title: "Contact",
  description: "Contact ZEBIS. Prototype form — messages are not sent yet.",
};

export default function ContactPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/"><T k="home" /></Link> / <T k="contact" /></p>
        <h1><T k="contactZebis" /></h1>
        <p className="page-lede"><T k="contactLede" /></p>
      </div>
      <ContactForm />
    </div>
  );
}
