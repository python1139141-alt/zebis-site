import Link from "next/link";
import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Contact",
  description: "Contact ZEBIS. Prototype form — messages are not sent yet.",
};

export default function ContactPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/">Home</Link> / Contact</p>
        <h1>Contact ZEBIS</h1>
        <p className="page-lede">
          For questions about articles, categories or working with ZEBIS.
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
