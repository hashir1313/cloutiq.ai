import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { HERO_SAMPLE_VIDEOS, type HeroVideoId } from '@/data/samples';
import { cn } from '@/lib/cn';

const SPEED_STEPS = [1, 1.25, 1.5, 0.75] as const;

function formatClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

declare global {
  interface Window {
    __pendingHeroVideoId?: HeroVideoId | null;
  }
}

export default function HeroVideoModal() {
  const [activeId, setActiveId] = useState<HeroVideoId | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedPct, setBufferedPct] = useState(0);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerBoxRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const activeIdx = activeId
    ? Math.max(
        0,
        HERO_SAMPLE_VIDEOS.findIndex((v) => v.id === activeId)
      )
    : -1;
  const activeVideo = activeIdx >= 0 ? HERO_SAMPLE_VIDEOS[activeIdx] : null;
  const speed = SPEED_STEPS[speedIdx];

  const openVideo = useCallback((id: HeroVideoId) => {
    if (document.activeElement instanceof HTMLElement) {
      lastTriggerRef.current = document.activeElement;
    }
    setActiveId(id);
    setHasError(false);
    setIsBuffering(true);
    setCurrentTime(0);
    setDuration(0);
    setBufferedPct(0);
    setSpeedIdx(0);
  }, []);

  const closeModal = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    const vid = videoRef.current;
    if (vid) vid.pause();
    setActiveId(null);
    setIsPlaying(false);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  // Listen for hero card clicks (including any click fired before island hydration)
  useEffect(() => {
    if (window.__pendingHeroVideoId) {
      const pending = window.__pendingHeroVideoId;
      window.__pendingHeroVideoId = null;
      openVideo(pending);
    }

    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: HeroVideoId }>).detail;
      if (detail?.id) openVideo(detail.id);
    };
    window.addEventListener('cloutiq:open-video', onOpen);
    return () => window.removeEventListener('cloutiq:open-video', onOpen);
  }, [openVideo]);

  // Body scroll lock + focus management when open
  useEffect(() => {
    if (!activeId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [activeId]);

  // Auto-play on clip switch (muted by default for guaranteed instant playback)
  useEffect(() => {
    if (!activeVideo) return;
    const vid = videoRef.current;
    if (!vid) return;

    vid.currentTime = 0;
    vid.playbackRate = SPEED_STEPS[speedIdx];
    vid.muted = isMuted;

    const attempt = vid.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => {
        setIsPlaying(false);
      });
    }
  }, [activeVideo?.id]);

  // Sync playback speed & mute live
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.playbackRate = speed;
  }, [speed]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
  }, [isMuted]);

  const togglePlay = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, []);

  const seekToRatio = useCallback((ratio: number) => {
    const vid = videoRef.current;
    if (!vid || !Number.isFinite(vid.duration) || vid.duration <= 0) return;
    const clamped = Math.min(Math.max(ratio, 0), 1);
    vid.currentTime = clamped * vid.duration;
    setCurrentTime(vid.currentTime);
  }, []);

  const updateScrubFromClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      if (!rect.width) return;
      seekToRatio((clientX - rect.left) / rect.width);
    },
    [seekToRatio]
  );

  const handleTrackPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScrubbing(true);
    updateScrubFromClientX(e.clientX);
  };

  const handleTrackPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    updateScrubFromClientX(e.clientX);
  };

  const handleTrackPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsScrubbing(false);
  };

  const toggleFullscreen = useCallback(() => {
    const target = playerBoxRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  }, []);

  const stepClip = useCallback(
    (dir: -1 | 1) => {
      if (activeIdx < 0) return;
      const next =
        (activeIdx + dir + HERO_SAMPLE_VIDEOS.length) % HERO_SAMPLE_VIDEOS.length;
      const nextClip = HERO_SAMPLE_VIDEOS[next];
      if (nextClip) {
        setActiveId(nextClip.id);
        setHasError(false);
        setIsBuffering(true);
        setCurrentTime(0);
        setDuration(0);
        setBufferedPct(0);
      }
    },
    [activeIdx]
  );

  useEffect(() => {
    if (!activeId) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if (e.key === ' ' || e.key.toLowerCase() === 'k') {
        if (!(e.target instanceof HTMLElement && e.target.tagName === 'BUTTON')) {
          e.preventDefault();
          togglePlay();
        }
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setIsMuted((m) => !m);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'ArrowRight') {
        const vid = videoRef.current;
        if (vid && Number.isFinite(vid.duration)) {
          e.preventDefault();
          vid.currentTime = Math.min(vid.duration, vid.currentTime + 2);
        }
      } else if (e.key === 'ArrowLeft') {
        const vid = videoRef.current;
        if (vid && Number.isFinite(vid.duration)) {
          e.preventDefault();
          vid.currentTime = Math.max(0, vid.currentTime - 2);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId, closeModal, toggleFullscreen, togglePlay]);

  if (!activeVideo) return null;

  const progressPct = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;
  const headerDuration = duration > 0 ? formatClock(duration) : activeVideo.durationFallback;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activeVideo.tag} sample video viewer`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
      className="video-modal-backdrop fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
    >
      <div className="video-modal-shell flex max-h-[92svh] w-full max-w-[430px] flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[rgba(10,15,24,0.92)] shadow-[0_32px_90px_rgba(0,0,0,0.72)] backdrop-blur-2xl">
        {/* Top Cinema Header Bar (matches Showreel reference + CloutIQ Brand Blue X) */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="truncate font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/75">
              {activeVideo.tag} · {headerDuration}
            </span>
            <span className="shrink-0 rounded-full bg-[var(--brand)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--brand-ink)]">
              {activeVideo.badge}
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeModal}
            aria-label="Close video viewer"
            className="video-close-btn grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[var(--brand)] text-[var(--brand-ink)] transition-transform duration-150 active:scale-95"
          >
            <X className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>

        {/* 9:16 Vertical Video Viewport + Custom Controls */}
        <div className="px-3.5 sm:px-4">
          <div
            ref={playerBoxRef}
            className="group relative mx-auto aspect-[9/16] max-h-[calc(92svh-146px)] w-full overflow-hidden rounded-[18px] border border-white/10 bg-black"
          >
            <video
              ref={videoRef}
              key={activeVideo.videoUrl}
              src={activeVideo.videoUrl}
              playsInline
              loop
              muted={isMuted}
              preload="metadata"
              onClick={togglePlay}
              onPlay={() => {
                setIsPlaying(true);
                setIsBuffering(false);
              }}
              onPlaying={() => setIsBuffering(false)}
              onPause={() => setIsPlaying(false)}
              onWaiting={() => setIsBuffering(true)}
              onCanPlay={() => setIsBuffering(false)}
              onLoadedMetadata={(e) => {
                const v = e.currentTarget;
                setDuration(v.duration || 0);
              }}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (v.currentTime > 0) setIsBuffering(false);
                if (!isScrubbing) setCurrentTime(v.currentTime);
                if (v.buffered.length > 0 && v.duration > 0) {
                  const end = v.buffered.end(v.buffered.length - 1);
                  setBufferedPct(Math.min((end / v.duration) * 100, 100));
                }
              }}
              onError={() => {
                setIsBuffering(false);
                setHasError(true);
              }}
              className="h-full w-full cursor-pointer object-cover"
            />

            {/* Bottom Scrim for Crisp Control Contrast */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(180deg,rgba(6,11,19,0)_0%,rgba(6,11,19,0.72)_54%,rgba(6,11,19,0.94)_100%)]"
              aria-hidden="true"
            />

            {/* Center Buffering / Paused / Error Affordance */}
            {hasError ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/75 p-6 text-center">
                <p className="text-sm font-medium text-white">
                  Could not load this sample video clip.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setHasError(false);
                    setIsBuffering(true);
                    videoRef.current?.load();
                    videoRef.current?.play().catch(() => {});
                  }}
                  className="btn-primary px-4 py-2 text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Retry clip
                </button>
              </div>
            ) : isBuffering ? (
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-black/55 backdrop-blur-md">
                  <Loader2 className="h-5 w-5 animate-spin text-[var(--brand)]" aria-hidden="true" />
                </span>
              </div>
            ) : !isPlaying ? (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play video"
                className="absolute inset-0 grid cursor-pointer place-items-center"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full border border-white/25 bg-[rgba(9,13,20,0.62)] text-white shadow-[0_12px_32px_rgba(0,0,0,0.48)] backdrop-blur-md transition-transform duration-150 hover:scale-105 active:scale-95">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>
              </button>
            ) : null}

            {/* Custom Controls Overlay Dock */}
            <div className="absolute inset-x-0 bottom-0 z-10 px-3.5 pb-3.5 pt-2">
              <p className="mb-2.5 line-clamp-2 text-xs font-medium leading-snug text-white/90">
                {activeVideo.quote}
              </p>

              {/* Scrubbable Progress Bar */}
              <div
                ref={trackRef}
                role="slider"
                tabIndex={0}
                aria-label="Seek video timeline"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(currentTime)}
                onPointerDown={handleTrackPointerDown}
                onPointerMove={handleTrackPointerMove}
                onPointerUp={handleTrackPointerUp}
                onPointerCancel={handleTrackPointerUp}
                className="group/track relative flex h-5 cursor-pointer items-center touch-none"
              >
                <div className="relative h-1.5 w-full scale-y-[0.7] overflow-hidden rounded-full bg-white/20 transition-transform duration-150 group-hover/track:scale-y-100">
                  {/* Buffered indicator */}
                  <div
                    style={{ transform: `scaleX(${bufferedPct / 100})` }}
                    className="absolute inset-0 origin-left bg-white/25"
                  />
                  {/* Brand Blue Played Progress */}
                  <div
                    style={{ transform: `scaleX(${progressPct / 100})` }}
                    className="absolute inset-0 origin-left bg-[var(--brand)]"
                  />
                </div>
                {/* Scrubber Thumb */}
                <span
                  style={{ left: `${progressPct}%` }}
                  className={cn(
                    'pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_2px_var(--brand)] transition-transform duration-150',
                    isScrubbing ? 'scale-110' : 'scale-0 group-hover/track:scale-100'
                  )}
                />
              </div>

              {/* Custom Transport Row */}
              <div className="mt-1 flex items-center justify-between gap-2 text-white">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ) : (
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    )}
                  </button>

                  <span className="font-mono text-[11px] tabular-nums text-white/85">
                    {formatClock(currentTime)} <span className="text-white/40">/</span>{' '}
                    {headerDuration}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSpeedIdx((idx) => (idx + 1) % SPEED_STEPS.length)}
                    aria-label={`Playback speed ${speed}x`}
                    title="Playback speed"
                    className="h-8 cursor-pointer rounded-full bg-white/10 px-2.5 font-mono text-[11px] font-medium text-white/90 transition-colors hover:bg-white/20 active:scale-95"
                  >
                    {speed}×
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-95"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 active:scale-95"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sample Clip Switcher */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={() => stepClip(-1)}
            aria-label="Previous sample video"
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-white/25 hover:text-white active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1" role="tablist" aria-label="Sample clips">
            {HERO_SAMPLE_VIDEOS.map((clip) => (
              <button
                key={clip.id}
                type="button"
                role="tab"
                aria-selected={clip.id === activeVideo.id}
                onClick={() => {
                  setActiveId(clip.id);
                  setHasError(false);
                  setIsBuffering(true);
                  setCurrentTime(0);
                  setDuration(0);
                  setBufferedPct(0);
                }}
                className={cn(
                  'cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors',
                  clip.id === activeVideo.id
                    ? 'bg-[var(--brand)] font-semibold text-[var(--brand-ink)]'
                    : 'font-medium text-white/65 hover:bg-white/10 hover:text-white'
                )}
              >
                {clip.shortLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => stepClip(1)}
            aria-label="Next sample video"
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-white/25 hover:text-white active:scale-95"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
