"use client";

import { useState } from "react";

/** Shows the video's thumbnail; the YouTube player (and its cookies) only loads when pressed. */
export function YouTubeVideo({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 w-full h-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="w-full h-full object-cover" />
      <span className="absolute inset-0 grid place-items-center bg-ink/10 group-hover:bg-ink/25 transition-colors">
        <span className="w-16 h-16 rounded-full bg-paper/95 grid place-items-center shadow-lg group-hover:scale-105 transition-transform">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#221b17" /></svg>
        </span>
      </span>
    </button>
  );
}
