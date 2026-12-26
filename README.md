# kevinkai.dev

個人網站與部落格，使用 React、TypeScript、Tailwind CSS 與 Vite。推送到 `main` 後，GitHub Actions 會部署到 Cloudflare Workers。

```bash
npm install
npm run dev        # http://localhost:5173/website/
npm run build:cf   # 產生 kevinkai.dev 用的 dist/
npm run lint
```

## 新增部落格文章

在 `src/content/blog/` 新增 `<網址代號>.zh.md`，英文版另存為 `<網址代號>.en.md`（可省略，沒有翻譯時會顯示現有的語言）。代號只能用小寫英文、數字與 `-`。

```md
---
title: 文章標題
date: 2026-12-27
summary: 列表與分享預覽會顯示的一句話
draft: true
---

內文使用 Markdown。
```

`draft: true` 的文章只會出現在 `npm run dev`；要發布時刪掉這一行。

## 修改內容

| 要改什麼 | 位置 |
| --- | --- |
| 作品集最前面的三個作品 | `src/data/featuredWorks.ts`，截圖在 `public/images/work/` |
| 其他 GitHub 專案的中英文說明 | `src/data/repoOverrides.ts` |
| 網站文案 | `src/i18n/translations.ts` |
| 背景音樂 | `src/data/lofiTracks.ts` |
| 首頁主圖原檔 | `originals/hero-bg.png` |
