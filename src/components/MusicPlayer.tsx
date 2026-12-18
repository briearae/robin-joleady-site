import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { photos, tracks } from "../data/siteContent.ts";
import { formatTime } from "../lib/time.ts";
import { IconPause, IconPlay, IconVolume, IconVolumeMuted } from "./icons.tsx";

type Graph = {
  ctx: AudioContext;
  analyser: AnalyserNode;
  gain: GainNode;
};

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const graphRef = useRef<Graph | null>(null);
  const scrubbing = useRef(false);
  const indexRef = useRef(0);
  const levelRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(tracks[0]?.duration ?? 0);
  const [volume, setVolume] = useState(0.9);
  const [muted, setMuted] = useState(false);
  const [live, setLive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  const track = tracks[index];
  const sleeve = photos.find((photo) => photo.id === "smiling");

  const applyVolume = (nextVolume = volume, nextMuted = muted) => {
    const audio = audioRef.current;
    const graph = graphRef.current;
    const value = nextMuted ? 0 : nextVolume;
    if (graph) {
      graph.gain.gain.value = value;
      if (audio) audio.volume = 1;
    } else if (audio) {
      audio.volume = value;
    }
  };

  const ensureGraph = () => {
    const audio = audioRef.current;
    if (!audio || graphRef.current) return;
    try {
      const ctx = new AudioContext();
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      const gain = ctx.createGain();
      source.connect(analyser);
      analyser.connect(gain);
      gain.connect(ctx.destination);
      graphRef.current = { ctx, analyser, gain };
      setLive(true);
    } catch {
      graphRef.current = null;
    }
  };

  const prepare = async () => {
    ensureGraph();
    const ctx = graphRef.current?.ctx;
    if (ctx && ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        /* The element can still play if the graph was not created. */
      }
    }
    applyVolume();
  };

  useEffect(() => {
    const audio = audioRef.current;
    const graph = graphRef.current;
    const value = muted ? 0 : volume;
    if (graph) {
      graph.gain.gain.value = value;
      if (audio) audio.volume = 1;
    } else if (audio) {
      audio.volume = value;
    }
  }, [volume, muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => {
      if (!scrubbing.current) setCurrent(audio.currentTime);
    };
    const onMeta = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) setDuration(audio.duration);
    };
    const onPlay = () => {
      setPlaying(true);
      setError(null);
    };
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      const currentIndex = indexRef.current;
      const next = tracks[currentIndex + 1];
      if (next) {
        indexRef.current = currentIndex + 1;
        setIndex(currentIndex + 1);
        setDuration(next.duration);
        setCurrent(0);
        audio.src = next.src;
        void audio.play().catch(() => setError("This track could not be played."));
        return;
      }
      setPlaying(false);
      setCurrent(0);
    };
    const onError = () => setError("This track could not be played in this browser.");

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    audio.src = tracks[0]?.src ?? "";

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const bins = [2, 4, 7, 11, 15];
    const tick = () => {
      const audio = audioRef.current;
      const graph = graphRef.current;
      if (graph) {
        if (audio && !audio.paused) {
          const data = new Uint8Array(graph.analyser.frequencyBinCount);
          graph.analyser.getByteFrequencyData(data);
          bins.forEach((bin, binIndex) => {
            const el = levelRefs.current[binIndex];
            if (!el) return;
            const amount = (data[bin] ?? 0) / 255;
            el.style.height = `${18 + amount * 82}%`;
          });
        } else {
          bins.forEach((_, binIndex) => {
            const el = levelRefs.current[binIndex];
            if (el) el.style.height = "22%";
          });
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!track) return null;

  const shownDuration = duration > 0 ? duration : track.duration;
  const progress = shownDuration > 0 ? Math.min(100, Math.max(0, (current / shownDuration) * 100)) : 0;
  const volumeStyle = {
    "--pct": `${Math.round((muted ? 0 : volume) * 100)}%`,
  } as CSSProperties;

  const scrubTo = (clientX: number) => {
    const audio = audioRef.current;
    const bar = barRef.current;
    if (!audio || !bar) return;
    const rect = bar.getBoundingClientRect();
    const ratio = rect.width > 0 ? Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)) : 0;
    const known = tracks[indexRef.current]?.duration ?? shownDuration;
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : known;
    const time = ratio * dur;
    if (dur > 0) audio.currentTime = time;
    setCurrent(time);
  };

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setError(null);
    await prepare();
    if (!audio.src) audio.src = track.src;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setError("This track could not be played.");
      }
    } else {
      audio.pause();
    }
  };

  const selectTrack = async (nextIndex: number) => {
    const audio = audioRef.current;
    const next = tracks[nextIndex];
    if (!audio || !next) return;
    indexRef.current = nextIndex;
    setError(null);
    await prepare();
    if (nextIndex === index) {
      audio.currentTime = 0;
      setCurrent(0);
      try {
        await audio.play();
      } catch {
        setError("This track could not be played.");
      }
      return;
    }
    setIndex(nextIndex);
    setDuration(next.duration);
    setCurrent(0);
    audio.src = next.src;
    try {
      await audio.play();
    } catch {
      setError("This track could not be played.");
    }
  };

  return (
    <div
      className="player-layout"
      data-playing={playing ? "true" : "false"}
      data-live={live ? "true" : "false"}
    >
      <div className="setlist">
        <h3>Set list</h3>
        <ol>
          {tracks.map((item, itemIndex) => (
            <li key={item.id}>
              <button
                type="button"
                className="track-btn"
                aria-current={itemIndex === index ? "true" : undefined}
                onClick={() => void selectTrack(itemIndex)}
              >
                <span className="track-num">{String(itemIndex + 1).padStart(2, "0")}</span>
                <span className="track-title">{item.title}</span>
                <span className="track-time">{formatTime(item.duration)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="transport" role="region" aria-label="Audio player">
        <audio ref={audioRef} className="audio-el" preload="metadata" />
        <div className="now">
          {sleeve ? (
            <img
              className="sleeve"
              src={sleeve.src}
              alt=""
              width={sleeve.width}
              height={sleeve.height}
              style={{ objectPosition: sleeve.objectPosition }}
            />
          ) : (
            <span className="sleeve sleeve-fallback" aria-hidden="true" />
          )}
          <div>
            <p className="now-kicker">{playing ? "Now playing" : "Ready"}</p>
            <p className="now-title">{track.title}</p>
            <p className="now-artist">Robin JoLeady</p>
            <div className="meters" aria-hidden="true">
              {Array.from({ length: 5 }, (_, meter) => (
                <span
                  key={meter}
                  className="level"
                  ref={(element) => {
                    levelRefs.current[meter] = element;
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="transport-row">
          <button
            type="button"
            className="play-btn"
            onClick={() => void toggle()}
            aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
          >
            {playing ? <IconPause /> : <IconPlay />}
          </button>
          <div>
            <div className="time-row">
              <span>{formatTime(current)}</span>
              <span>{formatTime(shownDuration)}</span>
            </div>
            <div
              ref={barRef}
              className="scrub"
              role="slider"
              tabIndex={0}
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={Math.max(0, Math.round(shownDuration))}
              aria-valuenow={Math.min(Math.round(shownDuration), Math.round(current))}
              aria-valuetext={`${formatTime(current)} of ${formatTime(shownDuration)}`}
              onPointerDown={(event) => {
                scrubbing.current = true;
                event.currentTarget.setPointerCapture(event.pointerId);
                scrubTo(event.clientX);
              }}
              onPointerMove={(event) => {
                if (!scrubbing.current) return;
                scrubTo(event.clientX);
              }}
              onPointerUp={() => {
                scrubbing.current = false;
              }}
              onPointerCancel={() => {
                scrubbing.current = false;
              }}
              onKeyDown={(event) => {
                const audio = audioRef.current;
                if (!audio) return;
                const known = tracks[indexRef.current]?.duration ?? shownDuration;
                const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : known;
                let next = audio.currentTime;
                if (event.key === "ArrowRight") next = Math.min(dur, audio.currentTime + 5);
                else if (event.key === "ArrowLeft") next = Math.max(0, audio.currentTime - 5);
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = dur;
                else return;
                event.preventDefault();
                audio.currentTime = next;
                setCurrent(next);
              }}
            >
              <span className="scrub-track">
                <span className="scrub-fill" style={{ width: `${progress}%` }} />
                <span className="scrub-thumb" style={{ left: `${progress}%` }} />
              </span>
            </div>
          </div>
        </div>

        <div className="volume">
          <button
            type="button"
            className="mute"
            aria-pressed={muted}
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={() => setMuted((value) => !value)}
          >
            {muted || volume === 0 ? <IconVolumeMuted /> : <IconVolume />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            aria-label="Volume"
            style={volumeStyle}
            onChange={(event) => {
              const value = Number(event.target.value);
              setVolume(value);
              setMuted(value === 0);
            }}
          />
        </div>
        {error ? (
          <p className="player-error" role="alert">
            {error}
          </p>
        ) : null}
        <p className="sr-only" aria-live="polite">
          {playing ? `Playing ${track.title}` : `${track.title} is paused`}
        </p>
      </div>
    </div>
  );
}
