import { motion } from "motion/react";
import { useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Lightbox } from "../components/Lightbox";
import { FadeImage } from "../components/FadeImage";
import { baguioPhotos } from "../data/articles";

export function Photography() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 max-w-3xl"
          >
            <p className="text-sm text-ink-light mb-3">
              January 17, 2026 · Baguio City, Philippines · By Eugene Ibay
            </p>
            <h1 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl text-balance">
              Baguio Field Trip Gallery
            </h1>
            <p className="mt-4 text-lg text-ink-light leading-relaxed">
              Moments from the Igorot Stone Kingdom—soaring hand-laid stone walls, local guides in
              traditional attire, and the gentle St. Bernard companions in the cool mountain air.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {baguioPhotos.map((photo, idx) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative block w-full overflow-hidden rounded-sm bg-ink/5 cursor-zoom-in text-left"
                >
                  <FadeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-80 sm:h-96 object-cover group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="mt-3 flex flex-col gap-1">
                  <span className="text-xs font-medium text-ink-light">{photo.location}</span>
                  <span className="text-sm text-ink italic">{photo.caption}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </main>
      <Footer />

      <Lightbox
        isOpen={selectedIndex !== null}
        onClose={() => setSelectedIndex(null)}
        src={selectedIndex !== null ? baguioPhotos[selectedIndex].src : ""}
        alt={selectedIndex !== null ? baguioPhotos[selectedIndex].alt : ""}
        caption={selectedIndex !== null ? baguioPhotos[selectedIndex].caption : ""}
      />
    </div>
  );
}
