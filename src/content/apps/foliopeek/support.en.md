---
appSlug: foliopeek
docType: support
lang: en
title: FolioPeek — Support & User Guide
description: Contact channels, getting started, My notes, live-preview printing, Pro features, and keyboard shortcuts for FolioPeek.
lastUpdated: "2026-12-08"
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
* **Saving:** `Ctrl + S` saves to the same file, `Ctrl + Shift + S` saves a new copy. A `*` prefix on the tab title marks unsaved changes.
* **Reading modes:** Switch between **Original**, **Dark**, and **Sepia** from the status bar or *View → Reading mode*. The mode affects screen display only.
* **Page layout:** Enable facing pages via *View → Page layout → Two pages side by side*, and use **Show cover page alone** to give the first page its own row. **Adjust pages per row automatically** adapts how many pages fit to zoom and window width while keeping the page you are reading in view.
* **Searching & match navigation:** Press `Ctrl + F` or click the magnifier. With two or more PDFs open, choose **This document** (default) or **All open documents** to list results with file names and page numbers (if only one PDF remains, your query carries over). Jump to matching text with the arrows in Find, the result list, Down / Up arrows while the find box has focus, or `F3` / `Shift + F3` (`Esc` closes Find).
* **Read aloud:** Choose *Page → Read this page aloud*, or right-click a selection and choose **Read selected text aloud**. The current word is highlighted on the page; use the playback bar to pause, resume, stop, or adjust speed and volume. Choose and preview installed Windows voices under *Settings → Reading → Read aloud*.
* **Links in PDFs:** The confirmation dialog shows the domain and full copyable address for web links, and the recipient for simple email links; continue with **Open in browser** or **Open email app**. Configure the prompt under *Settings → Reading → Ask before opening web links*.
* **Searching the web:** Right-click selected text → *Search Bing for "…"* (pick Bing, Google, or DuckDuckGo under *Settings → Reading → Web search*; up to the first 200 characters). The search opens in your default browser; FolioPeek itself still never goes online.

## Notes, My notes, signing, and Pro

* **Notes, text markups, pen, and eraser:** Use **Note and comment** on the toolbar to open **All comments (`F6`)** or add a PDF comment, text note, or text insertion suggestion, alongside **Highlight**, **Freehand ink**, **Eraser**, and **Copy region to clipboard**. Selecting text displays a floating selection bar above the text (also available via right-click) to **Highlight**, **Underline**, **Strikethrough**, **Highlight with comment**, or **Copy** in one click. With **Freehand ink**, pick a colour above the page and open **Thickness and tip** to set the slider and choose a round or flat tip. With **Eraser** next to the pen, **Whole stroke** removes a stroke you touch while **Area** mode erases the region covered by your chosen eraser size—including FolioPeek ink saved and reopened later. `Ctrl + Z` undoes one erase gesture at a time, **Redo** (`Ctrl + Y`) appears in the drawing toolbar whenever an edit can be reapplied, and saving clears the edit history. Notes are saved as PDF annotations (which annotations appear depends on the reader); right-click a **highlight or text markup** for **Add / Edit comment**, **Appearance**, **Save to my notes**, or delete, and right-click a freehand stroke to delete it (`Ctrl + Z` brings it back).
* **PDF comments, review panel (`F6`), and page attachments:** Open the **Comments side panel (`F6`)** from the top-right comments button, *View → Comments panel*, or `F6` to list every comment, commented highlight, underline, strikethrough, squiggly markup, shape/ink/stamp comment (including those created in Adobe Acrobat Reader and other viewers), proofreading suggestion, and page attachment grouped by page. Search text and replies, filter by kind/status or author, sort by page, date, author, or kind, single-click a card to jump and glow on the page, or double-click to open. **Hover** over any comment icon, commented highlight, proofreading mark, or attachment on the page to preview author, date, text, and reply count instantly. Read, add, or delete threaded replies and assign a review status (**Completed**, **Accepted**, **Rejected**, or **Cancelled**) from the comment dialog or `F6` panel; use the panel header buttons to **copy** or **export** all comments, quoted passages, statuses, and replies as clean Markdown (`.md`) or plain text (`.txt`). Use **Add PDF comment** to place an icon (edit, drag within the page, right-click → **Appearance**), **Add text note** for a visible text box (**Fit to text** and **Tinted background**), right-click → **Replace selected text** / **Insert text** for non-destructive proofreading suggestions, and **Attach file to page** to embed a local file (click its icon or use **Save as…** in the `F6` panel to extract). Right-click any comment, note, markup, suggestion, or attachment to delete it (deleting a replacement suggestion also removes its strikeout; use `Ctrl + Z` / `Ctrl + Y` before saving; delete options only appear when the document and annotation allow deletion).
* **My notes (`Ctrl + Shift + N`):** Collects quotes from your PDFs with their file path and page number in one local notebook (adding quotes is Pro; reading, opening, deleting, and exporting saved notes are always free). Open from *Tools → My notes* or the **My notes** home card—notes are grouped by document, searchable, support personal comments, jump back and glow on the page with **Go to page**, and export to Markdown (`.md`) or TXT (`.txt`). Notes stay on this PC only and are removed if FolioPeek is uninstalled; export them to keep or move to another PC.
* **Fill and sign:** Draw your signature, type it, or insert it from a photo/scan. *Use last signature* lives in memory only until the app exits.
* **Merge board:** Each PDF appears as a deck; drag pages across decks and wire decks to the **Result** card to define the final order. **Tidy up** arranges decks in rows, and the **Output order** panel lets you search by file name, inspect output page ranges, and move decks to a target position (unreadable files are listed). Bookmarks, internal links, form fields, and annotations are preserved.
* **Images to PDF:** Use *File → Images to PDF…* to create a PDF from PNG, JPEG, and BMP images. When a Windows text recognition language is installed, **Make text selectable and searchable** is enabled by default so you can select, copy (`Ctrl + C`), and search (`Ctrl + F`) text directly on the image.
* **Pro tools (one-time):** Use **Redact** to mark areas or right-click selected text → **Redact selected text** (outside text stays searchable and links remain clickable); offline text recognition (OCR) offers *Copy this page’s text*, *Recognise text in an area* (draw a box and choose **Copy text** or **Save to my notes**), and *Make a scanned PDF searchable…* to add an invisible, selectable text layer while keeping page appearance intact (see installed languages under *Settings → Text recognition*); **Compress PDF…** offers **Preserve quality** (keeps image resolution), **Balanced**, and **Smallest file** (can shrink large images) and shows **Save a copy…** when compression reduces the file size (digitally signed PDFs are skipped to preserve their signatures); My notes quote notebook, AES-128 password protection, metadata editing/clearing, watermarks, and page numbers.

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
| `Esc` | Close find or stop autoscroll |
| `Ctrl + G` | Go to page |
| `Ctrl + +` / `Ctrl + -` / `Ctrl + 0` | Zoom in / out / actual size |
| `F4` | Toggle sidebar (thumbnails & bookmarks) |
| `F6` | Comments panel |
| `Ctrl + ,` | Settings |
| Middle click | Autoscroll on a page; close a tab on a tab |
