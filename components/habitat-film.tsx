"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Set NEXT_PUBLIC_HABITAT_FILM_URL and NEXT_PUBLIC_HABITAT_CAPTIONS_URL when the film is ready. */
export function HabitatFilm({ children, className }: { children: ReactNode; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const orientationLocked = useRef(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  useEffect(() => { setPortalRoot(document.body); }, []);
  const filmUrl = process.env.NEXT_PUBLIC_HABITAT_FILM_URL;
  const captionsUrl = process.env.NEXT_PUBLIC_HABITAT_CAPTIONS_URL;

  function open() {
    const modal = dialog.current;
    if (!modal) return;
    modal.showModal();
    const phone = window.matchMedia("(max-width: 600px), (max-width: 1000px) and (max-height: 600px) and (orientation: landscape) and (pointer: coarse)").matches;
    if (!phone) return;
    modal.focus({ preventScroll: true });
    const nativeVideo = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!document.fullscreenEnabled && nativeVideo?.webkitEnterFullscreen) {
      try {
        void nativeVideo.play().catch(() => {});
        nativeVideo.webkitEnterFullscreen();
      } catch { /* Keep the in-page player available if native fullscreen is unavailable. */ }
      return;
    }
    if (!modal.requestFullscreen) return;
    void modal.requestFullscreen().then(async () => {
      if (!modal.open) {
        if (document.fullscreenElement === modal) await document.exitFullscreen();
        return;
      }
      const orientation = screen.orientation as ScreenOrientation & { lock?: (mode: "landscape") => Promise<void> };
      if (!orientation?.lock) return;
      try {
        await orientation.lock("landscape");
        orientationLocked.current = true;
        if (!modal.open) {
          orientation.unlock();
          orientationLocked.current = false;
        }
      } catch { /* Browsers that cannot lock orientation can still rotate manually. */ }
    }).catch(() => { /* Fullscreen is optional; the dialog still fills the viewport. */ });
  }

  function onClose() {
    video.current?.pause();
    if (orientationLocked.current) {
      screen.orientation?.unlock();
      orientationLocked.current = false;
    }
    if (document.fullscreenElement === dialog.current) void document.exitFullscreen().catch(() => {});
  }

  function close() {
    dialog.current?.close();
  }

  return <>
    <button type="button" className={className} onClick={open} aria-haspopup="dialog">{children}</button>
    {portalRoot && createPortal(<dialog ref={dialog} className="habitat-film product-film-dialog" aria-labelledby="habitat-film-title" onClose={onClose} tabIndex={-1}>
      <div className="habitat-film-bar"><span id="habitat-film-title">Habitat / Product film</span><button type="button" className="habitat-film-close" onClick={close} aria-label="Close product film"><span className="film-close-text" aria-hidden="true">×</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button></div>
      {filmUrl ? <video ref={video} className="habitat-film-screen" controls playsInline preload="metadata"><source src={filmUrl} type="video/mp4" />{captionsUrl && <track kind="captions" src={captionsUrl} srcLang="en" label="English" default />}Your browser does not support video playback.</video> : <div className="habitat-film-screen habitat-film-pending"><svg className="habitat-film-logo" viewBox="0 0 64 64" aria-hidden="true"><path d="M23.5 11 9.5 22v20l14 11M40.5 11l14 11v20l-14 11" /></svg><p>Product film coming soon.</p></div>}
    </dialog>, portalRoot)}
  </>;
}
