import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Phone, Mail, ArrowUpRight, MapPin, Calendar, User } from "lucide-react";
import { baguioPhotos, defaultAuthor, type Article } from "../data/articles";
import { FadeImage } from "./FadeImage";
import { Lightbox } from "./Lightbox";
import { AuthorInfo } from "./AuthorInfo";
import { cn } from "../lib/utils";

interface BaguioBlogPostProps {
  article: Article;
}

const sections = [
  { id: "introduction", label: "Introduction" },
  { id: "body", label: "Igorot Stone Kingdom" },
  { id: "cultural-immersion", label: "Heritage & St. Bernards" },
  { id: "conclusion", label: "Conclusion" },
  { id: "footnotes", label: "Footnotes" },
];

export function BaguioBlogPost({ article }: BaguioBlogPostProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>("introduction");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -88;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14">
      {/* Article Header */}
      <header className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-light">
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.location}</span>
            <span aria-hidden="true">·</span>
            <span>By {article.author.name}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-tight text-ink text-balance">
            {article.title}
          </h1>

          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-ink-light max-w-3xl">
            {article.excerpt}
          </p>
        </motion.div>
      </header>

      {/* Hero Cover Photograph */}
      <motion.figure
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 mb-14"
      >
        <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          className="group relative block w-full overflow-hidden rounded-sm bg-ink/5 cursor-zoom-in text-left"
        >
          <FadeImage
            src={baguioPhotos[0].src}
            alt={baguioPhotos[0].alt}
            className="w-full h-[320px] sm:h-[460px] lg:h-[560px] object-cover group-hover:scale-[1.015]"
          />
        </button>
        <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm text-ink-light">
          <span className="italic">{baguioPhotos[0].caption}</span>
          <span className="shrink-0">Click image to enlarge</span>
        </figcaption>
      </motion.figure>

      {/* Side Header + Main Topic Two-Column Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 lg:gap-16 items-start">
        {/* Side Header */}
        <aside
          aria-label="Side header"
          className="lg:sticky lg:top-24 border-y lg:border-y-0 lg:border-r border-ink/10 py-6 lg:py-0 lg:pr-8"
        >
          <div className="space-y-8">
            {/* Section Navigation */}
            <div>
              <h2 className="text-xs font-semibold tracking-wider text-ink uppercase mb-3">
                Side Header
              </h2>
              <nav aria-label="Article sections" className="flex flex-col gap-1">
                {sections.map((section, idx) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={cn(
                      "text-left py-1.5 text-sm transition-colors flex items-baseline gap-2.5",
                      activeSection === section.id
                        ? "text-accent font-medium"
                        : "text-ink-light hover:text-ink"
                    )}
                  >
                    <span className="tabular-nums text-xs text-ink-light/70">
                      0{idx + 1}.
                    </span>
                    <span>{section.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Trip Details */}
            <div className="border-t border-ink/10 pt-6">
              <h3 className="text-xs font-semibold tracking-wider text-ink uppercase mb-3">
                Trip Details
              </h3>
              <dl className="space-y-2.5 text-sm">
                <div className="flex items-start gap-2.5 text-ink-light">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                  <div>
                    <dt className="sr-only">Destination</dt>
                    <dd>Baguio City · Igorot Stone Kingdom</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-ink-light">
                  <Calendar className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                  <div>
                    <dt className="sr-only">Date</dt>
                    <dd>January 17, 2026 Field Trip</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-ink-light">
                  <User className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                  <div>
                    <dt className="sr-only">Author</dt>
                    <dd>{defaultAuthor.name}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Author Contact in Side Header */}
            <div className="border-t border-ink/10 pt-6">
              <h3 className="text-xs font-semibold tracking-wider text-ink uppercase mb-3">
                Author Contact
              </h3>
              <div className="flex flex-col gap-2.5 text-sm text-ink-light">
                <a
                  href={`tel:${defaultAuthor.phone}`}
                  className="inline-flex items-center gap-2 hover:text-accent transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>{defaultAuthor.phone}</span>
                </a>
                <a
                  href={`mailto:${defaultAuthor.email}`}
                  className="inline-flex items-center gap-2 hover:text-accent transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span>{defaultAuthor.email}</span>
                </a>
                <div className="flex items-center gap-4 pt-1">
                  <a
                    href={defaultAuthor.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={defaultAuthor.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Topic */}
        <div className="min-w-0 max-w-3xl">
          {/* Introduction */}
          <section id="introduction" className="scroll-mt-24">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink mb-5">
              Introduction
            </h2>
            <p className="text-base sm:text-lg leading-[1.8] text-ink-light">
              Traveling to new places always brings excitement, and our field trip to Baguio City
              last January 17, 2026 was no exception. Known as the Summer Capital of the Philippines
              <button
                type="button"
                onClick={() => scrollToSection("footnotes")}
                className="text-accent font-medium hover:underline ml-0.5 align-super text-xs"
                aria-label="Jump to footnote 1"
              >
                [1]
              </button>
              , Baguio promised cool weather and rich cultural experiences. Although the trip
              started a bit rough for me—as I felt motion sickness and was throwing up during the
              early hours of the journey—my excitement never faded. As the day went on and night
              fell, the nausea completely dissolved into the crisp, chilly mountain air that
              enveloped the city from morning until night.
            </p>
          </section>

          {/* Body */}
          <section id="body" className="mt-12 scroll-mt-24">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink mb-5">
              Body
            </h2>
            <p className="text-base sm:text-lg leading-[1.8] text-ink-light">
              We visited several amazing destinations during our trip, but the highlight of the
              journey was our visit to the famous Igorot Stone Kingdom (often referred to as the
              stone village)
              <button
                type="button"
                onClick={() => scrollToSection("footnotes")}
                className="text-accent font-medium hover:underline ml-0.5 align-super text-xs"
                aria-label="Jump to footnote 2"
              >
                [2]
              </button>
              . The towering stone structures were truly breath-taking; the craftsmanship was so
              incredible and seamless that it almost looked natural rather than man-made. The place
              offered exciting activities like rope biking, but what caught my attention even more
              were the unique cultural experiences and attractions around.
            </p>

            {/* Full-width Group & Guides Photo */}
            <figure className="my-10">
              <button
                type="button"
                onClick={() => setLightboxIndex(1)}
                className="group block w-full overflow-hidden rounded-sm bg-ink/5 cursor-zoom-in"
              >
                <FadeImage
                  src={baguioPhotos[1].src}
                  alt={baguioPhotos[1].alt}
                  className="w-full h-auto max-h-[540px] object-cover group-hover:scale-[1.015]"
                />
              </button>
              <figcaption className="mt-3 text-sm italic text-ink-light">
                {baguioPhotos[1].caption}
              </figcaption>
            </figure>

            <div id="cultural-immersion" className="scroll-mt-24">
              <p className="text-base sm:text-lg leading-[1.8] text-ink-light">
                I got to meet and take photos with local Igorot guides in their traditional attire.
                Inspired by their beautiful heritage, I decided to rent a set of traditional Igorot
                clothes myself. Wearing the attire allowed me to appreciate the intricate
                craftsmanship, vibrant patterns, and rich cultural identity woven into their
                garments. Beside the massive stone statues, we also spotted enormous St. Bernard
                dogs wearing cool sunglasses and scarves—they were so huge and friendly that taking
                pictures with them added a fun, memorable twist to the tour!
              </p>
            </div>

            {/* Two-Column Photo Pair: Traditional Attire + St. Bernard */}
            <div className="my-10 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
              <figure className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(2)}
                  className="group block w-full overflow-hidden rounded-sm bg-ink/5 cursor-zoom-in flex-1"
                >
                  <FadeImage
                    src={baguioPhotos[2].src}
                    alt={baguioPhotos[2].alt}
                    className="w-full h-80 sm:h-96 object-cover object-top group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-3 text-sm italic text-ink-light">
                  {baguioPhotos[2].caption}
                </figcaption>
              </figure>

              <figure className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(3)}
                  className="group block w-full overflow-hidden rounded-sm bg-ink/5 cursor-zoom-in flex-1"
                >
                  <FadeImage
                    src={baguioPhotos[3].src}
                    alt={baguioPhotos[3].alt}
                    className="w-full h-80 sm:h-96 object-cover group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-3 text-sm italic text-ink-light">
                  {baguioPhotos[3].caption}
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Conclusion */}
          <section id="conclusion" className="mt-12 scroll-mt-24">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ink mb-5">
              Conclusion
            </h2>
            <p className="text-base sm:text-lg leading-[1.8] text-ink-light">
              Despite the rocky start with motion sickness, my trip to Baguio turned out to be an
              incredibly enjoyable and unforgettable experience. From the refreshing cold weather
              that lasted all day to the grand stone walls, fun attractions, giant dogs, and
              meaningful cultural immersion, every moment was worth it. It was more than just a
              field trip; it was a wonderful journey that gave me a deeper appreciation for Igorot
              culture and the natural beauty of Baguio City
              <button
                type="button"
                onClick={() => scrollToSection("footnotes")}
                className="text-accent font-medium hover:underline ml-0.5 align-super text-xs"
                aria-label="Jump to footnote 3"
              >
                [3]
              </button>
              .
            </p>
          </section>

          {/* Footnote Section */}
          <section
            id="footnotes"
            aria-label="Footnotes"
            className="mt-14 border-t border-ink/15 pt-8 scroll-mt-24"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="font-serif text-xl font-medium text-ink">Footnotes</h2>
              <Link
                to="/photography"
                className="text-sm font-medium text-accent hover:text-ink transition-colors"
              >
                View full photo gallery →
              </Link>
            </div>
            <ol className="space-y-4 text-sm leading-relaxed text-ink-light">
              <li className="flex gap-3">
                <span className="font-medium text-ink tabular-nums shrink-0">[1]</span>
                <span>
                  <strong className="font-medium text-ink">Summer Capital of the Philippines:</strong>{" "}
                  Baguio City sits in the Cordillera Central mountain range of northern Luzon,
                  renowned for its pine-scented breeze and cool weather throughout January.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-medium text-ink tabular-nums shrink-0">[2]</span>
                <span>
                  <strong className="font-medium text-ink">Igorot Stone Kingdom:</strong> A cultural
                  stone park in Baguio City featuring terraced stone walls, statues honoring
                  Cordilleran legends, rope biking, and traditional Igorot attire rentals.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-medium text-ink tabular-nums shrink-0">[3]</span>
                <span>
                  <strong className="font-medium text-ink">Field Journal Credits:</strong> Written
                  and documented by {defaultAuthor.name}. Contact{" "}
                  <a
                    href={`tel:${defaultAuthor.phone}`}
                    className="underline hover:text-accent transition-colors tabular-nums"
                  >
                    {defaultAuthor.phone}
                  </a>{" "}
                  or{" "}
                  <a
                    href={`mailto:${defaultAuthor.email}`}
                    className="underline hover:text-accent transition-colors"
                  >
                    {defaultAuthor.email}
                  </a>
                  .
                </span>
              </li>
            </ol>
          </section>

          {/* Author Info */}
          <AuthorInfo author={article.author} />
        </div>
      </div>

      <Lightbox
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        src={lightboxIndex !== null ? baguioPhotos[lightboxIndex].src : ""}
        alt={lightboxIndex !== null ? baguioPhotos[lightboxIndex].alt : ""}
        caption={lightboxIndex !== null ? baguioPhotos[lightboxIndex].caption : ""}
      />
    </article>
  );
}
