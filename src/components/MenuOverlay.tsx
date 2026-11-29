import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { defaultAuthor } from "../data/articles";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const links = [
    { name: "Journal", path: "/" },
    { name: "Photography", path: "/photography" },
    { name: "About", path: "/about" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-ink/25 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            className="fixed inset-y-0 left-0 z-[100] w-full max-w-sm bg-paper shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-ink/10">
              <span className="font-serif text-lg font-semibold tracking-wide text-ink">
                Eugene D. Ibay
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-ink-light hover:text-ink transition-colors"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-8 flex flex-col gap-6 justify-center">
              {links.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + idx * 0.06 }}
                >
                  <Link
                    to={link.path}
                    onClick={onClose}
                    className="font-serif text-3xl text-ink hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="p-8 border-t border-ink/10 flex flex-col gap-3">
              <div className="flex flex-wrap gap-5 text-sm font-medium text-ink-light">
                <a
                  href={defaultAuthor.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={defaultAuthor.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={`mailto:${defaultAuthor.email}`}
                  className="hover:text-accent transition-colors"
                >
                  Email
                </a>
              </div>
              <p className="text-xs text-ink-light tabular-nums">{defaultAuthor.phone}</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
