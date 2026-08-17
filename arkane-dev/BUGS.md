# Arkane 2.0.1 — End-to-End Test & Bug Report

> **Status:** findings only. **No fixes have been applied.** Each item cites the exact
> file/line, a concrete repro, severity, and a proposed (un-implemented) fix so you can
> verify manually and decide what to schedule.

## What was tested & how
- **Production build** — `npm run build` → 60 modules, **0 errors** (passes).
- **Packaged app boot** — `release/win-unpacked/Arkane.exe` runs ~12s with **no crash**;
  main process initializes storage, window opens, React mounts, IPC round-trips to disk.
- **Static end-to-end trace** — every one of the 14 pages, the Breadcrumb, `App.jsx`
  routing, `electron/main.js` (all IPC handlers) and `preload.js` were traced by data flow
  and **cross-checked against the original shipped bundle**
  (`recovered-source/dist/assets/index-CUKREwtw.beautified.js`) to separate
  *reconstruction defects* from *original bugs*.

## Key result
The reconstruction is **faithful**: every calculation formula, constant, `toFixed`
precision and category string matches the original bundle exactly. **Almost every bug below
is pre-existing in the original 2.0.0 app** — not introduced by the rebuild.
Tags: **[ORIG]** = shipped in the original too · **[RECON]** = introduced by reconstruction
(none of the functional bugs found are RECON).

> ⚠️ Limitation: interactive GUI click-through could not be automated. Findings come from
> code-level tracing + build/boot verification. A manual UI pass is recommended to confirm
> the user-visible symptoms.

---

## CRITICAL — data loss

### C1. Backups silently skip Final Production & custom Categories  `[ORIG]`
- **Where:** `electron/main.js:865` (`create-backup` category array — 7 entries)
- **Bug:** The backup loop omits `final-production-entry` and `category-management`, so
  final-production records and all user-created categories are **never copied into a backup**.
- **Repro:** Create a final-production entry and a custom category → Create Backup → the
  backup folder has no `final-production-entry/` or `category-management/` subfolder.
- **Proposed fix:** Add both names to the array (ideally one shared `CATEGORIES` constant used everywhere).

### C2. Restore silently skips those same two stores  `[ORIG]`
- **Where:** `electron/main.js:972` (`restore-backup` category array)
- **Bug:** Even a backup that contained them would not restore them; those stores are
  effectively outside the backup/restore feature entirely (compounds C1).
- **Proposed fix:** Add both names to the array.

---

## HIGH — broken user-facing behavior

### H1. Settings → "💾 Backup Manager" button opens a blank screen  `[ORIG]`  ✅verified
- **Where:** `src/pages/Settings.jsx:381` → `navigate('/backup-manager')`
- **Bug:** No such route. `App.jsx` registers `/backup`. There is no catch-all route, so
  React Router renders nothing → blank page.
- **Repro:** Settings → click "Backup Manager" → blank screen.
- **Proposed fix:** `navigate('/backup')`.

### H2. Breadcrumb back-button / "Records Manager" crumb open a blank screen  `[ORIG]`  ✅verified
- **Where:** `src/components/Breadcrumb.jsx` — `/records-manager` in the switch case (~24-28),
  `handleBack` (~47) and trail buttons (~79-84). Route is `/records` in `App.jsx`.
- **Bug:** From a record view (`/view-record/:id`), "← Back to Records" and the "Records
  Manager" crumb navigate to `/records-manager` (no route) → blank screen.
- **Repro:** Open any record → click "← Back to Records" → blank screen.
- **Proposed fix:** Change the three `/records-manager` references to `/records` (or add a redirect route).

### H3. ViewRecord "Copy Details" is broken and lies about success  `[ORIG]`  ✅verified
- **Where:** `src/pages/ViewRecord.jsx:567` uses `navigator.clipboard.writeText(...)`
- **Bug:** Under packaged Electron (`file://`, non-secure context) `navigator.clipboard` is
  `undefined` → the call throws; the success toast on line 568 fires regardless. Records.jsx
  correctly uses `window.electronAPI.copyToClipboard`.
- **Repro:** Open a record → "📋 Copy Details" → nothing on clipboard, console TypeError,
  misleading "copied!" toast.
- **Proposed fix:** `await window.electronAPI.copyToClipboard(details)` and gate the toast on `res.success`.

### H4. Blank Slag / Iron Waste produces "NaN" values that get saved  `[ORIG]`
- **Where:** `calculateAluminiumScrap` and `calculateWeightLoss` in all four entry forms —
  QuickEntry127.jsx:185-186/204-215 · QuickEntry114.jsx:180-181/199-210 ·
  FullEntry114.jsx:233-234/252-263 · FullEntry127.jsx:181-182/200-211.
- **Bug:** `parseFloat(formData.slag)` and `parseFloat(formData.ironWaste)` lack the `|| 0`
  guard every other field has. Leave Slag or Iron Waste blank (with logs entered) →
  `aluminiumScrap` and `weightLoss` become `NaN` → `"NaN"` string is saved → Excel/CSV cell
  blank, Home average-recovery skewed.
- **Repro:** Enter log length + count, leave Slag empty → those fields show `NaN` and save.
- **Proposed fix:** Add `|| 0` to the slag/ironWaste reads in both functions (4 files).

### H5. Weight-Loss Recovery is stale and silently reads 0%  `[ORIG]`
- **Where:** recovery effect + dep arrays in the four forms
  (e.g. QuickEntry127.jsx:237-252, dep array 76-89).
- **Bug:** `calculateWeightLossRecovery` reads `formData.weightLoss`, which is written by
  `calculateWeightLoss` earlier in the *same* async effect pass, and `formData.weightLoss` is
  **not** in the dep array — so recovery is always one input-change behind. Combined with H4,
  when weightLoss is `"NaN"` the `|| 0` makes recovery report **0.00%** for a real loss.
- **Repro:** Change any input → Weight-Loss Recovery reflects the previous value; with Slag/Iron blank it locks to 0.00.
- **Proposed fix:** Compute weightLoss as a local value and pass into the recovery calc (don't round-trip through state); or add `formData.weightLoss` to the dep array.

### H6. Top-level `records.json` grows forever and never prunes  `[ORIG]`
- **Where:** written in `save-record` (`main.js:216-225`); never read by any loader; not
  touched by delete/update (`main.js:346`, `392`).
- **Bug:** Every save is duplicated into the top-level file, which is never pruned on
  delete/update. It is only read by `create-backup` to compute `totalRecords`
  (`main.js:906-912`), so the reported backup count is inflated with stale/deleted duplicates.
- **Repro:** Save 3 records, delete all 3 via Records → `Documents/ArkaneData/records.json` still holds all 3; backup count is wrong.
- **Proposed fix:** Stop writing the top-level file (nothing reads it for display) and compute the backup count by summing per-category files; or maintain it on delete/update.

---

## MEDIUM

- **M1. `get-categories` omits `final-production-entry` (& `category-management`)** `[ORIG]` — `main.js:311`. Records category filter/counts miss final production. *Fix:* add to array.
- **M2. delete/update fallback loops omit `final-production-entry` & `category-management`** `[ORIG]` — `main.js:365` / `main.js:420`. Latent (only when no category is passed), but `delete-record` still returns `success:true` when nothing was deleted (`main.js:384`). *Fix:* extend arrays + return real deleted status.
- **M3. 1100MT captive records render as generic batches** `[ORIG]` — ViewRecord.jsx & Records.jsx only branch on `captive-production-750mt`; a 1100MT record shows wrong/empty fields ("Batch: N/A", no press ops). *Fix:* match `captive-production-` prefix (both 750 & 1100).
- **M4. Records "Ø127 / Ø114" type filter never excludes captive/rejection rows** `[ORIG]` — `Records.jsx:141-147` short-circuits `true` for captive/rejection types regardless of the selected filter. *Fix:* gate those clauses on `filterType === 'all'`.
- **M5. 1100MT "Total Weight of log used" shows a piece COUNT, not weight** `[ORIG]` — `CaptiveProduction1100mt.jsx:837` renders `totals.totalInputPieces` (750mt correctly shows `totalInputWeight` + "Kgs"). *Fix:* render `{totals.totalInputWeight} Kgs`.
- **M6. 1100MT `backEndWork.factor` init 0.034 vs 0.027 everywhere else** `[ORIG]` — `CaptiveProduction1100mt.jsx:16` init `0.034`; reset/calc/display all `0.027`. A record saved before first clear stores an inconsistent 0.034. *Fix:* make init/reset/calc/display agree on the intended constant.
- **M7. Unreachable branch in captive log-weight auto-fill** `[ORIG]` — both captive pages (e.g. `CaptiveProduction750mt.jsx:379-388`): the `…&& numberOfLogs` branch is a subset of the prior condition, so length-only batch records auto-fill a single-log figure (missing ×numberOfLogs). *Fix:* reorder most-specific-first or multiply by numberOfLogs.
- **M8. Entry forms allow saving blank/zero records** `[ORIG]` — the VerificationModal only displays; `handleSaveEntry` has no validation (4 forms). *Fix:* require `totalAlLogsWeight > 0` and non-empty batch number before save.
- **M9. Duplicate batch numbers possible** `[ORIG]` — Quick forms number from a category-scoped query while Full forms number from all-records-by-diameter, and both emit the same `Ø###/DD/MM/NNN` format; random 3-digit fallback can also collide. *Fix:* source the max sequence from one consistent scope; make fallback `maxSeq+1`.
- **M10. CSV/Excel export turns a numeric `0` into a blank cell** `[ORIG]` — `main.js:505` and `539-557` use `value || ''`. A measured `0` exports blank. *Fix:* use `value ?? ''`.
- **M11. `save-record` lets record data override its own folder/id/timestamp** `[ORIG]` — `main.js:200-205` spreads `...recordData` last, so a `category` field inside the data overrides `targetCategory`. *Fix:* spread data first, then set id/timestamp/category.
- **M12. Permissions-fallback split-brain storage** `[ORIG]` — `recordsFile`/`settingsFile` are bound once (`main.js:28`, `690`); if `ensureDataDirectory` reassigns `dataDir` on EACCES (`main.js:60`), category files move but those two stay on the old path. *Fix:* recompute via getters after any reassignment.
- **M13. One corrupt JSON file breaks the whole Records list** `[ORIG]` — `main.js:251` / `326`: a single bad `records.json` throws inside the loop → `load-records` returns failure → Records page shows nothing. *Fix:* per-file try/catch, skip bad file.
- **M14. (Security) Unsanitized `category` → path traversal** `[ORIG]` — `getCategoryDir` (`main.js:31-33`) joins renderer-supplied `category` into a filesystem path with no validation; `save-record` will `mkdirSync` + write outside `ArkaneData`. First-party today, but unguarded. *Fix:* validate against the allow-list / reject `..` and separators.

---

## LOW / cosmetic

- **L1. Blank breadcrumb title on 3 pages** `[ORIG]` — FinalProduction / FinalRejectionQC / CategoryManager pass `<Breadcrumb items={…}/>`, but Breadcrumb ignores `items` and reads `currentPage` → empty `<h1>` in the top nav bar (each page still has its own header). *Fix:* pass `currentPage="…"` (and/or teach Breadcrumb to accept `items`).
- **L2. Records pagination edge cases** `[ORIG]` — empty result shows "Showing 1-0 of 0 (Page 1 of 0)"; deleting the last row of the last page doesn't clamp `currentPage`. *Fix:* clamp display and `currentPage = Math.max(1, totalPages)`.
- **L3. Records `error` state set but never rendered** `[ORIG]` — dead state (only toast surfaces failures). *Fix:* render a banner or remove.
- **L4. C-drive backup restriction is asymmetric & string-fragile** `[ORIG]` — enforced in select/create backup, not restore; lexical `startsWith('c:')`. *Fix:* normalize path root, apply consistently, or drop.
- **L5. `save-record` default category masks caller mistakes** `[ORIG]` — `main.js:148` defaults to `quick-entry-127`. *Fix:* require an explicit category.

---

## Root-cause clusters (for when fixes ARE scheduled)

Many findings share three roots — fixing the root resolves several at once:
1. **Divergent hard-coded category arrays** (C1, C2, M1, M2, and the earlier dropdown bug):
   replace the ~8 copies in `main.js` with **one shared `CATEGORIES` constant** plus explicit
   handling of `category-management`.
2. **`|| 0` / `?? ''` guards missing** (H4, H5, M10): numeric parsing and export formatting.
3. **Route/path string mismatches** (H1, H2): `/backup-manager`→`/backup`, `/records-manager`→`/records`.

## Suggested fix priority (if/when approved separately)
1. C1, C2 (data-loss on backup/restore) — highest.
2. H1, H2, H3 (dead buttons / broken copy — very visible in a client demo).
3. H4, H5 (NaN / wrong recovery %).
4. M-series correctness (1100MT handling, filters, factor, validation).
5. L-series polish.

## Verification plan for any future fix
- After each change: `npm run build` (must stay 0-error) then boot
  `release/win-unpacked/Arkane.exe` (or `npm run dev`).
- Backup/restore (C1/C2): create a final-production + custom category, back up to a
  non-C: drive, delete data, restore, confirm both stores return.
- Nav (H1/H2): click Settings→Backup Manager and ViewRecord→Back; confirm no blank screen.
- Clipboard (H3): Copy Details → paste elsewhere.
- Calc (H4/H5): enter logs with Slag blank; confirm no `NaN`, recovery updates live.
