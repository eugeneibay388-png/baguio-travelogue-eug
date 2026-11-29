import { motion } from "motion/react";

interface QuoteEmbedProps {
  quote: string;
  author?: string;
  source?: string;
}

export function QuoteEmbed({ quote, author, source }: QuoteEmbedProps) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="my-12 border-y border-ink/10 py-8"
    >
      <p className="font-serif text-xl italic leading-relaxed text-ink md:text-2xl">
        &ldquo;{quote}&rdquo;
      </p>
      {(author || source) && (
        <footer className="mt-4 flex items-center gap-2 text-sm font-medium text-ink-light">
          {author && <span>{author}</span>}
          {author && source && (
            <span aria-hidden="true" className="text-ink/30">
              ·
            </span>
          )}
          {source && <cite className="italic not-italic">{source}</cite>}
        </footer>
      )}
    </motion.blockquote>
  );
}
