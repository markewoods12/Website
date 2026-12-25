"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const CONTACT_EMAIL = "contact.markewoods@gmail.com";
const subjects = ["General", "Speaking", "Advisory", "Press"];

function ContactFormInner() {
  const searchParams = useSearchParams();
  const defaultSubject = searchParams.get("subject") ?? "General";
  const [subject, setSubject] = useState(
    subjects.includes(defaultSubject) ? defaultSubject : "General"
  );
  const [opened, setOpened] = useState(false);

  // The site is a static export with no mail backend, so the form hands the
  // message to the visitor's own email app.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name"));
    const mailSubject = encodeURIComponent(`[${subject}] Message from ${name}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${name}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${body}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="mb-2 block font-semibold"
        >
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full border border-foreground/60 bg-white px-4 py-3 text-lg placeholder:text-muted"
          placeholder="Your name"
        />
      </div>
      <div>
        <label
          htmlFor="subject"
          className="mb-2 block font-semibold"
        >
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full border border-foreground/60 bg-white px-4 py-3 text-lg placeholder:text-muted"
        >
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label
          htmlFor="message"
          className="mb-2 block font-semibold"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className="w-full border border-foreground/60 bg-white px-4 py-3 text-lg placeholder:text-muted resize-y"
          placeholder="What's on your mind?"
        />
      </div>

      <button
        type="submit"
        className="cursor-pointer bg-accent px-7 py-3.5 font-semibold text-white hover:bg-foreground"
      >
        Open in email app
      </button>
      <p role="status" className="text-base text-muted">
        {opened
          ? `Your email app should now have a draft ready to send. If nothing opened, write to ${CONTACT_EMAIL}.`
          : "This opens a draft in your email app for you to send."}
      </p>
    </form>
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={null}>
      <ContactFormInner />
    </Suspense>
  );
}
