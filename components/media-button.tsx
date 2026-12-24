"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import type { ProjectMedia } from "@/content/projects";

/** A still that opens the photo or demo video in a dialog. Video loads only when opened. */
export function MediaButton({ media, title, className = "" }: { media: ProjectMedia; title: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const isVideo = media.type === "video";
  const still = isVideo ? media.poster ?? "" : media.src;

  return (
    <>
      <button type="button" className={`media-button ${className}`} onClick={() => { setOpen(true); dialog.current?.showModal(); }}
        aria-label={isVideo ? `Play the ${title} video` : `Enlarge the ${title} photo`}>
        <Image src={still} alt="" width={1280} height={800} />
        {isVideo ? <span className="media-play"><Play size={16} fill="currentColor" aria-hidden="true" />Play video</span> : null}
      </button>
      <dialog ref={dialog} className="media-dialog" aria-label={title} onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <header><p>{title}</p><button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button></header>
          {open && isVideo ? <video src={media.src} poster={media.poster} controls autoPlay playsInline aria-label={media.alt} /> : null}
          {open && !isVideo ? <Image src={media.src} alt={media.alt} width={1280} height={800} /> : null}
        </div>
      </dialog>
    </>
  );
}
