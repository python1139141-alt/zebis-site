"use client";

import { useState } from "react";
import { useLang } from "../lib/i18n";

// Dummy form: it does not send anywhere yet.
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const { t } = useLang();
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <p className="form-note">{t("formNote")}</p>
      <label>
        {t("yourName")}
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label>
        {t("email")}
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        {t("subject")}
        <input name="subject" type="text" required />
      </label>
      <label>
        {t("message")}
        <textarea name="message" rows={6} required />
      </label>
      <button type="submit" className="btn btn-primary">
        {t("sendMessage")}
      </button>
      {sent ? (
        <p className="form-sent" role="status">{t("formSent")}</p>
      ) : null}
    </form>
  );
}
