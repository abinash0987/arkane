# Arkane — Raw Material Management System

Desktop app (Electron + React + Vite) for tracking aluminium-scrap raw material and
calculating recovery. Version 2.0.0.

> **Note on provenance:** this project was **reconstructed from the packaged
> `Arkane Setup 2.0.0.exe`** after the original source was lost in a disk crash.
> - `electron/main.js` and `electron/preload.js` are the **original, unmodified** source
>   recovered from the app's `app.asar`.
> - The React frontend in `src/` was **rebuilt from the shipped (minified) production
>   bundle**. Component logic and all calculations are behavior-preserving, but variable
>   naming and file/component structure are a best-effort reconstruction, not the exact
>   originals. TypeScript types (if the original used any) were not recoverable — the
>   frontend is plain JSX.

## Requirements

- Node.js 18+ (tested on Node 24)
- Windows (the build target is NSIS / Windows; main-process code is cross-platform)

## Getting started

```bash
npm install          # install dependencies
npm run dev          # start Vite + Electron in dev mode (hot reload)
```

`npm run dev` runs the Vite dev server on http://localhost:5173 and launches Electron
pointed at it (`VITE_DEV_SERVER_URL`). DevTools open automatically in dev.

## Build a distributable

```bash
npm run build        # Vite build → dist/
npm run dist:win     # build + package a Windows NSIS installer → release/
```

`electron-builder` config lives in the `build` field of `package.json`.

## Project structure

```
arkane-dev/
├─ electron/
│  ├─ main.js         # Electron main process (ORIGINAL recovered source)
│  └─ preload.js      # contextBridge → window.electronAPI (ORIGINAL recovered source)
├─ public/            # logo.svg, icon.svg, icon.ico
├─ src/
│  ├─ main.jsx        # React entry
│  ├─ App.jsx         # HashRouter + route table
│  ├─ api.js          # thin wrapper over window.electronAPI (optional convenience)
│  ├─ index.css       # app styles (recovered from the production CSS bundle)
│  ├─ components/
│  │  └─ Breadcrumb.jsx
│  └─ pages/
│     ├─ Home.jsx
│     ├─ QuickEntry127.jsx / QuickEntry114.jsx
│     ├─ FullEntry114.jsx / FullEntry127.jsx
│     ├─ CaptiveProduction750mt.jsx / CaptiveProduction1100mt.jsx
│     ├─ FinalRejectionQC.jsx
│     ├─ FinalProduction.jsx
│     ├─ CategoryManager.jsx
│     ├─ Records.jsx
│     ├─ Settings.jsx
│     ├─ ViewRecord.jsx
│     └─ Backup.jsx
├─ index.html
├─ vite.config.js
└─ package.json
```

## How data is stored

The main process persists everything as JSON on disk (no external DB). Storage root is
`Documents/ArkaneData` (falls back to userData / APPDATA if unavailable). Records are
split into per-category folders, each with a `records.json`, plus a top-level
`records.json` (kept for backward compatibility) and `settings.json`.

Categories: `quick-entry-127`, `quick-entry-114`, `full-entry-114`, `full-entry-127`,
`captive-production-750mt`, `captive-production-1100mt`, `final-rejection-qc`,
`final-production-entry`.

## IPC surface (electron/preload.js → window.electronAPI)

Records: `saveRecord`, `loadRecords`, `loadRecordsByCategory`, `deleteRecord`,
`updateRecord`. Categories: `getCategories`. Settings: `getSettings`, `saveSettings`,
`updateBatchInfo` (password-protected). Export: `exportToCSV`, `exportToExcel`.
Utilities: `getDataDirectory`, `copyToClipboard`, `createCategoryDirectories`.
Backup: `selectBackupDirectory`, `createBackup`, `restoreBackup`, `scanAvailableBackups`,
`deleteBackup`.

Default admin/delete password: `admin123` (stored in `settings.json` as `deletePassword`).
```
```
