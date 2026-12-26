import type { Lang } from '../i18n/translations'

export interface FeaturedWork {
  name: string
  /** File prefix in public/images/work: <image>.<lang>-<640|1280>.webp */
  image: string
  icon: string
  site: string
  repo: string
  platforms: string
  stack: string
  headline: Record<Lang, string>
  description: Record<Lang, string>
}

// Shown first in the portfolio, in this order. The first one gets the large slot.
export const featuredWorks: FeaturedWork[] = [
  {
    name: 'KTISV',
    image: 'ktisv',
    icon: 'ktisv.svg',
    site: 'https://kvist.kevinkai.dev/',
    repo: 'https://github.com/Kevin99872/KTISV',
    platforms: 'Windows 10 / 11',
    stack: 'C#, Avalonia, Python',
    headline: {
      zh: '一邊唱，讓 Discord 聽見完整的混音',
      en: 'Sing along and let Discord hear the full mix',
    },
    description: {
      zh: 'YouTube 人聲分離混音台。剝掉原唱、混進你的麥克風，同時送到耳機和虛擬音效卡。可以升降 key、調 EQ、加回音，也能即時聽見自己的聲音。',
      en: 'A vocal-removing mixer for YouTube songs. It strips the original singer, blends in your microphone, and sends the result to your headphones and a virtual sound card. Change the key, tune the EQ, add echo, and hear yourself live.',
    },
  },
  {
    name: 'EZCS',
    image: 'ezcs',
    icon: 'ezcs.png',
    site: 'https://ezcs.kevinkai.dev/',
    repo: 'https://github.com/Kevin99872/EZCS',
    platforms: 'Windows / Linux / macOS',
    stack: 'C#, Avalonia, SQLite',
    headline: {
      zh: '離線也能練的程式證照題庫',
      en: 'Practice for coding certifications, even offline',
    },
    description: {
      zh: '支援 TQC+、CPE、APCS 與技術士題型。寫完直接執行並比對輸出，卡住時可以問 AI 助教。',
      en: 'Covers TQC+, CPE, APCS and technician exams. Run your code and check its output on the spot, then ask the AI tutor when you get stuck.',
    },
  },
  {
    name: 'EZmcp-Server',
    image: 'ezmcp',
    icon: 'ezmcp.png',
    site: 'https://mcp.kevinkai.dev/',
    repo: 'https://github.com/Kevin99872/EZmcp-Server',
    platforms: 'Windows / Linux / macOS',
    stack: 'C#, Avalonia',
    headline: {
      zh: '幾個步驟裝好 MCP 伺服器與本機模型',
      en: 'Set up MCP servers and local models in a few steps',
    },
    description: {
      zh: '偵測你的環境與顯卡，挑選合適的模型，再把 MCP 伺服器寫進用戶端設定。有桌面版，也有終端機版。',
      en: 'Detects your environment and GPU, picks a model that fits, and writes MCP servers into your client config. Comes as a desktop app and a terminal UI.',
    },
  },
]
