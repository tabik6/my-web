"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PaintingArtwork } from "@/components/sections/painting-artwork";
import { useScrollLock } from "@/components/providers/atmosphere";
import type { Artwork } from "@/data/content";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Lightbox({
  artworks,
  index,
  onClose,
  onIndexChange,
}: {
  artworks: Artwork[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const artwork = open ? artworks[index] : null;

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndexChange((index + 1) % artworks.length);
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + artworks.length) % artworks.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onIndexChange, artworks.length]);

  return (
    <AnimatePresence>
      {artwork && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={artwork.title}
          className="fixed inset-0 z-[85] flex flex-col bg-ink-950/96 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          data-lenis-prevent
        >
          <div className="gutter flex h-[72px] shrink-0 items-center justify-between border-b border-line">
            <p className="eyebrow text-[10px] text-ash-400">
              Artwork · <span className="tabular-nums text-bone-100">{String(index + 1).padStart(2, "0")}</span> /{" "}
              {String(artworks.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="eyebrow flex items-center gap-3 text-[10px] text-ash-300 hover:text-bone-50"
            >
              Close <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-base">×</span>
            </button>
          </div>

          <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[1fr_380px]">
            <div className="relative min-h-[50vh] p-6 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={artwork.id}
                  className="group relative flex h-full w-full items-center justify-center"
                  initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <PaintingArtwork artwork={artwork} className="max-h-[72vh]" color />
                </motion.div>
              </AnimatePresence>
            </div>

            <aside className="flex flex-col justify-between gap-10 border-t border-line p-6 md:p-10 lg:border-l lg:border-t-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={artwork.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <p className="eyebrow text-[10px] text-ash-500">{artwork.year}</p>
                  <h3 className="mt-4 font-serif text-4xl leading-tight text-bone-50">{artwork.title}</h3>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onIndexChange((index - 1 + artworks.length) % artworks.length)}
                  className="eyebrow text-[10px] text-ash-400 hover:text-bone-50"
                >
                  ← Previous
                </button>
                <span className="eyebrow text-[9px] text-ash-500">← → keys</span>
                <button
                  type="button"
                  onClick={() => onIndexChange((index + 1) % artworks.length)}
                  className="eyebrow text-[10px] text-ash-400 hover:text-bone-50"
                >
                  Next →
                </button>
              </div>
            </aside>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
