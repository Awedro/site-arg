import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildVideoUrl,
  clampSeekTime,
  clampVolume,
  formatTime,
  resolveEffectiveVolume,
} from '../utils/player';
import {
  ExitFullscreenIcon,
  FilmstripIcon,
  FullscreenIcon,
  LoopIcon,
  PauseIcon,
  PlayIcon,
  StopIcon,
  VolumeMutedIcon,
  VolumeOnIcon,
} from './RetroIcons';

const VIDEO_SRC = 'sha256:3537a887754a8bffd7aced9c85c49506789dca005f4fa97f08a99d2f874e850a.mp4';

export function RetroVideoPlayer() {
  const windowRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);

  const togglePlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (video.paused || video.ended) {
      try {
        await video.play();
      } catch {
        // Ignore browser autoplay rejections until explicit interaction
      }
    } else {
      video.pause();
    }
  }, [hasError]);

  const handleStop = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    setCurrentTime(0);
    setIsPlaying(false);
  }, []);

  const handleSeek = useCallback(
    (nextTime: number) => {
      const video = videoRef.current;
      if (!video) return;
      const clamped = clampSeekTime(nextTime, duration || video.duration || 0);
      video.currentTime = clamped;
      setCurrentTime(clamped);
    },
    [duration],
  );

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    setIsMuted((prev) => {
      const next = !prev;
      if (video) {
        video.muted = next;
      }
      return next;
    });
  }, []);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    const clamped = clampVolume(nextVolume);
    const video = videoRef.current;
    setVolume(clamped);
    const shouldMute = clamped === 0;
    setIsMuted(shouldMute);
    if (video) {
      video.volume = clamped;
      video.muted = shouldMute;
    }
  }, []);

  const toggleLoop = useCallback(() => {
    const video = videoRef.current;
    setIsLooping((prev) => {
      const next = !prev;
      if (video) {
        video.loop = next;
      }
      return next;
    });
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const container = windowRef.current;
    const video = videoRef.current;
    if (!container) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
      } else if (video && 'webkitEnterFullscreen' in video) {
        (video as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in embedded preview contexts
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'BUTTON')) {
        return;
      }
      if (event.code === 'Space') {
        event.preventDefault();
        void togglePlay();
      } else if (event.key.toLowerCase() === 'm') {
        event.preventDefault();
        toggleMute();
      } else if (event.key.toLowerCase() === 'f') {
        event.preventDefault();
        void toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleFullscreen, toggleMute, togglePlay]);

  const effectiveVolume = resolveEffectiveVolume(volume, isMuted);

  return (
    <section
      ref={windowRef}
      aria-label="Ретро-видеоплеер"
      data-testid="retro-player-window"
      data-state={isPlaying ? 'playing' : 'paused'}
      className="win95-window w-full max-w-[540px] p-1.5 select-none"
    >
      {/* Classic 90s Title Bar */}
      <header className="win95-titlebar flex items-center justify-between gap-2 px-2 py-1.5 text-white">
        <div className="flex items-center gap-2 min-w-0">
          <FilmstripIcon className="w-5 h-5 shrink-0" />
          <h1 className="text-base sm:text-lg font-bold tracking-wide leading-none truncate">
            Медиапроигрыватель 95
          </h1>
        </div>
        <button
          type="button"
          onClick={() => void toggleFullscreen()}
          aria-label={isFullscreen ? 'Выйти из полноэкранного режима' : 'Открыть во весь экран'}
          title={isFullscreen ? 'Свернуть экран' : 'Во весь экран'}
          className="win95-btn flex items-center justify-center w-8 h-8 shrink-0 cursor-pointer"
        >
          {isFullscreen ? (
            <ExitFullscreenIcon className="w-3.5 h-3.5" />
          ) : (
            <FullscreenIcon className="w-3.5 h-3.5" />
          )}
        </button>
      </header>

      {/* Main Player Body */}
      <div className="p-2.5 sm:p-4 flex flex-col gap-3">
        {/* Sunken CRT-style Video Screen Well */}
        <div className="win95-inset bg-black p-[2px] relative overflow-hidden">
          <div className="relative w-full aspect-square bg-black flex items-center justify-center">
            {hasError ? (
              <div
                role="alert"
                className="win95-window max-w-[320px] p-4 text-center text-black flex flex-col items-center gap-3"
              >
                <p className="text-base font-bold">Ошибка воспроизведения</p>
                <p className="text-sm font-sans leading-snug">
                  Не удалось загрузить видеофайл. Попробуйте перезагрузить страницу.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setHasError(false);
                    videoRef.current?.load();
                  }}
                  className="win95-btn px-4 py-2 text-sm font-bold cursor-pointer min-h-[40px]"
                >
                  Повторить
                </button>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  src={VIDEO_SRC}
                  loop={isLooping}
                  playsInline
                  preload="metadata"
                  onClick={() => void togglePlay()}
                  onLoadedMetadata={(e) => {
                    const el = e.currentTarget;
                    setDuration(el.duration || 0);
                    el.volume = volume;
                    el.muted = isMuted;
                  }}
                  onTimeUpdate={(e) => {
                    setCurrentTime(e.currentTarget.currentTime);
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onError={() => setHasError(true)}
                  aria-label="Видео"
                  className="w-full h-full object-contain cursor-pointer block"
                />

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={() => void togglePlay()}
                    aria-label="Воспроизвести видео"
                    className="win95-btn absolute inset-0 m-auto w-20 h-20 flex items-center justify-center cursor-pointer"
                  >
                    <PlayIcon className="w-9 h-9 translate-x-0.5" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* LCD Time Display + Beveled Scrubber */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
          <div
            aria-live="off"
            data-testid="time-display"
            className="win95-inset win95-lcd px-3 py-2 text-sm sm:text-base font-semibold tracking-wider text-center shrink-0 min-w-[136px]"
          >
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>

          <div className="flex-1 flex items-center min-w-0">
            <label htmlFor="video-seek" className="sr-only">
              Перемотка видео
            </label>
            <input
              id="video-seek"
              type="range"
              min={0}
              max={duration > 0 ? duration : 1}
              step={0.05}
              value={Math.min(currentTime, duration > 0 ? duration : 1)}
              disabled={hasError || duration <= 0}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Перемотка видео"
              className="win95-range w-full h-8"
            />
          </div>
        </div>

        {/* Classic Beveled Divider */}
        <div className="border-t border-[#808080] border-b border-b-white h-0.5" aria-hidden="true" />

        {/* Transport Deck & Volume Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          {/* Primary Playback Buttons */}
          <div className="grid grid-cols-3 sm:flex sm:items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => void togglePlay()}
              disabled={hasError}
              className={`win95-btn flex items-center justify-center gap-2 px-3.5 min-h-[44px] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                isPlaying ? 'win95-btn-pressed' : ''
              }`}
            >
              {isPlaying ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
              <span>{isPlaying ? 'Пауза' : 'Играть'}</span>
            </button>

            <button
              type="button"
              onClick={handleStop}
              disabled={hasError}
              aria-label="Стоп"
              className="win95-btn flex items-center justify-center gap-1.5 px-3 min-h-[44px] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <StopIcon className="w-3.5 h-3.5" />
              <span>Стоп</span>
            </button>

            <button
              type="button"
              onClick={toggleLoop}
              aria-pressed={isLooping}
              aria-label="Повтор видео"
              title="Повтор видео"
              className={`win95-btn flex items-center justify-center gap-1.5 px-3 min-h-[44px] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                isLooping ? 'win95-btn-pressed' : ''
              }`}
            >
              <LoopIcon className="w-4 h-4" />
              <span>Повтор</span>
            </button>
          </div>

          {/* Volume Controls */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto sm:justify-end">
            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={isMuted}
              aria-label={isMuted ? 'Включить звук' : 'Выключить звук'}
              title={isMuted ? 'Включить звук' : 'Выключить звук'}
              className={`win95-btn flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 shrink-0 cursor-pointer ${
                isMuted ? 'win95-btn-pressed' : ''
              }`}
            >
              {isMuted || effectiveVolume === 0 ? (
                <VolumeMutedIcon className="w-4 h-4" />
              ) : (
                <VolumeOnIcon className="w-4 h-4" />
              )}
            </button>

            <label htmlFor="video-volume" className="sr-only">
              Громкость
            </label>
            <input
              id="video-volume"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={effectiveVolume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Громкость"
              className="win95-range flex-1 sm:flex-initial sm:w-24 h-8"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
