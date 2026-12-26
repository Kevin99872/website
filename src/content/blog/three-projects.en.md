---
title: Three projects, each with its own site
date: 2026-12-27
summary: What KTISV, EZCS and EZmcp-Server do, and where to start with each.
---

KTISV, EZCS and EZmcp-Server now each have their own subdomain. This is a short introduction to the problem each one solves. The source for all three is on GitHub.

## KTISV: singing on Discord

[kvist.kevinkai.dev](https://kvist.kevinkai.dev/)

KTISV takes a song from YouTube, removes the vocals, and mixes in your microphone. The result goes two ways: to your headphones and to a virtual sound card, so people on Discord hear the same mix you do.

There are two ways to remove vocals. Real-time mode needs no model and can be adjusted while the song plays. Offline mode processes the whole song with a Demucs or RoFormer model for better quality, and caches the result.

It is developed and tested mainly on Windows 10 and 11.

## EZCS: practicing for coding certifications offline

[ezcs.kevinkai.dev](https://ezcs.kevinkai.dev/)

EZCS is a practice platform for the TQC+, CPE, APCS and technician exams. Question banks live on your own computer, so you can practice without a connection. Run your code in the app and it compares the actual output with the expected output.

When you get stuck, ask the built-in AI tutor. It works with a local Ollama model, or with OpenAI or Claude.

## EZmcp-Server: getting MCP servers running

[mcp.kevinkai.dev](https://mcp.kevinkai.dev/)

Giving a local language model access to MCP tools usually means installing runtimes, choosing a model and editing config files by hand. EZmcp-Server detects your environment and GPU memory, suggests a model that fits, and writes MCP servers into the config of clients such as Claude Desktop and Cursor. It backs up the original file first.

It comes as a desktop app and a terminal UI.

## Reporting problems

If something breaks or you would like a feature, open an issue on the project's GitHub page.
