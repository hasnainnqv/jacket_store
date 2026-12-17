"use client";

import { FormEvent, useEffect, useState } from "react";

const EMAIL = "s.hasnain.neduet@gmail.com";

type ContactFormProps = {
  draft: string;
};

export function ContactForm({ draft }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(draft);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setMessage(draft);
  }, [draft]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError("Name, email, and a message are required.");
      setSent(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Enter a real email address so a reply can reach you.");
      setSent(false);
      return;
    }

    const subject = encodeURIComponent(`Jacket enquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${phone.trim() || "—"}\n\n${cleanMessage}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setError("");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6" noValidate>
      <label className="block">
        <span className="label">Name</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          name="name"
          autoComplete="name"
          required
          className="field"
        />
      </label>
      <label className="block">
        <span className="label">Email</span>
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          name="email"
          type="email"
          autoComplete="email"
          required
          className="field"
        />
      </label>
      <label className="block">
        <span className="label">Phone</span>
        <input
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="03xx xxx xxxx"
          className="field"
        />
      </label>
      <label className="block">
        <span className="label">Message</span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          name="message"
          required
          rows={5}
          className="field resize-y"
        />
      </label>
      {error ? (
        <p className="text-sm text-sale" role="alert">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p className="text-sm text-volt" role="status">
          Your email app should open with this message addressed to {EMAIL}. If it
          does not, send the same note there directly.
        </p>
      ) : null}
      <button type="submit" className="volt-btn">
        Send message
      </button>
    </form>
  );
}
