import Image from "next/image";
import Divider from "@/components/Divider";
import ContactForm, { WhatsAppGlyph } from "@/components/ContactForm";

const TEL = "07808 905661";
const TEL_HREF = "tel:+447808905661";
const WHATSAPP_HREF =
  "https://wa.me/447808905661?text=" +
  encodeURIComponent(
    "Hi R L Construction — I'd like to enquire about some property work.",
  );

const PHOTO_HERO = {
  // Garden patio with red-brick raised wall and pale slabs — match to GBP photo (a).
  src: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1400&q=75",
  alt: "Red-brick raised garden wall with a pale slab patio, finished work in Yeovil.",
};

const PHOTO_WORK_A = {
  // Brickwork / patio close-up
  src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=75",
  alt: "Section of new red-brick wall, freshly pointed.",
};

const PHOTO_WORK_B = {
  // UK red-brick detached house with driveway — match to GBP photo (b).
  src: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1400&q=75",
  alt: "Red-brick detached house in Yeovil with a block-paved driveway and garage.",
};

const services: { n: string; name: string; line: string }[] = [
  {
    n: "01",
    name: "Fencing",
    line: "Close-board, post-and-rail, repairs.",
  },
  {
    n: "02",
    name: "Brickwork",
    line: "Walls, repointing, repairs to existing courses.",
  },
  {
    n: "03",
    name: "Patios",
    line: "Natural stone, porcelain, traditional slab.",
  },
  {
    n: "04",
    name: "Driveways",
    line: "Block paving and resin-bound.",
  },
  {
    n: "05",
    name: "General maintenance",
    line: "The smaller jobs other firms won't take.",
  },
];

function Star() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
      className="inline-block align-[-2px]"
    >
      <path
        fill="#8A3A2C"
        d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.4 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-limewash text-ink">
      {/* ── Nav ─────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 backdrop-blur-[2px] bg-limewash/85 border-b border-stone/60">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 h-14 md:h-16 flex items-center justify-between">
          <a
            href="#top"
            className="font-display text-2xl md:text-[26px] leading-none tracking-tight text-ink"
            aria-label="R L Construction — home"
          >
            R<span className="text-iron">L</span>
          </a>
          <div className="flex items-center gap-3 md:gap-5">
            <a
              href="#contact"
              className="hidden sm:inline-block label text-ink/80 hover:text-iron transition-colors"
            >
              Send a message
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message R L Construction on WhatsApp"
              className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full border border-iron text-iron hover:bg-iron hover:text-limewash transition-colors"
            >
              <WhatsAppGlyph className="w-[15px] h-[15px]" />
            </a>
            <a
              href={TEL_HREF}
              className="inline-flex items-center gap-2 rounded-full bg-iron text-limewash px-3.5 md:px-4 h-8 md:h-9 text-[12px] md:text-[13px] tabular tracking-[0.02em] font-medium hover:bg-ink transition-colors"
            >
              <span aria-hidden>·</span>
              <span className="hidden sm:inline">Call {TEL}</span>
              <span className="sm:hidden">Call</span>
            </a>
          </div>
        </div>
      </nav>

      <div id="top" />

      {/* ── 1. Opening plate ────────────────────────────────── */}
      <section className="mx-auto max-w-[1280px] px-6 md:px-10 pt-10 md:pt-20 pb-10 md:pb-16">
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 gap-y-10">
          <div className="col-span-12 md:col-span-8 flex flex-col justify-end">
            <p className="label text-iron mb-6 md:mb-10">
              Yeovil · Somerset · Est. on the tools
            </p>
            <h1 className="font-display text-ink leading-[0.95] tracking-tight text-balance text-[56px] sm:text-[78px] md:text-[104px] lg:text-[128px]">
              R&nbsp;L Construction <span className="italic">&amp; Property</span>{" "}
              Maintenance
            </h1>
            <p className="mt-8 md:mt-10 max-w-[44ch] text-ink/85 text-[17px] md:text-[19px] leading-snug">
              Fencing, brickwork &amp; property maintenance —{" "}
              <span className="italic font-display text-[1.05em]">
                Yeovil and the surrounding villages
              </span>
              .
            </p>
            <p className="mt-7 md:mt-8 text-ink text-[15px] md:text-[16px] tabular">
              <span className="label text-stone mr-3">Call</span>
              <a
                href={TEL_HREF}
                className="text-ink hover:text-iron underline underline-offset-[6px] decoration-stone hover:decoration-iron decoration-1"
              >
                {TEL}
              </a>
            </p>
          </div>
          <figure className="col-span-12 md:col-span-4 md:col-start-9">
            <div className="relative w-full aspect-[3/4] md:aspect-[3/4.4] overflow-hidden bg-stone/40">
              <Image
                src={PHOTO_HERO.src}
                alt={PHOTO_HERO.alt}
                fill
                priority
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 label text-stone">
              Garden rebuild · Shepherd Ct, Yeovil
            </figcaption>
          </figure>
        </div>
      </section>

      <Divider motif="trowel" />

      {/* ── 2. The Yard ─────────────────────────────────────── */}
      <section className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 gap-y-8">
          <div className="col-span-12 md:col-span-3 md:col-start-1">
            <p className="label text-iron mb-3">The yard</p>
            <ul className="text-stone text-[13px] md:text-[14px] leading-relaxed space-y-2 tabular">
              <li>
                <span className="text-ink/80 block">Shepherd Ct</span>
                <span className="text-ink/80 block">Yeovil BA21 3FZ</span>
              </li>
              <li>
                <a
                  href={TEL_HREF}
                  className="text-ink/80 hover:text-iron underline underline-offset-4 decoration-stone hover:decoration-iron decoration-1"
                >
                  {TEL}
                </a>
              </li>
              <li className="text-ink/60 italic">
                By appointment — call to arrange a visit.
              </li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-5">
            <h2 className="font-display text-[28px] md:text-[40px] leading-[1.1] tracking-tight text-ink mb-6 md:mb-8 text-balance">
              A small, two-handed outfit. <span className="italic">Yeovil-based</span>, working across South Somerset.
            </h2>
            <p className="text-ink/85 text-[17px] md:text-[19px] leading-relaxed text-pretty max-w-[62ch]">
              R&nbsp;L Construction &amp; Property Maintenance is a small trade
              outfit covering the everyday work that keeps a property in good
              order — fencing, brickwork, patios, driveways, and the kind of
              general repairs the bigger firms tend to walk past.
            </p>
            <p className="mt-5 text-ink/85 text-[17px] md:text-[19px] leading-relaxed text-pretty max-w-[62ch]">
              The work is done in person, by the same two hands that quoted for
              it. No salespeople, no subcontractor chain. If you can reach the
              site by van, we can usually have a look at it this week.
            </p>
          </div>
        </div>
      </section>

      <Divider motif="tape" label="01 — 05" />

      {/* ── 3. What we build ────────────────────────────────── */}
      <section className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 mb-8 md:mb-12">
          <p className="label text-iron col-span-12 md:col-span-3">
            What we build
          </p>
          <h2 className="col-span-12 md:col-span-9 font-display text-[32px] md:text-[48px] leading-[1.05] tracking-tight text-balance">
            <span className="italic">Five</span> kinds of work, all done by the same hands.
          </h2>
        </div>
        <ul className="border-t border-stone">
          {services.map((s) => (
            <li
              key={s.n}
              className="grid grid-cols-12 gap-x-4 md:gap-x-8 items-baseline border-b border-stone py-5 md:py-7"
            >
              <span className="col-span-2 md:col-span-1 font-sans text-iron tabular text-[14px] md:text-[16px] tracking-[0.04em]">
                {s.n}
              </span>
              <span className="col-span-10 md:col-span-4 font-display italic text-[26px] md:text-[40px] leading-[1.05] tracking-tight">
                {s.name}
              </span>
              <span className="col-span-12 md:col-span-7 mt-2 md:mt-0 text-ink/70 text-[15px] md:text-[17px] leading-snug">
                — {s.line}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Divider motif="fence" />

      {/* ── 4. Recent work ──────────────────────────────────── */}
      <section className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-24">
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 mb-8 md:mb-14">
          <p className="label text-iron col-span-12 md:col-span-3">
            Recent work
          </p>
          <h2 className="col-span-12 md:col-span-9 font-display text-[32px] md:text-[48px] leading-[1.05] tracking-tight text-balance">
            Two recent jobs — <span className="italic">photographs from the day we finished</span>.
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 gap-y-12">
          <figure className="col-span-12 md:col-span-7">
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-stone/40">
              <Image
                src={PHOTO_WORK_A.src}
                alt={PHOTO_WORK_A.alt}
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <span className="font-display italic text-[18px] md:text-[22px] text-ink">
                Patio rebuild
              </span>
              <span className="label text-stone tabular">Yeovil · BA21</span>
            </figcaption>
          </figure>

          <figure className="col-span-12 md:col-span-4 md:col-start-9 md:mt-24">
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-stone/40">
              <Image
                src={PHOTO_WORK_B.src}
                alt={PHOTO_WORK_B.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <span className="font-display italic text-[18px] md:text-[22px] text-ink">
                Drive &amp; frontage
              </span>
              <span className="label text-stone tabular">Somerset</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <Divider motif="bricks" />

      {/* ── 5. Rating plate ─────────────────────────────────── */}
      <section className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-28">
        <div className="flex flex-col items-center text-center">
          <p className="label text-iron mb-5">As rated by</p>
          <div
            className="flex items-center gap-1.5 mb-4"
            aria-label="Rated 5 out of 5 stars on Google"
          >
            <Star />
            <Star />
            <Star />
            <Star />
            <Star />
          </div>
          <p className="font-display text-[26px] md:text-[36px] leading-tight tracking-tight text-ink">
            Rated <span className="tabular">5.0</span> on Google
          </p>
          <p className="mt-3 label text-stone tabular">
            1 review · Verified on the business profile
          </p>
        </div>
      </section>

      <Divider motif="level" />

      {/* ── 6. Send a message (contact form) ────────────────── */}
      <section
        id="message"
        className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-24"
      >
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 mb-10 md:mb-14">
          <p className="label text-iron col-span-12 md:col-span-3">
            06 · Send a message
          </p>
          <h2 className="col-span-12 md:col-span-9 font-display text-[32px] md:text-[48px] leading-[1.05] tracking-tight text-balance">
            Tell us a little about the job —{" "}
            <span className="italic">we&rsquo;ll come back over WhatsApp</span>.
          </h2>
        </div>
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-10">
          <div className="col-span-12 md:col-span-8 md:col-start-3">
            <ContactForm />
          </div>
        </div>
      </section>

      <Divider motif="bricks" />

      {/* ── 7. Contact (sage footer plate) ──────────────────── */}
      <section
        id="contact"
        className="bg-sage text-limewash mt-6 md:mt-10"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-32">
          <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 gap-y-10">
            <div className="col-span-12 md:col-span-3">
              <p className="label text-limewash/70">Get in touch</p>
            </div>
            <div className="col-span-12 md:col-span-9">
              <a
                href={TEL_HREF}
                className="block font-display text-[44px] sm:text-[64px] md:text-[88px] leading-[0.95] tracking-tight text-limewash hover:text-stone transition-colors"
              >
                Call <span className="tabular">{TEL}</span>
              </a>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href={TEL_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-limewash text-sage px-5 md:px-6 h-12 md:h-13 rounded-full text-[14px] md:text-[15px] font-medium tracking-[0.02em] hover:bg-stone transition-colors"
                >
                  <span aria-hidden>·</span>
                  <span>Call now</span>
                </a>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-limewash/70 text-limewash px-5 md:px-6 h-12 md:h-13 rounded-full text-[14px] md:text-[15px] font-medium tracking-[0.02em] hover:bg-limewash hover:text-sage transition-colors"
                >
                  <WhatsAppGlyph className="w-[15px] h-[15px]" />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href="#message"
                  className="inline-flex items-center justify-center gap-2 text-limewash/80 px-2 h-12 md:h-13 text-[14px] md:text-[15px] underline underline-offset-[6px] decoration-limewash/30 hover:decoration-limewash transition"
                >
                  Or send a message
                </a>
              </div>
              <p className="mt-10 text-limewash/85 text-[17px] md:text-[20px] leading-snug font-display">
                Shepherd Ct, Yeovil <span className="tabular">BA21 3FZ</span>
              </p>
              <p className="mt-3 text-limewash/70 text-[15px] md:text-[17px] italic">
                By appointment — call to arrange a visit.
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-limewash/15">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-6 md:py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <p className="label text-limewash/60">
              © R L Construction &amp; Property Maintenance
            </p>
            <p className="label text-limewash/60">
              Site by{" "}
              <span className="text-limewash/80">Dygiko</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
