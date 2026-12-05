import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

export default function ManufacturingVideo({
  src = '/assets/factory-manufacturing.mp4',
  poster = '/machinery and factory/IMG-20240603-WA0029.jpg',
  ariaLabel = 'Blue Sky Stones granite manufacturing process video'
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!userPausedRef.current && !prefersReducedMotion) {
            const p = video.play();
            if (p && typeof p.catch === 'function') {
              p.catch(() => {});
            }
          }
        } else {
          if (!video.paused) {
            video.pause();
          }
        }
      },
      { threshold: 0.25 }
    );

    io.observe(container);
    return () => io.disconnect();
  }, []);

  const togglePlay = (e) => {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleFullscreen = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (container.requestFullscreen) {
      container.requestFullscreen().catch(() => {
        if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      });
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    video.currentTime = ratio * video.duration;
    setProgress(ratio * 100);
  };

  return (
    <div
      ref={containerRef}
      className="manufacturing-video-frame"
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        aria-label={ariaLabel}
        className="manufacturing-video-el"
        onPlay={() => {
          setIsPlaying(true);
          setIsBuffering(false);
        }}
        onPause={() => setIsPlaying(false)}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) {
            setProgress((v.currentTime / v.duration) * 100);
          }
        }}
      />

      {isBuffering && (
        <div className="video-buffer-overlay" aria-hidden="true">
          <div className="image-buffer-spinner" />
        </div>
      )}

      {!isPlaying && !isBuffering && (
        <button
          type="button"
          className="video-center-play-btn"
          onClick={togglePlay}
          aria-label="Play manufacturing video"
        >
          <Play size={28} fill="currentColor" style={{ marginLeft: '3px' }} />
        </button>
      )}

      <div className="video-controls-bar" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="video-ctrl-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>

        <div
          className="video-progress-track"
          onClick={handleSeek}
          role="slider"
          aria-label="Video playback progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          tabIndex={0}
        >
          <div className="video-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <button
          type="button"
          className="video-ctrl-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <button
          type="button"
          className="video-ctrl-btn"
          onClick={handleFullscreen}
          aria-label="Toggle fullscreen"
          title="Fullscreen"
        >
          <Maximize size={17} />
        </button>
      </div>
    </div>
  );
}
