import type { Author } from "../data/articles";
import { FadeImage } from "./FadeImage";

interface AuthorInfoProps {
  author: Author;
}

export function AuthorInfo({ author }: AuthorInfoProps) {
  return (
    <div className="mt-14 border-t border-ink/10 pt-10">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
        <FadeImage
          src={author.avatar}
          alt={author.name}
          className="h-24 w-24 rounded-full object-cover shrink-0 border border-ink/10"
        />
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">
            Written by {author.name}
          </h3>
          <p className="mt-2 max-w-xl text-ink-light leading-relaxed text-base">
            {author.bio}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-sm font-medium text-ink-light">
            <a
              href={`tel:${author.phone}`}
              className="hover:text-accent transition-colors tabular-nums"
            >
              {author.phone}
            </a>
            <span aria-hidden="true" className="text-ink/30">
              ·
            </span>
            <a
              href={`mailto:${author.email}`}
              className="hover:text-accent transition-colors"
            >
              {author.email}
            </a>
            <span aria-hidden="true" className="text-ink/30">
              ·
            </span>
            <a
              href={author.facebook}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent transition-colors"
            >
              Facebook
            </a>
            <span aria-hidden="true" className="text-ink/30">
              ·
            </span>
            <a
              href={author.instagram}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent transition-colors"
            >
              Instagram ({author.instagramHandle})
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
