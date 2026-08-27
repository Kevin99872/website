// ---------------------------------------------------------------------------
// 想換音樂？只要改這份清單就好（Want different music? Edit this list only.）
//
// 直接貼上 YouTube 連結即可，支援下列格式：
//   https://www.youtube.com/watch?v=VIDEO_ID
//   https://youtu.be/VIDEO_ID
//   https://www.youtube.com/live/VIDEO_ID
// 播放器會依照這裡的順序輪播；一首播完（或按下一首）就換下一首，最後一首會回到第一首。
// ---------------------------------------------------------------------------

export interface LofiTrack {
  /** Shown in the mini playlist panel. */
  title: string
  /** Any normal YouTube URL — the id is parsed out at runtime. */
  url: string
}

export const LOFI_TRACKS: LofiTrack[] = [
  {
    title: 'Study',
    url: 'https://www.youtube.com/watch?v=zMlH7RH6psw&list=RDzMlH7RH6psw&start_radio=1&t=412s',
  },
  {
    title: 'no more thinking tonight... (minecraft music w/ soft rain) ',
    url: 'https://www.youtube.com/watch?v=yJ6Lbsmb1lY&list=RDyJ6Lbsmb1lY&start_radio=1&t=6193s',
  },
  {
    title: 'Scatterbrain',
    url: 'https://www.youtube.com/watch?v=yJ6Lbsmb1lY&list=RDyJ6Lbsmb1lY&start_radio=1&t=6193s',
  },
  {
    title: 'Mittsies - Vitality (VIP Edit) / 1시간',
    url: 'https://www.youtube.com/watch?v=QiYoh61pwuc&list=RDQiYoh61pwuc&start_radio=1',
  },
]

/**
 * Pull the 11-character video id out of a YouTube URL.
 * Returns null for anything we can't parse, so a typo in the list above
 * simply gets skipped instead of breaking the player.
 */
export function youtubeId(url: string): string | null {
  const patterns = [
    /[?&]v=([A-Za-z0-9_-]{11})/,
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/(?:embed|live|shorts)\/([A-Za-z0-9_-]{11})/,
  ]
  for (const re of patterns) {
    const m = url.match(re)
    if (m) return m[1]
  }
  return /^[A-Za-z0-9_-]{11}$/.test(url) ? url : null
}

/** Tracks that actually resolved to a playable video id. */
export const PLAYABLE_TRACKS = LOFI_TRACKS.map((track) => ({
  ...track,
  videoId: youtubeId(track.url),
})).filter((track): track is LofiTrack & { videoId: string } => track.videoId !== null)
