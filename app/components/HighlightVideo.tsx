"use client";

import { useState } from "react";
import styles from "../ui.module.css";
import { HIGHLIGHT_VIDEO } from "../data/latestUpdate";

// Shows the YouTube thumbnail first and loads the player only when clicked,
// so the page stays fast and YouTube sets no cookies until someone presses play.
export default function HighlightVideo() {
  const { youtubeId, title, caption, length } = HIGHLIGHT_VIDEO;
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`);

  return (
    <figure className={styles.highlightVideo}>
      <div className={styles.highlightFrame}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button type="button" className={styles.highlightPoster} onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb} alt="" loading="lazy" onError={() => setThumb(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`)} />
            <span className={styles.highlightPlay} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
            </span>
            <span className={styles.highlightBadge}>Highlight video · {length}</span>
          </button>
        )}
      </div>
      <figcaption className={styles.highlightCaption}>
        <strong>{title}</strong>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
