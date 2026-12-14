---
appSlug: foliopeek
docType: support
lang: en
title: FolioPeek — Support & User Guide
description: Contact channels, getting started, My notes, live-preview printing, Pro features, and keyboard shortcuts for FolioPeek.
lastUpdated: "2026-12-14"
---

## Contact

FolioPeek is built by an independent developer; I read every message and reply as quickly as I can. Inside the app, *Help → Help and report a problem* opens the login-free [help and support page](https://github.com/umitkrkmz/FolioPeek/blob/main/SUPPORT.md).

| Topic | Where |
|---|---|
| Questions, problems, ideas, purchases | Email: [zeynelumitkorkmaz@gmail.com](mailto:zeynelumitkorkmaz@gmail.com?subject=FolioPeek) |
| Public issue reports | [github.com/umitkrkmz/FolioPeek/issues](https://github.com/umitkrkmz/FolioPeek/issues) |
| Security disclosures | Please report privately by email rather than opening a public issue |

When writing, it helps to include your Windows version, FolioPeek version (*Settings → About*), what you did, what happened, and a screenshot if helpful. To view technical error details, use **Open log** in the *Settings → General → Error log* row. **Please do not attach personal PDF documents.**

## Getting started & reading

* **Opening PDFs:** Use *File → Open PDF…* (`Ctrl + O`), the **Open PDF** button on the home screen, or drag and drop onto the window. Each document opens in its own tab (`Ctrl + W` closes it).
* **Feature & Command Search (`Ctrl + K` / `Alt + Q`):** Type what you want to do in the menu bar search box (e.g. `"compress"`, `"redact"`, `"stamp"`), type a page number to jump straight there, or search active PDF bookmarks, open tabs, recent files, and *Settings*.
* **Built-in Offline User Guide (`F1`) & 3-Step Tour:** Press `F1` (or *Help → User guide*) anytime for the searchable 6-category offline guide, or replay the 3-step spotlight tour from *Help → App tour (3 steps)* or *Settings → General → App tour*.
* **Saving:** `Ctrl + S` saves to the same file, `Ctrl + Shift + S` saves a new copy. A `*` prefix on the tab title marks unsaved changes.
* **Reading modes:** Switch between **Original**, **Dark**, and **Sepia** from the status bar or *View → Reading mode*. The mode affects screen display only.
* **Page layout, Full Screen, and Split View:** Enable facing pages via *View → Page layout → Two pages side by side*, use **Show cover page alone** to give the first page its own row, or turn on **Adjust pages per row automatically**. Use `Ctrl + 0` for actual size (100%), `Ctrl + 9` for Fit Page, `F11` for Full Screen (`Esc` or move to the top edge to exit), and `Ctrl + Shift + + / -` for temporary view rotation without modifying the file. *View → Split view* lets you scroll two sections of the same PDF independently (horizontal or vertical).
* **Bookmark editor:** Open *View → Bookmarks* to show the Bookmarks tab even on PDFs that have no outline yet; use **Add current page…**, `⋯`, or right-click to add child headings, rename, point to the current page, move up/down, indent/outdent, or delete (`Ctrl + Z / Y` undo/redo)—included free.
* **Searching, folder search, and reordering tabs:** Press `Ctrl + F` to search this document or all open PDFs, or press `Ctrl + Shift + F` (*Edit → Search in folder…*) to search PDF text and comments offline across a folder and its subfolders (clicking a result opens the PDF in a tab and flashes the hit). Jump to matches with the arrows in Find, the result list, Down / Up arrows, or `F3` / `Shift + F3` (`Esc` closes Find). Drag open PDF tabs left or right with the left mouse button to reorder them like browser tabs.
* **Read aloud:** Choose *Page → Read this page aloud*, or right-click a selection and choose **Read selected text aloud**. The current word is highlighted on the page; use the playback bar to pause, resume, stop, or adjust speed and volume. Choose and preview installed Windows voices under *Settings → Reading → Read aloud*.
* **Links in PDFs and live internal link preview:** Hover over an internal link (`/GoTo`, `/Dest`) to preview the target section locally (hold `Alt` for instant preview; toggleable under *Settings → Reading → Internal link preview*). Web links never trigger previews; their confirmation dialog shows the domain and full copyable address, and simple email links show the recipient (**Open in browser** or **Open email app**; *Settings → Reading → Ask before opening web links*).
* **Searching the web:** Right-click selected text → *Search Bing for "…"* (pick Bing, Google, or DuckDuckGo under *Settings → Reading → Web search*; up to the first 200 characters). The search opens in your default browser; FolioPeek itself still never goes online.

## Notes, My notes, signing, and Pro

* **Notes, review shapes, stamps, pen, and eraser:** Use **Note and comment** on the toolbar to open **All comments (`F6`)** or add a PDF comment, **styled text note** (font size, text/fill/border colours), **review shapes** (rectangle, ellipse, line, arrow), **callouts**, **preset & dated rubber stamps** (*Approved, Draft, Confidential, Reviewed, Copy* with independent date/time/author toggles and custom subtitle), or text insertion suggestions, alongside **Highlight**, **Freehand ink**, **Eraser**, and **Copy region to clipboard**. Selecting text displays a floating selection bar above the text (also available via right-click) to **Highlight**, **Underline**, **Strikethrough**, **Highlight with comment**, or **Copy** in one click. With **Freehand ink**, pick a colour above the page and open **Thickness and tip** to set the slider and choose a round or flat tip. With **Eraser** next to the pen, **Whole stroke** removes a stroke you touch while **Area** mode erases the region covered by your chosen eraser size—including FolioPeek ink saved and reopened later. `Ctrl + Z` undoes one erase gesture at a time, **Redo** (`Ctrl + Y`) appears in the drawing toolbar whenever an edit can be reapplied, and saving clears the edit history. Notes are saved as PDF annotations (which annotations appear depends on the reader); right-click a **highlight or text markup** for **Add / Edit comment**, **Appearance**, **Save to my notes**, or delete, and right-click a freehand stroke to delete it (`Ctrl + Z` brings it back).
* **PDF comments, review panel (`F6`), and attachments:** Open the **Comments side panel (`F6`)** from the top-right comments button, *View → Comments panel*, or `F6` to list every comment, commented highlight, underline, strikethrough, squiggly markup, shape/ink/stamp comment (including those created in Adobe Acrobat Reader and other viewers), proofreading suggestion, and page attachment grouped by page. Search text and replies, filter by kind/status or author, sort by page, date, author, or kind, single-click a card to jump and glow on the page, or double-click to open. **Hover** over any comment icon, commented highlight, proofreading mark, or attachment on the page to preview author, date, text, and reply count instantly. Read, add, or delete threaded replies and assign a review status (**Completed**, **Accepted**, **Rejected**, or **Cancelled**) from the comment dialog or `F6` panel; use the panel header buttons to **copy** or **export** all comments, quoted passages, statuses, and replies as clean Markdown (`.md`) or plain text (`.txt`). Use **Add PDF comment** to place an icon (edit, drag within the page, right-click → **Appearance**), **Add text note** for a visible text box (**Fit to text** and **Tinted background**), and right-click → **Replace selected text** / **Insert text** for non-destructive proofreading suggestions. Right-click a point and choose **Attach file to page** to embed a local file; document-level embedded files (`/EmbeddedFiles`) and page attachments appear together in the left sidebar’s **Attachments** tab, where you can extract (**Save as…**), add (*File → Add document attachment…*), or remove them. Right-click any comment, note, markup, suggestion, or attachment to delete it (deleting a replacement suggestion also removes its strikeout; use `Ctrl + Z` / `Ctrl + Y` before saving; delete options only appear when the document and annotation allow deletion).
* **Personal Digital Signature / Integrity Seal (PAdES) & Offline Verification:** Open *Sign → Digital signature / Integrity seal…* to generate a personal `.pfx` digital ID (RSA-2048/SHA-256), load an existing `.pfx`/`.p12`, or pick a certificate from the Windows Personal store to save an invisible or visible signed copy (passwords are never stored; provides a cryptographic integrity seal, not a legally qualified e-signature). Embedded PAdES and sidecar `.pdf.p7s` signatures verify automatically; use *File → Verify with external signature…* or drag `.p7s`/`.imz`/`.p7m`/`.eyp` packages onto the window to inspect signers, counter-signers, embedded RFC 3161 timestamps, and package attachments strictly offline.
* **My notes (`Ctrl + Shift + N`):** Collects quotes from your PDFs with their file path and page number in one local notebook (adding quotes is Pro; reading, opening, deleting, and exporting saved notes are always free). Open from *Tools → My notes* or the **My notes** home card—notes are grouped by document, searchable, support personal comments, jump back and glow on the page with **Go to page**, and export to Markdown (`.md`) or TXT (`.txt`). Notes stay on this PC only and are removed if FolioPeek is uninstalled; export them to keep or move to another PC.
* **Fill, sign, and vector Flatten Copy:** Form-enabled PDFs support text boxes, checkboxes, radio buttons, dropdowns (**ComboBox**), and list boxes (**ListBox**) directly on the page. Use the **Sign** menu to draw, type, or import a signature or **initials**, place quick Fill-and-Sign marks (`✓`, `✕`, `•`, `○`), **Add today’s date**, or **Add text…**. By default, signatures are not stored on disk (*Use last signature* stays in memory until exit); if you opt in by checking *"Save on this PC (encrypted)"*, signatures are encrypted locally with Windows DPAPI in the *Saved* tab and can be deleted anytime from the Sign dialog or *Settings → Notes → Saved signatures*. Use **Flatten copy for sharing** (*File → Flatten copy for sharing…*) to bake interactive form fields, highlights, drawings, shapes, text boxes, and stamps into page content as vectors while keeping text searchable and preserving links and bookmarks (with optional sticky comment/reply removal; your original file stays untouched).
* **Merge board, `.folioboard` projects, and page editing:** Each PDF appears as a deck; drag pages across decks, wire decks to the **Result** card, and organize them with **Tidy up** and the **Output order** panel (bookmarks, internal links, form fields, and annotations are preserved). Use the **Project ▾** menu to save your board as a local `.folioboard` project and resume via *File → Open board project…* or drag-and-drop (moved source PDFs relink in one click; passwords are never saved). Under the *Page* menu and sidebar thumbnails, use **Insert blank page…** (with `Ctrl + Z / Y`), **Crop pages…** (interactive lossless `CropBox` with one-click reset), and **Split PDF…** (every *N* pages, by top-level bookmarks, or custom ranges); hold `Ctrl` or `Shift` to drag single or multi-selected thumbnails straight onto your Desktop, a folder, email, or chat apps as a clean PDF.
* **Images to PDF:** Use *File → Images to PDF…* to create a PDF from PNG, JPEG, and BMP images. When a Windows text recognition language is installed, **Make text selectable and searchable** is enabled by default so you can select, copy (`Ctrl + C`), and search (`Ctrl + F`) text directly on the image.
* **Pro tools (one-time):** **Compare PDF versions (*PDF Diff · Beta*)** (*Tools → Compare PDF versions…*) compares two PDF revisions with smart page alignment in **Side-by-Side** or **Onion Skin** overlay modes, filtering changes by whole document or current page; **Batch workflow** (*Tools → Batch workflow…*) processes multiple PDFs sequentially with metadata cleanup, watermarks, continuous Bates numbering, AES passwords, compression, vector flattening, or OCR without modifying original files; **Delivery package… (Merge Board)** exports linked decks with 3 cover templates, custom logo & `#RRGGBB` accent colour, live cover preview, clickable `/GoTo` Table of Contents with 1st-level source bookmark sub-headings, and low-ink **Eco Print** mode; use **Redact** to mark areas or right-click selected text → **Redact selected text** (outside text stays searchable and links remain clickable); **Privacy X-Ray…** scans a PDF 100% locally before sharing to detect selectable text hidden under solid dark boxes (fake redactions), embedded JavaScript/auto-actions, hidden metadata/XMP/`/PieceInfo`, document & page attachments, sticky comments, and editable form/annotation layers, then creates a verified **clean delivery copy** in one click (automated scanning is a pre-send aid—always review sensitive documents before sharing); offline text recognition (OCR) offers *Copy this page’s text*, *Recognise text in an area* (draw a box and choose **Copy text** or **Save to my notes**), and *Make a scanned PDF searchable…* to add an invisible, selectable text layer while keeping page appearance intact (see installed languages under *Settings → Text recognition*); **Compress PDF…** offers **Preserve quality**, **Balanced**, **Smallest file**, and **Fit to portal size (target MB)** (`1/2/5/10 MB` or custom, optional **Lossless only**, and one-click **`Split to fit …`** when a single file cannot fit; digitally signed PDFs are skipped to preserve their signatures); **Watermark, page numbers & Bates** adds watermarks, page numbers, sequential **Bates numbering** (prefix, start number, zero-padded digits, suffix, custom ranges), and headers/footers with a click-to-enlarge live preview; My notes quote notebook, AES-128 password protection, and metadata editing/clearing.

## Printing

*File → Print…* (`Ctrl + P`) opens FolioPeek’s free print window with a live preview on the left and controls on the right—what you see in the preview is what lands on paper.

* **Preview & printer status:** Scroll through sheets with the mouse wheel, zoom with `Ctrl + wheel`, and view two sheets side by side when they fit. A status dot reports whether Windows sees the printer as ready (green), offline/paused (yellow), or needing attention (red).
* **Pages & orientation:** Print all pages, *this page* (tracking the preview), sidebar selections, or a custom range (`1-3, 5, 8-`). *Automatic* orientation lays each page out in its natural direction.
* **Two-sided & more settings:** Choose *Like a book* or *Like a calendar* for duplex printing, paper size/type, print quality, 1–2–4–6–9 pages per sheet, actual size / fit to paper / custom scale, margins, annotations, reverse order, and paper-only date/time stamps.
* **Per-printer memory:** Settings are remembered separately for each printer. Use `Ctrl + Shift + P` anytime to open the standard Windows print dialog.

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + O` | Open PDF |
| `Ctrl + S` / `Ctrl + Shift + S` | Save / Save as |
| `Ctrl + P` | Print (with live preview) |
| `Ctrl + Shift + P` | Print with the Windows dialog |
| `Ctrl + D` | Document properties |
| `Ctrl + Shift + N` | My notes |
| `Ctrl + W` | Close tab |
| `Ctrl + Z` / `Ctrl + Y` | Undo / Redo |
| `Ctrl + F`, `F3` / `Shift + F3` | Find, next / previous match |
| `Ctrl + Shift + F` | Search PDFs in folder (offline) |
| `Ctrl + K` / `Alt + Q` | Feature & command search |
| `F1` | Built-in offline User Guide |
| `Esc` | Close find or stop autoscroll |
| `Ctrl + G` | Go to page |
| `Ctrl + +` / `Ctrl + -` / `Ctrl + 0` | Zoom in / out / actual size |
| `Ctrl + 9` | Fit page |
| `Ctrl + Shift + +` / `Ctrl + Shift + -` | Temporary view rotation (does not modify the file) |
| `F4` | Toggle sidebar (thumbnails, bookmarks, search results, and attachments) |
| `F6` | Comments panel |
| `F11` | Toggle full screen |
| `Ctrl + ,` | Settings |
| Middle click | Autoscroll on a page; close a tab on a tab |
