import { motion } from "motion/react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { defaultAuthor } from "../data/articles";
import { FadeImage } from "../components/FadeImage";

export function About() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-stretch"
          >
            <div className="w-full">
              <div className="h-full min-h-[400px] max-h-[620px] overflow-hidden rounded-sm bg-ink/5">
                <FadeImage
                  src={defaultAuthor.avatar}
                  alt={defaultAuthor.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-sm text-ink-light mb-3">Author &amp; Storyteller</p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-ink mb-6 tracking-tight text-balance">
                About {defaultAuthor.name}
              </h1>
              <div className="space-y-5 text-base sm:text-lg leading-relaxed text-ink-light">
                <p className="text-xl font-serif italic text-ink leading-snug">
                  {defaultAuthor.bio}
                </p>
                <p>
                  This personal blog preserves stories from my travels and field experiences—starting
                  with our memorable January 17, 2026 trip to Baguio City, the Summer Capital of the
                  Philippines.
                </p>
                <p>
                  Whether admiring hand-laid stone fortresses at the Igorot Stone Kingdom, wearing
                  traditional woven garments alongside local guides, or taking photos with giant St.
                  Bernard dogs in the cool mountain breeze, I write to hold onto the details that
                  make every journey unforgettable.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-ink/10">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-ink mb-5">
                  Contact &amp; Socials
                </h2>
                <div className="flex flex-col gap-3 text-base">
                  <a
                    href={`tel:${defaultAuthor.phone}`}
                    className="text-ink-light hover:text-accent transition-colors font-medium w-fit tabular-nums"
                  >
                    Phone: {defaultAuthor.phone}
                  </a>
                  <a
                    href={`mailto:${defaultAuthor.email}`}
                    className="text-ink-light hover:text-accent transition-colors font-medium w-fit"
                  >
                    Email: {defaultAuthor.email}
                  </a>
                  <a
                    href={defaultAuthor.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink-light hover:text-accent transition-colors font-medium w-fit"
                  >
                    Facebook Profile
                  </a>
                  <a
                    href={defaultAuthor.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink-light hover:text-accent transition-colors font-medium w-fit"
                  >
                    Instagram: {defaultAuthor.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
