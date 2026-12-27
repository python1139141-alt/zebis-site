"use client";

import { useState } from "react";

// Dummy form: it does not send anywhere yet.
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <p className="form-note">
        Prototype form — messages are not sent or stored yet. This form shows
        the layout only.
      </p>
      <label>
        Your name
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label>
        Email address
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Subject
        <input name="subject" type="text" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={6} required />
      </label>
      <button type="submit" className="btn btn-primary">
        Send message
      </button>
      {sent ? (
        <p className="form-sent" role="status">
          Thank you. This is a dummy form in the prototype, so nothing was
          sent. Real contact details will be added before launch.
        </p>
      ) : null}
    </form>
  );
}
