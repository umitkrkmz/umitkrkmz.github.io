---
appSlug: foliopeek
docType: privacy
lang: en
title: FolioPeek — Privacy Policy
description: FolioPeek runs strictly offline with no network capability, no accounts, no ads, and no telemetry.
lastUpdated: "2026-12-09"
---

## In short

* No account or sign-in required.
* No ads, tracking, analytics, or telemetry.
* No developer servers exist.
* FolioPeek **never connects to the internet**; the app package declares no network capability (`internetClient`).

## Your documents

* The PDFs you open are processed only on your PC, using Windows’ own PDF and text recognition components along with the libraries inside the app. FolioPeek does not upload your documents.
* The open file is not changed unless you save. Files you save or export are written only where you choose. To prevent data loss, a temporary file is written first and replaces the target only after verification.
* **Signature and optional signature vault:** By default, a signature you create is not stored on disk; it is kept in memory only while the app is open (*Use last signature*) and cleared when you close the app. If you opt in by checking *"Save on this PC (encrypted)"* in the Sign dialog, your signatures are encrypted locally on this PC with the Windows Data Protection API (DPAPI) in `signatures.dat`. You can delete saved signatures anytime from the Sign dialog or under *Settings → Notes*. Once placed in a document and saved, a signature becomes part of that document.
* **Note author:** If you enter a name in Settings, it is written as the author of the notes and PDF comments you add and travels with the document you save. You can leave it empty.
* **Pen strokes:** Written as editable annotations in the PDF when you save it.
* **PDF comments and proofreading suggestions:** Stored in the PDF you save. These annotations travel with the document when you share it.
* **Document and page attachments:** Files you attach to pages or embed at document level (`/EmbeddedFiles`) are stored in the PDF you save. An extracted copy is written only to the location you choose with **Save as**.
* **Offline digital signature verification:** Embedded PAdES signatures and companion `.pdf.p7s` signature files in the same folder are verified strictly on this PC; FolioPeek never contacts the internet for CRL/OCSP checks. At your request, Windows’ native certificate dialog can be opened locally.
* **Internal link live preview:** Only internal links within the same PDF (`/GoTo`, `/Dest`) are previewed locally; web links never trigger previews or network requests. You can turn this off under *Settings → Reading*.
* **Dragging pages out:** When you drag one or more page thumbnails outside FolioPeek to a folder or another app, a temporary PDF is created in Windows’ temp folder (`%TEMP%\FolioPeek-DragOut`) only when the target app requests the file, and is cleaned up automatically when FolioPeek closes (or on next launch after 1 hour).
* **Document properties:** Information such as title and author is read from the document itself. Values you edit or clear with Pro are written only to the new file you save.
* **Clipboard:** When you copy, the selected text or region goes only to the Windows clipboard.
* **Text recognition:** Runs on your PC using the language packs installed in Windows. When you enable text recognition for image-to-PDF conversion or make a scanned PDF searchable, recognized text is added as an invisible text layer in the output file you choose. Check installed languages in FolioPeek and add missing languages in Windows Settings.
* **Text recognition in a selected area:** Displays the result in the app. You can copy the text to the Windows clipboard or save it to My notes on this PC.
* **Read aloud:** Processes page text or selected text on this PC with installed Windows voices. The text and generated speech are held in memory for playback.
* **PDF compression & target-MB splitting:** Prepares results in memory to compare file sizes. When you choose **Save a copy…** or split to a target MB limit, output is written only as new file(s) to the location you choose; any temporary compressed file used during splitting is deleted when finished.
* **Merge Board projects (`.folioboard`):** Project files are written only where you choose; they store source PDF paths, deck layout, and rotations and never store document passwords.
* **Find in PDFs and Search in Folder:** `Ctrl + F` (open PDFs) and `Ctrl + Shift + F` (PDF text and comments across a chosen folder and its subfolders) run strictly locally, read-only, and offline; queries and results are kept in memory only for the session.
* **Search the web:** When you right-click selected text and choose *Search Bing / Google / DuckDuckGo for…*, the start of the selection (at most 200 characters) is placed into the search URL and opened in your default browser. Your browser and chosen search engine run the search only when you click; FolioPeek itself still never goes online.
* **My notes:** Quotes you save with *Save to my notes*, along with the file path, page number, and your comments, stay strictly on this PC. When you export them, they are written only to the file you choose.

## Data stored on your PC

All of it lives in `%LOCALAPPDATA%\FolioPeek`, on this PC only:

* **`settings.json` — settings:** Stores language, theme and accent colour, reading mode, zoom, internal link preview preference, note colours, note author name, search engine preference, pen colour, thickness and tip, and eraser mode and size. It also stores the Windows voice, reading speed, and volume you choose for read aloud. Recent document paths and timestamps are saved here, along with the paths of tabs open when you close the app; Settings lets you choose whether to reopen those tabs and remember the last page read. A small counter records finished jobs and whether you have already been asked to rate the app.
* **`license.dat` — Pro license cache:** If you bought the Pro add-on, its status is encrypted with the Windows Data Protection API (DPAPI) so the app can open as Pro offline too.
* **`signatures.dat` — optional saved signatures (absent by default):** Created only if you explicitly check *"Save on this PC (encrypted)"* in the Sign dialog. Saved signatures and initials are encrypted with Windows DPAPI for the current Windows user only. Clearing them in the Sign dialog or under *Settings → Notes* deletes the file.
* **`notebook.json` — My notes:** The quotes you saved, your comments, and the source file path and page number. You can delete them individually in the My notes window.
* **`error.log` — error log:** Stores technical details about unexpected errors and excludes document content. You can open the log under *Settings → General*.

You can clear the recent documents list in Settings. In the Microsoft Store version this folder belongs to the app and Windows removes it when you uninstall FolioPeek.

## In-app purchase

The one-time **Pro** add-on is purchased entirely through the Microsoft Store. Payment and card details are never shared with the developer. FolioPeek only asks Windows’ Store component for the add-on’s price and whether it is active for you.

## Links

After a few jobs finish successfully, FolioPeek may display Microsoft Store’s own rating window once; that window and any rating you submit are handled by Microsoft Store. The privacy policy and issue links in the app open in your default browser; links to Windows settings open in Windows Settings. A web link inside a PDF opens in your browser when you click it (after asking first, depending on your setting). When you open an email link from a PDF, Windows passes the link to your default email app. External pages and services are governed by their own policies.

## Sharing and children

FolioPeek sends no document content or personal data to the developer. Web searches, external links, and Store actions described above use the relevant app or service. FolioPeek does not collect personal information from anyone, including children under 13.

## Changes and contact

This policy is updated whenever a new capability or data handling is added, and the date at the top is renewed. For questions, email [zeynelumitkorkmaz@gmail.com](mailto:zeynelumitkorkmaz@gmail.com?subject=FolioPeek) or use the [GitHub Issues](https://github.com/umitkrkmz/FolioPeek/issues) page. Help and common questions: [Support page](/en/apps/foliopeek/support/).
