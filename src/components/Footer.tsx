import { Link } from "react-router-dom";
import { defaultAuthor } from "../data/articles";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper py-14 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <span className="font-serif text-xl font-semibold tracking-wide text-ink">
              Eugene D. Ibay
            </span>
            <p className="text-sm text-ink-light max-w-xs leading-relaxed">
              Personal travel journal and field photography capturing memorable journeys and cultural experiences.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-ink">Explore</h4>
            <nav className="flex flex-col gap-2 text-sm text-ink-light">
              <Link to="/" className="hover:text-accent transition-colors w-fit">
                Baguio Field Trip Journal
              </Link>
              <Link to="/photography" className="hover:text-accent transition-colors w-fit">
                Photography
              </Link>
              <Link to="/about" className="hover:text-accent transition-colors w-fit">
                About Eugene
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-ink">Contact &amp; Socials</h4>
            <div className="flex flex-col gap-2 text-sm text-ink-light">
              <a
                href={`tel:${defaultAuthor.phone}`}
                className="hover:text-accent transition-colors w-fit tabular-nums"
              >
                {defaultAuthor.phone}
              </a>
              <a
                href={`mailto:${defaultAuthor.email}`}
                className="hover:text-accent transition-colors w-fit"
              >
                {defaultAuthor.email}
              </a>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href={defaultAuthor.facebook}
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
                  href={defaultAuthor.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-8 sm:flex-row text-center sm:text-left">
          <p className="text-xs text-ink-light">
            &copy; {new Date().getFullYear()} {defaultAuthor.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink-light">
            Written and photographed by {defaultAuthor.name} in Baguio City.
          </p>
        </div>
      </div>
    </footer>
  );
}
