"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "447808905661"; // +44 7808 905661

type Field = "name" | "postcode" | "job" | "message";

export default function ContactForm() {
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    postcode: "",
    job: "Fencing",
    message: "",
  });
  const [error, setError] = useState<string | null>(null);

  function update(field: Field, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!values.name.trim()) {
      setError("Please add your name so we know who's calling.");
      return;
    }
    if (!values.message.trim()) {
      setError("A short note about the job helps us come prepared.");
      return;
    }
    setError(null);

    const body =
      `Hi R L Construction — I'd like to enquire about ${values.job.toLowerCase()}.\n\n` +
      `Name: ${values.name.trim()}\n` +
      (values.postcode.trim() ? `Postcode: ${values.postcode.trim()}\n` : "") +
      `\n${values.message.trim()}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const fieldBase =
    "w-full bg-transparent border-0 border-b border-stone focus:border-iron focus:outline-none px-0 py-3 text-ink placeholder:text-stone/80 text-[17px] md:text-[19px] font-sans transition-colors";

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-12 gap-x-6 md:gap-x-10 gap-y-8" noValidate>
      <label className="col-span-12 md:col-span-6 block">
        <span className="label text-iron block mb-2">Your name</span>
        <input
          type="text"
          name="name"
          autoComplete="name"
          required
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          className={fieldBase}
          placeholder="e.g. Sarah Whitlock"
        />
      </label>

      <label className="col-span-12 md:col-span-6 block">
        <span className="label text-iron block mb-2">Postcode (optional)</span>
        <input
          type="text"
          name="postcode"
          autoComplete="postal-code"
          value={values.postcode}
          onChange={(e) => update("postcode", e.target.value)}
          className={`${fieldBase} tabular`}
          placeholder="e.g. BA21 3FZ"
        />
      </label>

      <label className="col-span-12 md:col-span-6 block">
        <span className="label text-iron block mb-2">Kind of work</span>
        <div className="relative">
          <select
            name="job"
            value={values.job}
            onChange={(e) => update("job", e.target.value)}
            className={`${fieldBase} appearance-none pr-8 cursor-pointer`}
          >
            <option>Fencing</option>
            <option>Brickwork</option>
            <option>Patios</option>
            <option>Driveways</option>
            <option>General maintenance</option>
            <option>Something else</option>
          </select>
          <span
            aria-hidden
            className="pointer-events-none absolute right-0 bottom-3 text-iron text-lg"
          >
            ↓
          </span>
        </div>
      </label>

      <label className="col-span-12 block">
        <span className="label text-iron block mb-2">A short note about the job</span>
        <textarea
          name="message"
          required
          rows={4}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${fieldBase} resize-none`}
          placeholder="What needs doing, when you'd like it looked at, anything else useful."
        />
      </label>

      {error && (
        <p className="col-span-12 text-iron text-[15px] italic" role="alert">
          {error}
        </p>
      )}

      <div className="col-span-12 flex flex-col md:flex-row md:items-center gap-4 md:gap-6 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-3 bg-iron text-limewash px-6 md:px-7 h-12 md:h-14 rounded-full text-[15px] md:text-[16px] font-medium tracking-[0.02em] hover:bg-ink transition-colors"
        >
          <WhatsAppGlyph className="w-5 h-5" />
          <span>Send via WhatsApp</span>
        </button>
        <p className="text-stone text-[13px] md:text-[14px] leading-snug max-w-[40ch]">
          Your details open in WhatsApp ready to send — no inbox needed at our end.
          Or just{" "}
          <a
            href="tel:+447808905661"
            className="text-ink underline underline-offset-4 decoration-stone hover:decoration-iron"
          >
            call 07808 905661
          </a>
          .
        </p>
      </div>
    </form>
  );
}

export function WhatsAppGlyph({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.44 1.65 6.3L3 29l6.86-1.62A12.95 12.95 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Zm0 23.6c-2.05 0-3.96-.55-5.6-1.5l-.4-.24-4.07.96 1-3.96-.26-.41A10.6 10.6 0 0 1 5.4 16c0-5.85 4.75-10.6 10.6-10.6S26.6 10.15 26.6 16 21.85 26.6 16 26.6Zm5.82-7.93c-.32-.16-1.88-.93-2.17-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.03-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.77-2.2-.18-.32-.02-.5.14-.66.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.55-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.53-.71-.54l-.61-.01c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63 0 1.55 1.13 3.04 1.29 3.25.16.21 2.22 3.39 5.39 4.76.75.32 1.34.51 1.8.66.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.37.18-1.5-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}
