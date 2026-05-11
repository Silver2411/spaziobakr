"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useT } from "@/i18n/context";
import { photos } from "@/lib/photos";
import { Reveal, SplitReveal } from "./Reveal";

function ParallaxImage({
  src,
  alt,
  className,
  amount = 12,
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  amount?: number;
  sizes?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-bone-deep ${className}`}>
      <motion.div style={{ y }} className="absolute inset-0 -mt-[15%] h-[130%]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "100vw"}
          className="object-cover photo-mood"
        />
      </motion.div>
    </div>
  );
}

/**
 * Editorial book-style gallery: each "spread" is a full-bleed image
 * followed by a centered caption block that breathes. No floating
 * side-captions, no alternating asymmetry — just a clean rhythm of
 * image / text / image / text. Reads top-to-bottom like a hardcover.
 */
export function Gallery() {
  const { t } = useT();
  const captions = t.gallery.captions;

  // Three paired "spreads" — Space / Atmosphere / Elements.
  // Each spread = centered caption block followed by a wide contained photo.
  const spreads = [
    {
      photo: photos.gallery[0],
      caption: captions[0],
      num: "01",
      aspect: "aspect-[4/3] md:aspect-[16/9]",
    },
    {
      photo: photos.gallery[1],
      caption: captions[1],
      num: "02",
      aspect: "aspect-[4/5] md:aspect-[3/2]",
    },
    {
      photo: photos.gallery[3],
      caption: captions[2],
      num: "03",
      aspect: "aspect-[4/5] md:aspect-[5/4]",
    },
  ];

  return (
    <section
      id="space"
      className="relative bg-bone py-[clamp(5rem,10vw,9rem)]"
    >
      {/* Section header */}
      <header className="container-wide mb-[clamp(4rem,9vw,7rem)] grid grid-cols-1 gap-y-6 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-3">
          <div className="eyebrow text-ink/55">{t.gallery.eyebrow}</div>
        </Reveal>
        <div className="md:col-span-9">
          <h2
            className="display text-balance leading-[0.95]"
            style={{ fontSize: "clamp(2rem, 4.4vw, 4rem)" }}
          >
            <SplitReveal text={t.gallery.title} />
          </h2>
        </div>
      </header>

      {/* Hero opening shot — full bleed, sets scale */}
      <Reveal>
        <ParallaxImage
          src={photos.gallery[2].src}
          alt={photos.gallery[2].alt}
          sizes="100vw"
          className="aspect-[16/9] md:aspect-[16/7]"
          amount={8}
        />
      </Reveal>

      {/* Spreads — image / caption / image / caption */}
      {spreads.map((s, i) => (
        <div key={s.num}>
          {/* Caption between photos — centered, generous breathing room */}
          <div className="container-wide my-[clamp(4rem,9vw,7rem)]">
            <Reveal delay={0.05}>
              <Caption num={s.num} title={s.caption.title} body={s.caption.body} />
            </Reveal>
          </div>

          {/* Photo — width contained for editorial feel, NOT edge-to-edge */}
          <Reveal delay={i === 0 ? 0 : 0.05}>
            <div className="mx-auto px-[clamp(1.25rem,4vw,3.5rem)]">
              <div className="mx-auto max-w-[78rem]">
                <ParallaxImage
                  src={s.photo.src}
                  alt={s.photo.alt}
                  sizes="(max-width: 768px) 100vw, 78rem"
                  className={s.aspect}
                  amount={10}
                />
              </div>
            </div>
          </Reveal>
        </div>
      ))}
    </section>
  );
}

function Caption({
  num,
  title,
  body,
}: {
  num: string;
  title: string;
  body: string;
}) {
  return (
    <figcaption className="mx-auto max-w-[42rem] text-center">
      <div className="eyebrow mb-5 text-ink/45">— {num}</div>
      <h3
        className="display mb-5 leading-[0.95]"
        style={{ fontSize: "clamp(1.875rem, 3.4vw, 3rem)" }}
      >
        {title}
      </h3>
      <p className="mx-auto max-w-[42ch] text-[0.95rem] leading-[1.6] text-ink/70">
        {body}
      </p>
    </figcaption>
  );
}
