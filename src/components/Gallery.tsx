import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { photos, type Photo } from "../data/siteContent.ts";
import { IconChevron, IconClose } from "./icons.tsx";
import { SectionHeading } from "./SectionHeading.tsx";

const feature = ["doorway", "courtyard"];
const band = ["skull"];
const trio = ["looking", "glance", "smiling"];
const pair = ["awards", "ledge"];
const placed = new Set([...feature, ...band, ...trio, ...pair]);

function photoById(id: string): Photo | undefined {
  return photos.find((photo) => photo.id === id);
}

export function Gallery() {
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stepRef = useRef<(direction: 1 | -1) => void>(() => {});
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const openIndex = photos.findIndex((photo) => photo.id === openId);
  const openPhoto = openIndex >= 0 ? photos[openIndex] : undefined;
  const isOpen = openPhoto !== undefined;
  const announce =
    isOpen && openPhoto ? `${openIndex + 1} of ${photos.length}. ${openPhoto.caption}` : "";

  useEffect(() => {
    stepRef.current = (direction) => {
      setOpenId((current) => {
        const index = photos.findIndex((photo) => photo.id === current);
        if (index < 0) return current;
        const next = (index + direction + photos.length) % photos.length;
        return photos[next]?.id ?? current;
      });
    };
  });

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenId(null);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        stepRef.current(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepRef.current(-1);
        return;
      }
      if (event.key !== "Tab") return;
      const items = Array.from(
        dialog.querySelectorAll<HTMLElement>("button, [href], [tabindex]:not([tabindex='-1'])"),
      ).filter((element) => !element.hasAttribute("disabled"));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  const close = () => setOpenId(null);

  const onSwipeStart = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    swipe.current = { x: event.clientX, y: event.clientY };
  };

  const onSwipeEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!swipe.current) return;
    const dx = event.clientX - swipe.current.x;
    const dy = event.clientY - swipe.current.y;
    swipe.current = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    stepRef.current(dx < 0 ? 1 : -1);
  };

  const extras = photos.filter((photo) => !placed.has(photo.id));

  return (
    <section id="photos" className="section band-paper" aria-labelledby="photos-title">
      <div className="mx-auto w-[min(1200px,calc(100%-2rem))]">
        <SectionHeading index="03" id="photos-title" title="Photos" lede="Promo photographs." />
        <div className="gallery-stack">
          <div className="feature-row">
            {feature.map((id) => (
              <Shot key={id} photo={photoById(id)} className={id === "doorway" ? "feature-door" : "feature-court"} onOpen={setOpenId} />
            ))}
          </div>
          {band.map((id) => (
            <Shot key={id} photo={photoById(id)} className="band-skull" onOpen={setOpenId} />
          ))}
          <div className="trio">
            {trio.map((id) => (
              <Shot key={id} photo={photoById(id)} onOpen={setOpenId} />
            ))}
          </div>
          <div className="pair">
            {pair.map((id) => (
              <Shot key={id} photo={photoById(id)} onOpen={setOpenId} />
            ))}
          </div>
          {extras.length > 0 ? (
            <div className="trio">
              {extras.map((photo) => (
                <Shot key={photo.id} photo={photo} onOpen={setOpenId} />
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {isOpen && openPhoto ? (
        <div
          ref={dialogRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="lightbox-top">
            <p className="lb-count">
              {openIndex + 1} of {photos.length}
            </p>
            <button ref={closeRef} type="button" className="icon-btn" onClick={close} aria-label="Close photograph">
              <IconClose />
            </button>
          </div>
          <div
            className="lightbox-stage"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
            onPointerDown={onSwipeStart}
            onPointerUp={onSwipeEnd}
          >
            <button type="button" className="icon-btn lb-prev" onClick={() => stepRef.current(-1)} aria-label="Previous photograph">
              <IconChevron direction="left" />
            </button>
            <img src={openPhoto.src} alt="" width={openPhoto.width} height={openPhoto.height} />
            <button type="button" className="icon-btn lb-next" onClick={() => stepRef.current(1)} aria-label="Next photograph">
              <IconChevron direction="right" />
            </button>
          </div>
          <p id="lightbox-caption" className="lightbox-caption">
            {openPhoto.caption}
          </p>
          <p className="sr-only" aria-live="polite">
            {announce}
          </p>
        </div>
      ) : null}
    </section>
  );
}

const framePosition: Record<string, string> = {
  doorway: "center 46%",
  courtyard: "center 58%",
  skull: "28% 50%",
  looking: "40% 42%",
  glance: "44% 40%",
  smiling: "50% 38%",
  awards: "center 48%",
  ledge: "80% 46%",
};

function Shot({
  photo,
  className,
  onOpen,
}: {
  photo: Photo | undefined;
  className?: string;
  onOpen: (id: string) => void;
}) {
  if (!photo) return null;
  return (
    <figure className={className ? `shot ${className}` : "shot"}>
      <button type="button" className="frame" onClick={() => onOpen(photo.id)} aria-label={`View photo: ${photo.caption}`}>
        <img
          src={photo.src}
          alt=""
          width={photo.width}
          height={photo.height}
          style={{ objectPosition: framePosition[photo.id] ?? photo.objectPosition }}
          loading="lazy"
          decoding="async"
        />
      </button>
      <figcaption aria-hidden="true">{photo.label}</figcaption>
    </figure>
  );
}
