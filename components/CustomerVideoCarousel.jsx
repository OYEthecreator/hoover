"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { customerStories } from "@/data/products";

function StoryCard({ story, isPlaying, isMuted, onTogglePlay, onToggleMute }) {
  const videoRef = useRef(null);

  function handlePlayClick(e) {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
    }
    onTogglePlay(story.id);
  }

  function handleMuteClick(e) {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    onToggleMute(story.id);
  }

  return (
    <article
      className={`group relative aspect-[9/15] w-full overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#161616] transition-transform duration-300 ${
        isPlaying ? "ring-2 ring-[#CC0025] scale-[1.01]" : ""
      }`}
    >
      {story.videoSrc ? (
        <video
          ref={videoRef}
          src={story.videoSrc}
          poster={story.poster}
          playsInline
          muted={isMuted}
          loop
          className="h-full w-full object-cover"
        />
      ) : (
        <Image
          src={story.poster}
          alt={story.alt}
          fill
          sizes="(max-width: 640px) 74vw, (max-width: 1024px) 36vw, 295px"
          draggable={false}
          className={`object-cover object-center transition-transform duration-[4000ms] ease-linear ${
            isPlaying ? "scale-[1.07]" : "scale-100 group-hover:scale-[1.03]"
          }`}
        />
      )}

      {/* Subtle legibility gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.22)_0%,transparent_28%,transparent_58%,rgba(0,0,0,0.72)_100%)] pointer-events-none"
      />

      {/* Simulated progress bar when playing placeholder video */}
      {isPlaying && !story.videoSrc && (
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-1 bg-white/30 z-20"
        >
          <div className="h-full bg-[#CC0025] animate-ugc-progress" />
        </div>
      )}

      {/* Top right: Mute/Unmute toggle */}
      <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
        <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-[2px]">
          {story.duration}
        </span>
        <button
          type="button"
          onClick={handleMuteClick}
          aria-label={isMuted ? `Unmute ${story.title}` : `Mute ${story.title}`}
          className="focus-hoover flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" strokeWidth={2} />
          ) : (
            <Volume2 className="h-4 w-4" strokeWidth={2} />
          )}
        </button>
      </div>

      {/* Center: Play/Pause button */}
      <button
        type="button"
        onClick={handlePlayClick}
        aria-label={isPlaying ? `Pause ${story.title}` : `Play ${story.title}`}
        className={`focus-hoover absolute inset-0 z-10 flex items-center justify-center transition-opacity cursor-pointer ${
          isPlaying ? "opacity-0 group-hover:opacity-100 focus-visible:opacity-100" : "opacity-100"
        }`}
      >
        <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/90 text-[#080808] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:scale-105">
          {isPlaying ? (
            <Pause className="h-6 w-6 fill-[#080808]" />
          ) : (
            <Play className="h-6 w-6 fill-[#080808] ml-0.5" />
          )}
        </span>
      </button>

      {/* Bottom caption */}
      <div className="absolute bottom-4 left-4 right-4 z-10 text-white pointer-events-none">
        <p className="text-[12px] font-bold text-white/85 mb-0.5">
          {story.creator}
        </p>
        <p className="text-[14px] sm:text-[15px] font-bold leading-[1.25] text-white">
          {story.title}
        </p>
        <p className="mt-1 text-[12px] leading-[1.35] text-white/85 line-clamp-2">
          {story.caption}
        </p>
      </div>
    </article>
  );
}

export default function CustomerVideoCarousel() {
  const [playingId, setPlayingId] = useState(null);
  const [mutedMap, setMutedMap] = useState({});
  const scrollerRef = useRef(null);
  const dragRef = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  function handleTogglePlay(id) {
    setPlayingId((prev) => (prev === id ? null : id));
  }

  function handleToggleMute(id) {
    setMutedMap((prev) => ({
      ...prev,
      [id]: prev[id] === undefined ? false : !prev[id],
    }));
  }

  function handleMouseDown(e) {
    if (e.target.closest("button")) return;
    const el = scrollerRef.current;
    if (!el) return;
    dragRef.current.isDown = true;
    dragRef.current.startX = e.pageX - el.offsetLeft;
    dragRef.current.scrollLeft = el.scrollLeft;
  }

  function handleMouseMove(e) {
    if (!dragRef.current.isDown) return;
    const el = scrollerRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    el.scrollLeft = dragRef.current.scrollLeft - (x - dragRef.current.startX) * 1.15;
  }

  function stopDrag() {
    dragRef.current.isDown = false;
  }

  return (
    <div
      ref={scrollerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={stopDrag}
      onMouseLeave={stopDrag}
      className="no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 lg:px-8 pb-2 cursor-grab active:cursor-grabbing lg:grid lg:grid-cols-4 lg:gap-6 lg:px-0 lg:overflow-visible lg:cursor-default"
    >
      {customerStories.map((story) => (
        <div
          key={story.id}
          className="w-[70vw] max-w-[280px] sm:w-[270px] lg:w-auto lg:max-w-none shrink-0 snap-center"
        >
          <StoryCard
            story={story}
            isPlaying={playingId === story.id}
            isMuted={mutedMap[story.id] ?? true}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
          />
        </div>
      ))}
    </div>
  );
}
