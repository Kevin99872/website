import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { PLAYABLE_TRACKS } from '../data/lofiTracks'

// Music is streamed through the official YouTube IFrame API — nothing is
// downloaded or ripped from YouTube. Edit src/data/lofiTracks.ts to change
// the rotation.
declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void
    YT?: any
  }
}

const YT_PLAYING = 1
const YT_ENDED = 0
const YT_BUFFERING = 3
const VOLUME = 35

export default function MusicPlayer() {
  const { t } = useLanguage()
  const targetRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<any>(null)
  const startedRef = useRef(false)
  const failuresRef = useRef(0)
  // Set when play is pressed before the YouTube player has finished loading.
  const playWhenReadyRef = useRef(false)

  // The YouTube scripts are only fetched once a visitor reaches for the player.
  const [wanted, setWanted] = useState(false)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [buffering, setBuffering] = useState(false)
  const [muted, setMuted] = useState(true)
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)

  const tracks = PLAYABLE_TRACKS
  const current = tracks[index]

  // Move through the rotation; wraps around at both ends. This is the
  // automatic path (track ended / unplayable) and never starts audio on its
  // own — only the buttons below can do that.
  const advance = useCallback(
    (step: number) => {
      setIndex((i) => (i + step + tracks.length) % tracks.length)
    },
    [tracks.length],
  )

  // --- create the (hidden) YouTube player once -----------------------------
  useEffect(() => {
    const first = tracks[0]
    if (!wanted || !first) return

    function createPlayer() {
      if (!targetRef.current || playerRef.current || !window.YT?.Player) return
      playerRef.current = new window.YT.Player(targetRef.current, {
        width: '1',
        height: '1',
        videoId: first.videoId,
        playerVars: {
          autoplay: 0,
          mute: 1, // stays silent until the visitor presses play
          controls: 0,
          disablekb: 1,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => setReady(true),
          onStateChange: (e: any) => {
            setPlaying(e.data === YT_PLAYING)
            setBuffering(e.data === YT_BUFFERING)
            if (e.data === YT_PLAYING) failuresRef.current = 0
            // A finite video finished — roll on to the next link.
            if (e.data === YT_ENDED) advance(1)
          },
          onError: () => {
            // Unavailable / region-blocked / embedding disabled: skip it, but
            // give up after one full lap so we never spin forever.
            failuresRef.current += 1
            if (failuresRef.current < tracks.length) advance(1)
          },
        },
      })
    }

    if (window.YT?.Player) {
      createPlayer()
    } else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src*="youtube.com/iframe_api"]',
      )
      if (!existing) {
        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        document.head.appendChild(tag)
      }
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        prev?.()
        createPlayer()
      }
    }
  }, [advance, tracks, wanted])

  // Never let the spinner outlive the load it was showing (e.g. the browser
  // refused playback and YouTube reports no further state change).
  useEffect(() => {
    if (!buffering) return
    const id = window.setTimeout(() => setBuffering(false), 8000)
    return () => window.clearTimeout(id)
  }, [buffering])

  const unmuteAndPlay = (p: any) => {
    p.unMute()
    p.setVolume(VOLUME)
    setMuted(false)
  }

  // The first click is the user gesture browsers require for audio, so that
  // is where the player gets un-muted.
  const markStarted = (p: any) => {
    if (startedRef.current) return
    startedRef.current = true
    unmuteAndPlay(p)
  }

  // --- keep the player in sync with the selected track ---------------------
  useEffect(() => {
    const p = playerRef.current
    if (!p || !ready || !current) return
    if (startedRef.current) {
      p.loadVideoById(current.videoId)
      p.playVideo()
    } else if (playWhenReadyRef.current) {
      playWhenReadyRef.current = false
      markStarted(p)
      p.loadVideoById(current.videoId)
      p.playVideo()
    } else {
      p.cueVideoById(current.videoId)
    }
  }, [index, ready, current])

  const requestPlay = () => {
    playWhenReadyRef.current = true
    setWanted(true)
    setBuffering(true)
  }

  const togglePlay = () => {
    const p = playerRef.current
    if (!p || !ready) {
      requestPlay()
      return
    }
    if (playing) {
      p.pauseVideo()
      return
    }
    markStarted(p)
    setBuffering(true)
    p.playVideo()
  }

  // Prev / next buttons: a click counts as the gesture, so the new track plays.
  const jump = (step: number) => {
    const p = playerRef.current
    if (p && ready) {
      markStarted(p)
      setBuffering(true)
    } else {
      requestPlay()
    }
    advance(step)
  }

  const toggleMute = () => {
    const p = playerRef.current
    if (!p) return
    if (muted) {
      unmuteAndPlay(p)
    } else {
      p.mute()
      setMuted(true)
    }
  }

  const select = (i: number) => {
    const p = playerRef.current
    if (p && ready) {
      markStarted(p)
      setBuffering(true)
    } else {
      requestPlay()
    }
    failuresRef.current = 0
    setIndex(i)
  }

  if (!current) return null

  // On phones, keep the idle player small so it covers less of the page.
  const extra = playing || buffering || open ? 'grid' : 'hidden sm:grid'

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2"
      onPointerEnter={() => setWanted(true)}
      onFocus={() => setWanted(true)}
    >
      {/* Hidden audio source — kept at 1px so YouTube still treats it as visible. */}
      <div className="pointer-events-none fixed bottom-0 left-0 h-px w-px overflow-hidden opacity-[0.01]">
        <div ref={targetRef} />
      </div>

      {open && (
        <div className="w-64 rounded-md border border-border bg-surface p-2 shadow-lg">
          <p className="px-1 pb-2 text-xs font-semibold tracking-wide text-text-muted">
            {t.music.playlist}
          </p>
          <ul className="flex flex-col gap-1">
            {tracks.map((track, i) => (
              <li key={`${track.videoId}-${i}`}>
                <button
                  onClick={() => select(i)}
                  title={track.title}
                  className={`w-full truncate rounded px-3 py-2 text-left text-xs transition-colors ${
                    i === index
                      ? 'bg-sakura-500/15 font-semibold text-sakura-600'
                      : 'text-text-muted hover:bg-sakura-50 hover:text-sakura-600'
                  }`}
                >
                  {i === index && playing ? '♪ ' : ''}
                  {track.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div
        className={`flex items-center gap-0.5 rounded-md border bg-surface p-1 shadow-md ${
          playing ? 'border-sakura-300' : 'border-border'
        }`}
      >
        <button
          onClick={() => jump(-1)}
          aria-label={t.music.prev}
          className={`${extra} h-8 w-8 place-items-center rounded text-text-muted transition-colors hover:text-sakura-600 disabled:opacity-50`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
            <path d="M7 6h2v12H7zM20 6v12L11 12z" />
          </svg>
        </button>

        <button
          onClick={togglePlay}
          aria-label={playing ? t.music.pause : t.music.play}
          title={buffering ? t.music.loading : `${t.music.title} — ${current.title}`}
          className="group relative grid h-8 w-8 place-items-center rounded bg-sakura-600 text-surface transition-colors hover:bg-sakura-700 disabled:opacity-50"
        >
          {buffering ? (
            // Loading the next stream.
            <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5 animate-spin">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.3" />
              <path
                d="M21 12a9 9 0 0 0-9-9"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          ) : playing ? (
            <>
              {/* Dancing equaliser at rest, pause icon once you aim at it. */}
              <span className="flex h-4 items-end gap-[3px] transition-all duration-200 group-hover:scale-0 group-hover:opacity-0">
                <span className="music-bar h-3" />
                <span className="music-bar h-4" style={{ animationDelay: '0.25s' }} />
                <span className="music-bar h-2.5" style={{ animationDelay: '0.5s' }} />
                <span className="music-bar h-3.5" style={{ animationDelay: '0.75s' }} />
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="absolute h-4 w-4 scale-0 opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100"
              >
                <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
              </svg>
            </>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4 translate-x-px transition-transform duration-200 group-hover:scale-110"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <button
          onClick={() => jump(1)}
          aria-label={t.music.next}
          className={`${extra} h-8 w-8 place-items-center rounded text-text-muted transition-colors hover:text-sakura-600 disabled:opacity-50`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
            <path d="M15 6h2v12h-2zM4 6v12l9-6z" />
          </svg>
        </button>

        <button
          onClick={toggleMute}
          disabled={!ready}
          aria-label={muted ? t.music.unmute : t.music.mute}
          className={`${extra} h-8 w-8 place-items-center rounded text-text-muted transition-colors hover:text-sakura-600 disabled:opacity-50`}
        >
          {muted ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H3v6h3l5 4V5ZM16 9l5 6M21 9l-5 6" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H3v6h3l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M18 6a9 9 0 0 1 0 12" />
            </svg>
          )}
        </button>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={t.music.playlist}
          aria-expanded={open}
          className={`grid h-8 w-8 place-items-center rounded transition-colors ${
            open ? 'text-sakura-600' : 'text-text-muted hover:text-sakura-600'
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <path strokeLinecap="round" d="M4 7h11M4 12h11M4 17h7" />
            <circle cx="18" cy="16" r="2.5" />
            <path strokeLinecap="round" d="M20.5 16V8l1.5 1" />
          </svg>
        </button>
      </div>
    </div>
  )
}
