"use client";

/* eslint-disable @next/next/no-img-element -- Full-resolution originals are served directly for pixel-accurate inspection. */

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";

type ExpandableImageProps = {
  src: string;
  fullSrc?: string;
  alt: string;
  caption: string;
  sizes?: string;
  priority?: boolean;
  imageClassName?: string;
  buttonClassName?: string;
};

const subscribeToNothing = () => () => {};
const getHydratedSnapshot = () => true;
const getServerSnapshot = () => false;

export function ExpandableImage({
  src,
  fullSrc,
  alt,
  caption,
  sizes = "100vw",
  priority = false,
  imageClassName = "object-contain",
  buttonClassName = "",
}: ExpandableImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const hydrated = useSyncExternalStore(subscribeToNothing, getHydratedSnapshot, getServerSnapshot);
  const [actualPixels, setActualPixels] = useState(false);

  function close() {
    dialogRef.current?.close();
    imageRef.current?.removeAttribute("src");
    setActualPixels(false);
  }

  function open() {
    dialogRef.current?.showModal();
    imageRef.current?.setAttribute("src", fullSrc ?? src);
  }

  return (
    <>
      <button
        type="button"
        disabled={!hydrated}
        className={`focus-ring group/image relative block h-full w-full cursor-zoom-in text-left ${buttonClassName}`}
        aria-label={`Expand image: ${alt}`}
        aria-haspopup="dialog"
        onClick={open}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`${imageClassName} transition-transform duration-300 group-hover/image:scale-[1.015]`}
        />
      </button>
      <dialog
        ref={dialogRef}
        aria-label={caption}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onClose={() => {
          imageRef.current?.removeAttribute("src");
          setActualPixels(false);
        }}
        className="m-auto max-h-[100dvh] max-w-none overflow-hidden border-0 bg-transparent p-0 text-zinc-100 backdrop:bg-zinc-950/95"
      >
        <section className="flex h-[100dvh] w-[100vw] flex-col p-3 sm:p-6" aria-label="Expanded project image">
          <header className="mx-auto flex w-full max-w-7xl items-start justify-between gap-4 pb-3">
            <p className="max-w-4xl text-sm leading-6 text-zinc-200">{caption}</p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                className="focus-ring rounded-lg border border-zinc-600 px-3 py-2 text-sm hover:bg-zinc-800"
                onClick={() => setActualPixels((value) => !value)}
              >
                {actualPixels ? "Fit image" : "100%"}
              </button>
              <button
                autoFocus
                type="button"
                className="focus-ring rounded-lg border border-zinc-600 px-3 py-2 text-sm hover:bg-zinc-800"
                onClick={close}
              >
                Close
              </button>
            </div>
          </header>
          <div className={`mx-auto min-h-0 w-full max-w-7xl flex-1 overflow-auto rounded-xl bg-zinc-950/40 ${actualPixels ? "text-left" : "grid place-items-center"}`}>
            {/* Keep the source at its intrinsic dimensions when inspecting fine detail. */}
            <img
              ref={imageRef}
              alt={alt}
              className={actualPixels ? "h-auto w-auto max-w-none" : "mx-auto max-h-full max-w-full object-contain"}
            />
          </div>
          <p className="mx-auto w-full max-w-7xl pt-2 text-right font-mono text-xs text-zinc-400">
            {actualPixels ? "Original pixel dimensions · scroll to inspect" : "Fit to screen · press Escape to close"}
          </p>
        </section>
      </dialog>
    </>
  );
}
