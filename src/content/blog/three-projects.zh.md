---
title: 三個作品，各自有了自己的網站
date: 2026-12-27
summary: KTISV、EZCS 與 EZmcp-Server 分別在做什麼，以及可以從哪裡開始用。
---

KTISV、EZCS 和 EZmcp-Server 現在都有自己的子網域了。這篇簡單介紹它們各自解決什麼問題，三個專案的原始碼都公開在 GitHub。

## KTISV：在 Discord 上唱歌

[kvist.kevinkai.dev](https://kvist.kevinkai.dev/)

KTISV 會取得 YouTube 上的歌、剝掉人聲，再和你的麥克風混在一起。混好的聲音分成兩路：一路到你的耳機，一路到虛擬音效卡，所以 Discord 那頭聽到的和你耳機裡的是同一份混音。

人聲分離有兩種做法。即時模式不用模型，可以邊播邊調；離線模式用 Demucs 或 RoFormer 模型處理整首歌，品質比較好，處理過的歌會留下快取。

目前主要在 Windows 10 和 11 上開發與測試。

## EZCS：離線練習程式證照

[ezcs.kevinkai.dev](https://ezcs.kevinkai.dev/)

EZCS 是準備 TQC+、CPE、APCS 和技術士考試用的練習平台。題庫存在自己的電腦裡，沒有網路也能練。寫完程式可以直接執行，系統會比對實際輸出和預期輸出。

卡住的時候可以問內建的 AI 助教。它能接本機的 Ollama 模型，也能接 OpenAI 或 Claude。

## EZmcp-Server：裝好 MCP 伺服器

[mcp.kevinkai.dev](https://mcp.kevinkai.dev/)

想讓本機的語言模型用上 MCP 工具，通常要自己裝執行環境、挑模型、改設定檔。EZmcp-Server 會偵測環境與顯卡記憶體，建議放得下的模型，再把 MCP 伺服器寫進 Claude Desktop、Cursor 等用戶端的設定。寫入之前會先備份原本的檔案。

它有桌面版，也有終端機版。

## 回報問題

遇到問題或有想要的功能，歡迎到各專案的 GitHub 開 issue。
