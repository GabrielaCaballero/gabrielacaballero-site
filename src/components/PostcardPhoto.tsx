"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Photo = { src: string; alt: string; width: number; height: number };

// A postcard photo in a fun shape.
// - Mouse: hovering pops it up and enlarges it in place.
// - Touch (and click/keyboard everywhere): opens the full, uncropped photo in a
//   lightbox with its caption. Tap anywhere or press Escape to close.
export default function PostcardPhoto({ photo, shapeClass }: { photo: Photo; shapeClass: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Open photo: ${photo.alt}`}
        className="relative shrink-0 cursor-zoom-in transition-transform duration-300 ease-out [@media(hover:hover)]:hover:z-20 [@media(hover:hover)]:hover:scale-[1.9] focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          className={`h-20 w-auto md:h-28 ${shapeClass}`}
        />
      </button>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={photo.alt}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out flex-col items-center justify-center gap-4 bg-black/90 p-5 backdrop-blur"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <p className="text-center text-sm text-white/80">{photo.alt}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-white/30 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white"
            >
              Close
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
