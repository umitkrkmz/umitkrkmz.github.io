---
appSlug: mediagrab
docType: privacy
lang: en
title: MediaGrab — Privacy Policy
description: MediaGrab runs locally on your own device with no account, ads, analytics, or telemetry.
lastUpdated: "2026-12-15"
---

## In short

* **No account, no telemetry, no ads, no analytics.** MediaGrab has no developer-operated server and sends none of your data to the developer.
* All data stays **on your device**. This policy covers the GitHub and Docker editions and the version previously distributed through Microsoft Store.

## Data kept on your device

The app stores only what it needs in its local data folder:

* **Settings (`settings.json`):** Language, download folder, and quality preferences.
* **Followed channels (`channels.json`)** and **download statistics (`stats.json`)**.
* **Downloaded media files** and companion `.json` metadata files in your chosen folder.
* **Remote Access password (optional):** Stored only as a one-way `PBKDF2` hash; active sessions live in memory only.
* **Cookies (optional):** Used strictly for requests to the matching site and never sent elsewhere.

If you still have the Microsoft Store version installed, app settings reside in the Windows app container and **are deleted on uninstall** (your downloaded media files remain in your chosen folder). You can export a backup from the Settings page.

## Network connections

* **Target media sites:** When resolving a URL or checking followed channels, MediaGrab connects to that site via `yt-dlp`. Those sites’ own privacy policies apply.
* **Version checks:** Sends non-personal version check requests to GitHub (`api.github.com`) and PyPI (`pypi.org`).
* **Local network (only when Remote Access is enabled):** Listens on your LAN and advertises via mDNS so devices on the same network can connect; never exposed to the public internet.

## Sharing, children, and contact

The developer does not collect or share personal data. While the app was available through Microsoft Store, Microsoft’s privacy statement applied to payment and licensing. MediaGrab is not directed at children and does not knowingly collect personal information. Questions: use the email address on the [support page](/en/apps/mediagrab/support/) ([zeynelumitkorkmaz@gmail.com](mailto:zeynelumitkorkmaz@gmail.com?subject=MediaGrab)); you can verify all of the above in the read-only open-source [GitHub archive](https://github.com/umitkrkmz/mediagrab).
