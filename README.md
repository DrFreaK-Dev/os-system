# Electron + React + TypeScript

A secure, cross-platform desktop application starter for Windows, macOS, and Linux.

## Requirements

- Node.js 22 or later
- npm 10 or later

## Commands

```bash
npm install
npm run dev          # Start Vite and Electron with hot reload
npm run lint         # Run linting
npm run typecheck    # Validate TypeScript
npm run build        # Create production assets
```

Create distributable installers for the host platform with `npm run dist`, or select a target with `npm run dist:win`, `npm run dist:mac`, or `npm run dist:linux`. Output is written to `release/`.

## Project layout

- `src/` — React renderer process
- `src-electron/main.ts` — Electron main process and window lifecycle
- `src-electron/preload.cts` — secure, typed API bridge to the renderer
- `dist/` and `dist-electron/` — generated production files

The renderer cannot access Node.js directly. Add desktop features through the preload bridge deliberately, validate IPC inputs in the main process, and keep `contextIsolation` enabled.
