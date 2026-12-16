"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { t } from "@/data/copy";
import { ChevronLeft, ChevronRight, X, ImageIcon } from "lucide-react";

interface ProjectGalleryPreviewProps {
  images: string[];
  projectName: string;
  alts?: string[];
}

// Average the four corners of the image so the frame around it can match.
function edgeColor(img: HTMLImageElement): string | null {
  try {
    const size = 16;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, size, size);
    const pts = [
      [0, 0],
      [size - 1, 0],
      [0, size - 1],
      [size - 1, size - 1],
    ];
    let r = 0;
    let g = 0;
    let b = 0;
    for (const [x, y] of pts) {
      const d = ctx.getImageData(x, y, 1, 1).data;
      r += d[0];
      g += d[1];
      b += d[2];
    }
    const n = pts.length;
    return `rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})`;
  } catch {
    return null;
  }
}

// Fade the picture's own edges so it melts into the backdrop, no hard line.
const featherGradient = (dir: string) =>
  `linear-gradient(${dir}, transparent 0, #000 4%, #000 96%, transparent 100%)`;
const featherMask: React.CSSProperties = {
  WebkitMaskImage: `${featherGradient("to right")}, ${featherGradient("to bottom")}`,
  maskImage: `${featherGradient("to right")}, ${featherGradient("to bottom")}`,
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
};

function GalleryImageTile({
  src,
  alt,
  className = "",
  onColor,
  feather = false,
}: {
  src: string;
  alt: string;
  className?: string;
  onColor?: (color: string) => void;
  feather?: boolean;
}) {
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const report = () => {
    const el = imgRef.current;
    if (!el || !onColor) return;
    const c = edgeColor(el);
    if (c) onColor(c);
  };

  // Cached images can finish loading before React attaches onLoad.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) report();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  if (error) {
    return (
      <div className={`flex items-center justify-center bg-mist ${className}`}>
        <ImageIcon className="h-8 w-8 text-faint/40" />
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={report}
      onError={() => setError(true)}
      className={className}
      style={feather ? featherMask : undefined}
    />
  );
}

function GalleryNavigation({
  onPrev,
  onNext,
  canPrev,
  canNext,
}: {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}) {
  return (
    <>
      {canPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label={t.gallery.previous}
          className="fixed left-3 top-1/2 z-[60] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/80 shadow-lg shadow-ink/10 backdrop-blur-md transition-all hover:scale-105 hover:bg-white sm:left-6"
        >
          <ChevronLeft className="h-5 w-5 text-ink" />
        </button>
      )}

      {canNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label={t.gallery.next}
          className="fixed right-3 top-1/2 z-[60] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/80 shadow-lg shadow-ink/10 backdrop-blur-md transition-all hover:scale-105 hover:bg-white sm:right-6"
        >
          <ChevronRight className="h-5 w-5 text-ink" />
        </button>
      )}
    </>
  );
}

export default function ProjectGalleryPreview({
  images,
  projectName,
  alts,
}: ProjectGalleryPreviewProps) {
  const altFor = (i: number) =>
    alts?.[i] ?? t.gallery.defaultAlt(projectName, i + 1);
  const displayImages = images.length > 0 ? images.slice(0, 6) : [];
  const total = displayImages.length;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  // Carousel: one slide at a time, advances on its own every few seconds.
  // `slide` runs 0..total; index `total` is a clone of the first image, so the
  // last image slides forward into the first one instead of rewinding.
  const [slide, setSlide] = useState(0);
  const [instant, setInstant] = useState(false);
  const [slideColors, setSlideColors] = useState<Record<number, string>>({});
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Overlays render into <body> through a portal. The gallery sits inside a
  // glass card (backdrop-filter + overflow-hidden), which would otherwise
  // become the containing block for `position: fixed` and clip the lightbox.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Only run while the carousel is on screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const lightboxOpen = activeIndex !== null || modalOpen;
  useEffect(() => {
    if (total < 2 || paused || !inView || lightboxOpen || reduceMotion) return;
    const timer = window.setInterval(
      () => setSlide((i) => (i >= total ? i : i + 1)),
      2000,
    );
    return () => window.clearInterval(timer);
  }, [total, paused, inView, lightboxOpen, reduceMotion, slide]);

  const openSlide = (i: number) => {
    if (window.matchMedia("(min-width: 640px)").matches) {
      setActiveIndex(i);
    } else {
      setModalIndex(i);
      setModalOpen(true);
    }
  };

  const goNext = useCallback(() => {
    if (activeIndex !== null) {
      setActiveIndex((prev) =>
        prev === null ? 0 : prev + 1 >= total ? 0 : prev + 1,
      );
      return;
    }

    setModalIndex((prev) => (prev + 1 >= total ? 0 : prev + 1));
  }, [activeIndex, total]);

  const goPrev = useCallback(() => {
    if (activeIndex !== null) {
      setActiveIndex((prev) =>
        prev === null ? total - 1 : prev - 1 < 0 ? total - 1 : prev - 1,
      );
      return;
    }

    setModalIndex((prev) => (prev - 1 < 0 ? total - 1 : prev - 1));
  }, [activeIndex, total]);

  const closePreview = useCallback(() => setActiveIndex(null), []);

  useEffect(() => {
    const isPreviewOpen = activeIndex !== null || modalOpen;
    if (!isPreviewOpen) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePreview();
        setModalOpen(false);
      }

      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeIndex, modalOpen, closePreview, goNext, goPrev]);

  useEffect(() => {
    const shouldLock = modalOpen || activeIndex !== null;
    document.body.style.overflow = shouldLock ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen, activeIndex]);

  if (total === 0) {
    return (
      <div className="relative flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-line bg-mist sm:rounded-[1.5rem] lg:rounded-[2rem]">
        <span className="text-sm text-faint">{t.gallery.noPreviews}</span>
      </div>
    );
  }

  const desktopLightbox = (
    <AnimatePresence>
      {activeIndex !== null && (
        <motion.div
          key="desktop-preview-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white/50 p-4 backdrop-blur-2xl backdrop-saturate-150 sm:p-8"
          onClick={closePreview}
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.previewOf(projectName)}
        >
          <motion.figure
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/60 p-2 shadow-2xl shadow-ink/10 backdrop-blur-xl sm:rounded-3xl"
          >
            <div className="relative flex min-h-[200px] min-w-[240px] items-center justify-center overflow-hidden rounded-xl bg-white/50 sm:rounded-2xl">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-faint/40">
                <ImageIcon className="mb-2 h-12 w-12 opacity-40 sm:h-16 sm:w-16" />
                <span className="text-xs text-faint sm:text-sm">
                  {t.gallery.counter(projectName, activeIndex + 1, total)}
                </span>
              </div>

              {/*
                Both limits are explicit so portrait (1080x1920) and landscape
                (3086x1940) screenshots always fit whole:
                height = viewport - overlay padding (4rem) - frame padding (1rem) - caption (~3rem) - 1rem air
                width  = viewport - room for the prev/next buttons on each side
              */}
              <img
                key={activeIndex}
                src={displayImages[activeIndex]}
                alt={altFor(activeIndex)}
                className="relative z-10 block h-auto max-h-[calc(100dvh-9rem)] w-auto max-w-[calc(100vw-3rem)] object-contain sm:max-w-[calc(100vw-12rem)]"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <button
                type="button"
                onClick={closePreview}
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/80 text-ink shadow-md backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={t.gallery.closePreview}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <figcaption className="flex items-center justify-between gap-4 px-3 pb-1 pt-3">
              <span className="text-sm font-semibold text-ink">
                {projectName}
              </span>
              <span className="text-xs font-medium tabular-nums text-faint">
                {activeIndex + 1} / {total}
              </span>
            </figcaption>
          </motion.figure>

          <GalleryNavigation
            onPrev={goPrev}
            onNext={goNext}
            canPrev={total > 1}
            canNext={total > 1}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );

  const current = slide % total;

  // Re-enable the transition after a no-animation jump.
  const resume = (to?: number) => {
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setInstant(false);
        if (to !== undefined) setSlide(to);
      }),
    );
  };

  const nextSlide = () => {
    if (reduceMotion) return setSlide((i) => (i + 1) % total);
    setSlide((i) => (i >= total ? i : i + 1));
  };

  const prevSlide = () => {
    if (slide > 0) return setSlide(slide - 1);
    if (reduceMotion) return setSlide(total - 1);
    // From the first image, jump (unseen) to the clone, then slide back one.
    setInstant(true);
    setSlide(total);
    resume(total - 1);
  };

  const handleTrackEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || slide !== total) return;
    setInstant(true);
    setSlide(0);
    resume();
  };

  return (
    <>
      <div
        ref={containerRef}
        className="relative w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        role="region"
        aria-roledescription="carousel"
        aria-label={t.gallery.previewOf(projectName)}
      >
        <div className="relative overflow-hidden rounded-xl border border-line bg-white p-3 shadow-sm sm:rounded-[1.5rem] sm:p-4 lg:rounded-[2rem]">
          {/* Stage: fixed ratio, every image is contained whole, never cropped */}
          <div
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-white sm:rounded-xl"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(dx) > 40) (dx < 0 ? nextSlide : prevSlide)();
            }}
          >
            <div
              className={`flex h-full w-full ${
                instant
                  ? "transition-none"
                  : "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              } motion-reduce:transition-none`}
              style={{ transform: `translateX(-${slide * 100}%)` }}
              onTransitionEnd={handleTrackEnd}
            >
              {(total > 1 && !reduceMotion
                ? [...displayImages, displayImages[0]]
                : displayImages
              ).map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => openSlide(i % total)}
                  tabIndex={i === slide && i < total ? 0 : -1}
                  aria-hidden={i !== slide || i >= total}
                  aria-label={t.gallery.open(projectName, (i % total) + 1)}
                  style={{ backgroundColor: slideColors[i % total] ?? "#ffffff" }}
                  className="relative flex h-full w-full shrink-0 cursor-zoom-in items-center justify-center overflow-hidden p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:p-3"
                >
                  {/* Soft backdrop: the same picture, blurred, over the edge color */}
                  <img
                    src={src}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
                  />
                  <GalleryImageTile
                    src={src}
                    alt={i >= total ? "" : altFor(i)}
                    className="relative max-h-full max-w-full object-contain"
                    feather
                    onColor={(c) =>
                      setSlideColors((prev) =>
                        prev[i % total] === c ? prev : { ...prev, [i % total]: c },
                      )
                    }
                  />
                </button>
              ))}
            </div>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label={t.gallery.previous}
                  className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/80 text-ink shadow-md backdrop-blur-md transition-opacity duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label={t.gallery.next}
                  className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/80 text-ink shadow-md backdrop-blur-md transition-opacity duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {total > 1 && (
            <div className="mt-3 flex items-center justify-center sm:mt-4">
              {displayImages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlide(i)}
                  aria-label={t.gallery.goTo(i + 1)}
                  aria-current={i === current}
                  className="group/dot flex h-6 items-center px-1 focus-visible:outline-none"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 group-focus-visible/dot:ring-2 group-focus-visible/dot:ring-primary ${
                      i === current ? "w-6 bg-primary" : "w-1.5 bg-ink/20"
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="mt-2 text-center text-[10px] font-medium text-faint sm:mt-3 sm:text-xs">
          {t.gallery.screens(total)}
        </p>
      </div>

      {mounted && createPortal(desktopLightbox, document.body)}

      {/* Mobile Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                key="mobile-preview-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-[100] flex flex-col bg-white/60 backdrop-blur-2xl backdrop-saturate-150"
                onClick={() => setModalOpen(false)}
              >
                <div
                  className="safe-top flex items-center justify-between px-4 py-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-sm font-semibold text-ink">
                    {projectName}
                  </span>

                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/80 shadow-md backdrop-blur-md transition-colors hover:bg-white"
                    aria-label={t.gallery.closeGallery}
                  >
                    <X className="h-5 w-5 text-ink" />
                  </button>
                </div>

                <div
                  className="flex min-h-0 flex-1 flex-col items-center justify-center px-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={modalIndex}
                      src={displayImages[modalIndex]}
                      alt={altFor(modalIndex)}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.22 }}
                      className="block h-auto max-h-[calc(100dvh-13rem)] w-auto max-w-[calc(100vw-2rem)] rounded-2xl border border-white/80 object-contain shadow-xl shadow-ink/10"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </AnimatePresence>

                  {total > 1 && (
                    <div className="mt-5 flex items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label={t.gallery.previous}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/80 shadow-md backdrop-blur-md transition-all active:scale-95"
                      >
                        <ChevronLeft className="h-5 w-5 text-ink" />
                      </button>

                      <div className="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-xs font-medium tabular-nums text-muted backdrop-blur-md">
                        {modalIndex + 1} / {total}
                      </div>

                      <button
                        type="button"
                        onClick={goNext}
                        aria-label={t.gallery.next}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/80 shadow-md backdrop-blur-md transition-all active:scale-95"
                      >
                        <ChevronRight className="h-5 w-5 text-ink" />
                      </button>
                    </div>
                  )}
                </div>

                <div
                  className="safe-bottom flex items-center justify-center gap-2 pb-6 pt-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  {displayImages.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setModalIndex(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === modalIndex ? "w-6 bg-primary" : "w-1.5 bg-ink/20"
                      }`}
                      aria-label={t.gallery.goTo(i + 1)}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
