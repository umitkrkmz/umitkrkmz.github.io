---
appSlug: foliopeek
docType: changelog
lang: en
title: FolioPeek — Release Notes
description: Notable changes and releases for FolioPeek.
lastUpdated: "2026-12-15"
---

## v2.1.0 — 2026-12-15

* **Multi-Window & Tab Tear-Off (`Ctrl + N`, free):** Drag any tab vertically out of the tab bar to detach it into an independent window on a second monitor (preserving unsaved notes, form edits, zoom, and scroll position), or drag it onto another FolioPeek window’s tab bar to merge it back. Added a tab right-click menu (*Open in new window · Move to another window · Close other tabs · Close tabs to the right · Open file location*), `Ctrl + N` for a new window, and multi-window session restoration.
* **Visual Content Editing Package (free):** Added three everyday editing tools under *Notes & comments*: **Whiteout & Replace** (automatically samples surrounding page background colour to cleanly patch dates, amounts, or typos), **Insert Image / Stamp** (transparent PNG stamps, logos, or photos with 90° rotation and EXIF orientation normalization/stripping), and **Clickable Links (`/Link`)** creation and removal (`https://`, `http://`, `mailto:`, and internal page jumps).
* **Native Printer Driver Preferences (free):** Added a **Printer preferences…** button inside the Print window (`Ctrl + P`) that launches the selected printer driver’s native Windows preferences sheet (*paper trays, borderless printing, toner save, etc.*), merging vendor settings cleanly into the print job with graceful fallback on unsupported virtual drivers.
* **Pro — Corporate Delivery Package Profiles & Custom PDF/Image Covers:** Save multiple named corporate delivery profiles and export/import `.json` profiles across teams; use your own **1-page custom PDF cover or background image (PNG/JPEG)** either as-is or with dynamic title/subtitle/metadata overlay; customize font family, logo placement, and optional *Document No / Revision* fields (included free for existing Pro owners).
* **Pro — Graduated PDF Diff & Redaction/OCR Alignment:** Improved post-redaction `CropBox` preservation and OCR text-layer baseline alignment; added cleaner Onion Skin anti-alias handling, zero-area noise suppression, and bullet normalization, graduating **Compare PDF Versions (PDF Diff)** out of Beta.

## v2.0.0 — 2026-12-14

* **Feature & Command Search (`Ctrl + K` / `Alt + Q`, free):** Use the slim search box in the menu bar to jump directly to any tool, page number, active PDF bookmark heading, open tab, recent document, or *Settings* page. Features accent-insensitive bilingual search, recently used actions (with live toggle checkmarks), and context-aware suggestions.
* **Personal Digital Signature / Integrity Seal (PAdES) & External `.p7s` / `.p7m` / `.imz` / `.eyp` Verification (free):** Use *Sign → Digital signature / Integrity seal…* to generate a personal `.pfx` digital ID (RSA-2048 + SHA-256), load an existing `.pfx`/`.p12`, or pick a certificate from the Windows Personal store, and save an invisible or visible signed copy (passwords are never stored; provides a cryptographic integrity seal, not a legally qualified e-signature). Verify detached `.p7s`/`.imz`/`.p7m` files from any folder, or open attached `.p7m`/`.imz` envelopes and `.eyp` packages (with attachments, counter-signers, and embedded RFC 3161 timestamps) strictly offline via drag-and-drop or *File*.
* **3-Step Interactive Onboarding Tour & Built-in Offline User Guide (`F1`, free):** A calm 3-step spotlight tour for brand-new installs (re-launchable anytime from *Help* and *Settings → General*) plus a searchable 6-section offline User Guide (`F1`).
* **Pro — Compare PDF Versions (*PDF Diff · Beta*):** Compare two PDF revisions with smart page alignment (matching inserted or removed pages cleanly) in **Side-by-Side** or **Onion Skin** overlay modes, with full-document or current-page difference filtering (included free for existing Pro owners).
* **Pro — Batch Workflow:** Process multiple PDFs sequentially in one queue with metadata scrubbing, watermarks, continuous Bates numbering, AES password protection, compression, vector flattening, or OCR—original files are never modified.
* **Pro — Delivery Package Customization & Eco Print:** Customize Merge Board Delivery Packages with 3 cover templates, custom logo, kicker tag and `#RRGGBB` accent colour, click-to-enlarge live cover preview, 1st-level source bookmark sub-headings inside the clickable TOC, `.folioboard` persistence, and low-ink **Eco Print** mode.
* **UI, Redaction & Security Hardening:** Added resizable left sidebar with clean bookmark ellipsis layout, improved post-redaction text alignment, and hardened single-instance named-pipe ACLs, external URI allowlists, `.eyp`/temp cleanup, and PDF `/ByteRange` parsing.

## v1.9.0 — 2026-12-10

* **Review shapes, callouts, rubber stamps & styled text notes:** Place standard PDF rectangles (`/Square`), ellipses (`/Circle`), lines and arrows (`/Line`), callouts (`/FreeTextCallout`), and preset/dynamic dated rubber stamps (`/Stamp` — *Approved, Draft, Confidential, Reviewed, Copy* with independent date/time/author toggles and custom subtitle editing). Style FreeText notes with font size, text colour, fill (including transparent), and border; all items integrate with the **F6 Comments** panel.
* **Vector Flatten Copy for sharing:** Use *File → Flatten copy for sharing…* (or the *Page* menu) to bake interactive form fields, highlights, drawings, shapes, text boxes, and stamps into page content as vectors while keeping text searchable and preserving links and bookmarks (with optional sticky comment/reply removal; your original file stays untouched).
* **Bookmark Editor (free):** Add bookmarks and child headings at the current page directly in the sidebar (open *View → Bookmarks* even on PDFs without existing outlines), rename, update target pages, reorder, indent/outdent, or delete with full `Ctrl + Z / Y` undo/redo.
* **Pro — Privacy X-Ray (pre-send audit):** Scan PDFs 100% locally before sharing to catch **fake redactions (selectable text trapped under solid dark boxes or unapplied `/Redact` marks)**, embedded JavaScript/auto-actions, hidden metadata/XMP/`/PieceInfo`, document & page attachments, sticky comments, and editable form fields, then generate a verified **clean delivery copy** in one click.
* **Pro — Bates numbering:** Add sequential Bates stamps inside *Watermark, page numbers & Bates* with custom prefix, start number, zero-padded digits (`4–8`), suffix, six edge positions, custom page ranges, and a click-to-enlarge live preview.

## v1.8.0 — 2026-12-09

* **Merge Board projects (`.folioboard`):** Save Merge Board sources, deck order, page selections, and rotations as a local JSON project file and resume anytime (passwords are never saved). Missing or moved source PDFs can be relinked in one click with automatic sibling matching in the same folder.
* **Blank pages, lossless `CropBox` cropping, and automatic PDF splitting:** Insert blank pages matching the current page or A4/Letter (with full `Ctrl + Z / Y` undo/redo). Crop pages losslessly using an interactive 8-handle preview and millimeter inputs, with one-click reset back to `/MediaBox`. Split PDFs automatically every *N* pages, by top-level bookmarks, or by custom ranges (`1-3; 4-8; 9-`).
* **Offline Search in Folder (`Ctrl + Shift + F`) and drag-to-reorder tabs:** Search PDF text, comments, and replies across a local folder and its subfolders completely offline; clicking any result opens that PDF at the matched page and highlights the hit. Drag open PDF tabs left or right in the title bar to reorder them like a browser.
* **Pro — Delivery package (Merge Board 2.0):** Build a packaged PDF from linked board documents with a custom cover page, auto-paginated clickable `/GoTo` Table of Contents, hierarchical bookmarks (nesting source outlines under each section), optional section divider pages, and footer page numbers.
* **Pro — Fit to portal size (target MB compression & max-MB split):** Pick `1 / 2 / 5 / 10 MB` or a custom target size in adaptive (highest readable quality, now including `/ICCBased` Office/PowerPoint images) or **lossless-only** mode; if a single file cannot fit, split it into parts under the size limit in one click.

## v1.7.0 — 2026-12-09

* **Document attachments panel (`/Names/EmbeddedFiles`):** View document-level embedded files alongside page attachments in one unified **Attachments** tab in the left sidebar; extract with **Save as**, add new document attachments, or remove them.
* **Offline digital signature verification (embedded PAdES + companion `.pdf.p7s`):** Verify embedded PDF signatures and companion detached `.pdf.p7s` (CAdES/PKCS#7) signature files completely offline—showing signer, issuer, timestamp, tamper/integrity status, and Windows’ native certificate viewer.
* **Full Screen, Split View, and reading comfort:** **Full Screen (`F11`)**, **Fit Page (`Ctrl + 9`)**, temporary read-only **View Rotation (`Ctrl + Shift + + / -`)**, and independent horizontal or vertical **Split View** for comparing two sections of the same PDF.
* **Form and signature completion:** AcroForm dropdown (**ComboBox**) and list (**ListBox**) fields, **Initials**, quick Fill-and-Sign symbols (`✓ ✕ • ○`), and an opt-in (off by default) Windows DPAPI encrypted local signature vault.
* **Live internal link preview and drag pages out:** Hover internal PDF links (`/GoTo`, `/Dest`) to preview the target section locally (toggleable under *Settings → Reading*; never triggers for web links). Drag single or multi-selected thumbnails from the left sidebar straight to your Desktop, File Explorer, or other apps as a clean PDF.

## v1.6.0 — 2026-12-08

* **Comments on highlights and markups:** Read and edit comments attached to highlights, underlines, strikethroughs, squiggly lines, shapes, ink drawings, and stamps created in Adobe Acrobat Reader or other viewers, and attach comments to your own highlights.
* **Comments side panel (`F6`):** View every comment, markup, proofreading suggestion, and attachment grouped by page in a right-hand panel with search, filters, sorting, click-to-jump highlighting, and double-click to open.
* **Threaded replies and review status:** Read and add replies and set a review status (**Completed**, **Accepted**, **Rejected**, or **Cancelled**).
* **Underline, strikethrough, and floating selection bar:** Select text to highlight, underline, strikethrough, highlight with a comment, or copy from a compact bar right above the selection.
* **Hover previews and one-click review summary:** Hover over any comment, proofreading mark, commented highlight, or page attachment to preview it instantly. Copy or export all comments, quoted passages, and replies as clean Markdown or plain text from the panel header.

## v1.5.1 — 2026-12-07

* **PDF comments:** Click an embedded comment icon to read it. Add, edit, or delete a comment, or drag its icon within the page. Existing icon colours are preserved; use **Appearance** to change the colour or icon.
* **Text notes and proofreading suggestions:** Use **Note and comment** to add a visible text note that fits its content. **Replace selected text** and **Insert text** save suggestions as PDF annotations; deleting a suggestion removes its mark while leaving the original page text intact.
* **Page attachments:** Attach a file to a PDF page. Click its icon and choose **Save as** to extract a copy, or use the right-click menu to remove the attachment from the PDF.
* **Unsaved changes:** The themed prompt shows the file name when closing a tab and the number of unsaved documents when exiting FolioPeek.

## v1.5.0 — 2026-12-07

* **Read aloud (free):** Listen to the current page or selected text offline with installed Windows voices. Follow the highlighted word, pause playback, and adjust speed or volume.
* **Text recognition in a selected area (Pro):** Draw a box on a PDF page. Copy the recognized text or save it to **My notes**.
* **PDF compression (Pro):** Choose **Preserve quality**, **Balanced**, or **Smallest file**. Compare file sizes and save a separate copy if compression reduces the size.

## v1.4.0 — 2026-12-04

* **Pen and eraser:** Choose pen colour, thickness, and tip (round or flat). Erase a whole FolioPeek stroke or the region covered by the resizable area eraser; ink remains editable after saving and reopening the PDF. **Redo** appears in the drawing toolbar whenever an edit can be reapplied.
* **Find and match navigation:** Find stays compact with one PDF and shows a scope selector when two or more are open. Use the arrows or select a result to jump directly to matching text; if only one PDF remains during an all-document search, the query carries over to that document.
* **Side-by-side reading:** Under *View → Page layout*, enable facing pages and optionally keep the cover on its own. Automatic layout adapts pages per row to your zoom level and window width while keeping the page you are reading in view.

## v1.3.0 — 2026-12-03

* **Search across open PDFs:** Press `Ctrl + F` or click the magnifier to open Find, and switch between **This document** and **All open documents**. Each result shows the file name, page number, and a short excerpt; selecting a result jumps directly to its tab and page.
* **Link confirmation dialog:** Web links display the destination domain in bold above the full, copyable address, while email prompts explain that a new message will open in your default email app. The dialog follows the light or dark theme and defaults to **Cancel**.

## v1.2.1 — 2026-12-01

* **Images to PDF:** Make text inside images selectable, copyable, and searchable (requires a text recognition language installed in Windows). When Pro makes a scanned PDF searchable, the text layer stays invisible and aligns with the image text.
* **Merge board:** Arranges decks in rows; use the **Output order** panel to search by file name, move decks, and check output page ranges. Unreadable files that could not be added are listed so you can continue with the readable ones.
* **Text selection & permanent redaction:** Selection aligns more closely with small symbols, **Redact selected text** covers numbers within the selection, and links outside redacted areas remain clickable.
* **Gradient backgrounds:** Fixed missing gradient backgrounds in some PDFs.
* **Error log:** Open the local error log directly from *Settings → General*.

## v1.2.0 — 2026-11-24

* **My notes (adding quotes is Pro):** Right-click selected text or a highlight and choose *Save to my notes* to collect quotes with their file and page in one local notebook (`Ctrl + Shift + N`, *Tools* menu, or the home screen card). Grouped by document, searchable, with room for your own comment under each quote; **Go to page** opens the PDF and makes the quote glow for a few seconds. Export to Markdown (`.md`) or TXT (`.txt`). Reading, opening, deleting, and exporting saved notes are always free, and notes stay strictly on this PC.
* **Search the web (free):** Right-click selected text → *Search Bing for "…"* (choose Bing, Google, or DuckDuckGo in *Settings → Reading*). Your default browser runs the search; FolioPeek itself still never goes online.
* **Highlight right-click menu:** Right-clicking a highlight no longer deletes it immediately—it opens a menu with *Delete highlight* and *Save to my notes*.
* **One-time rating prompt:** After a few jobs succeed, the Microsoft Store rating window may appear once and never asks again.

## v1.1.0 — 2026-11-24

### New print window (`Ctrl + P`, free)

* **Live preview:** What you see in the preview is what lands on paper; scrolls, zooms, and shows two sheets side by side when they fit.
* **Printer state & active page:** Shows the printer’s live status (*ready*, *offline*, *needs attention*), and *this page* follows the page currently visible in the preview.
* **Automatic orientation & colour:** Lays out each page in its own orientation, with copies, collation, and colour or black-and-white options right at hand.
* **Simple two-sided printing:** Pick *Like a book* or *Like a calendar*, and FolioPeek automatically chooses the long or short flip edge.
* **More settings:** Paper size and type, print quality, 1–2–4–6–9 pages per sheet, actual size / fit to paper / custom scale, margins, notes, reverse order, and date/time stamps on paper.
* **Remembered per printer:** Choices are saved per printer. The built-in Windows print dialog remains one shortcut away via `Ctrl + Shift + P`.

## v1.0.1 — 2026-11-23

* **Help & support link:** *Help → Help and report a problem* now opens the login-free [help and support page](https://github.com/umitkrkmz/FolioPeek/blob/main/SUPPORT.md).
* **Rate this app:** Added under the *Help* menu and *Settings → About*; opens the rating page in Microsoft Store (Microsoft Store connects, while FolioPeek itself still never goes online).
* **FolioPeek Pro:** Available in Microsoft Store as a one-time purchase; use *Restore purchase* on another PC or after reinstalling.

## v1.0.0 — 2026-11-20

First release in the Microsoft Store.

### Free features

* Fast tabbed reading, bookmarks, `Ctrl + F` search; **Original**, **Dark**, and **Sepia** reading modes.
* Highlights, freehand ink, and text notes saved as real PDF annotations; every step can be undone with `Ctrl + Z`.
* Form filling; drawn, typed, or image-based signatures; today’s date and short text stamps.
* Two ways to merge: a classic file list and a visual merge board where you drag pages and wire the order with cables (preserving bookmarks, links, forms, and notes).
* Page organization: rotate, reorder, delete, extract, and insert pages from other PDFs.
* Images to PDF and export PDF pages as PNG / JPEG at 150 or 300 DPI.
* Document properties (`Ctrl + D`), printing, light and dark themes, English and Turkish interface.

### Pro (one-time purchase)

* Verified permanent redaction.
* Offline text recognition (OCR) and searchable PDF generation powered by Windows OCR.
* Password protection (AES-128), metadata cleanup, and metadata editing.
* Watermarks, page numbers, headers, and footers.

### Privacy

* Never goes online; declares no network capability, with no account, ads, or telemetry.
