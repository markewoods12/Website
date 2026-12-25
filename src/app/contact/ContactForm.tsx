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
          className="font-mono text-[10px] tracking-widest uppercase text-muted mb-2 block"
        >
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full border border-border bg-card rounded-sm px-4 py-3 text-sm text-foreground placeholder-muted/30 outline-none transition-colors focus:border-accent/50"
          placeholder="Your name"
        />
      </div>
      <div>
        <label
          htmlFor="subject"
          className="font-mono text-[10px] tracking-widest uppercase text-muted mb-2 block"
        >
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full border border-border bg-card rounded-sm px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent/50 appearance-none cursor-pointer"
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
          className="font-mono text-[10px] tracking-widest uppercase text-muted mb-2 block"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className="w-full border border-border bg-card rounded-sm px-4 py-3 text-sm text-foreground placeholder-muted/30 outline-none transition-colors focus:border-accent/50 resize-none"
          placeholder="What's on your mind?"
        />
      </div>

      <button
        type="submit"
        className="font-mono text-[11px] tracking-widest uppercase px-8 py-3 bg-accent text-background rounded-sm font-medium transition-all duration-200 hover:bg-accent-light"
      >
        Open in email app
      </button>
      <p role="status" className="text-sm text-muted">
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
