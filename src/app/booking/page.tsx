"use client";

import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useT } from "@/i18n/context";
import { Reveal, SplitReveal } from "@/components/Reveal";

export default function BookingPage() {
  const { t } = useT();

  // Email is the first contact line; the rest are named phone contacts.
  const [email, ...phones] = t.footer.contact;

  return (
    <main className="bg-bone">
      <Navigation variant="page" />

      <section className="container-wide pt-[calc(var(--header-h)+clamp(3rem,10vw,7rem))] pb-[clamp(2rem,6vw,4rem)]">
        <Reveal>
          <Link
            href="/"
            className="eyebrow mb-12 inline-flex items-center gap-2 text-ink/60 transition-colors hover:text-ink"
          >
            ← {t.booking.back}
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-8">
            <h1
              className="display text-balance leading-[0.95]"
              style={{ fontSize: "clamp(2.6rem, 7vw, 6rem)" }}
            >
              <SplitReveal text={t.booking.title} />
            </h1>
          </div>
          <Reveal delay={0.2} className="md:col-span-4 md:self-end">
            <p className="text-ink/70">{t.booking.sub}</p>
          </Reveal>
        </div>
      </section>

      <section className="container-wide pb-[clamp(4rem,10vw,7rem)]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          {/* Email — primary contact, large editorial scale */}
          <Reveal className="md:col-span-9 md:col-start-2">
            <div className="border-t hairline pt-8 md:pt-10">
              <div className="eyebrow mb-5 text-ink/45">— {t.booking.writeUs}</div>
              <a
                href={`mailto:${email}`}
                className="display block break-all leading-[0.95] transition-opacity hover:opacity-70"
                style={{ fontSize: "clamp(1.625rem, 4.2vw, 3.5rem)" }}
              >
                {email}
              </a>
            </div>
          </Reveal>

          {/* Named WhatsApp contacts */}
          <Reveal delay={0.1} className="md:col-span-9 md:col-start-2">
            <div className="border-t hairline pt-8 md:pt-10">
              <div className="eyebrow mb-5 text-ink/45">— {t.booking.callUs}</div>
              <ul className="divide-y hairline">
                {phones.map((line) => {
                  // line shape: "Camilla · +39 345 663 8150"
                  const [name, ...rest] = line.split("·");
                  const phone = rest.join("·").trim();
                  // wa.me requires the full international number, digits only,
                  // no leading + (e.g. "+39 345 663 8150" -> "393456638150")
                  const wa = phone.replace(/[^0-9]/g, "");
                  return (
                    <li
                      key={line}
                      className="flex flex-col gap-2 py-4 md:flex-row md:items-baseline md:justify-between md:gap-6 md:py-5"
                    >
                      <span className="display" style={{ fontSize: "clamp(1.125rem, 1.8vw, 1.5rem)" }}>
                        {name.trim()}
                      </span>
                      <a
                        href={`https://wa.me/${wa}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="↗"
                        className="text-ink/75 tabular-nums transition-opacity hover:opacity-70"
                      >
                        {phone}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing tagline — brand statement */}
      <section className="container-wide pb-[clamp(6rem,14vw,10rem)]">
        <Reveal delay={0.15}>
          <div className="border-t hairline pt-[clamp(3rem,8vw,5rem)]">
            <p
              className="display text-balance text-ink/85"
              style={{ fontSize: "clamp(1.875rem, 5vw, 4rem)", lineHeight: 0.98 }}
            >
              {t.booking.tagline}
            </p>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
