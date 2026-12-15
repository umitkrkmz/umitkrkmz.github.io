---
appSlug: mediagrab
docType: support
lang: en
title: MediaGrab — Support & Troubleshooting
description: Archive status, contact channels, getting started guide, legacy Microsoft Store backup notes, and troubleshooting for MediaGrab.
lastUpdated: "2026-12-15"
---

## Contact

Active development and Microsoft Store distribution of this open-source version ended on Dec 15, 2026; the GitHub repository is now a read-only public archive (new issues cannot be opened). The existing `v2.5.5` Windows installer (`MediaGrabSetup.exe`) and Docker image remain free on [GitHub Releases](https://github.com/umitkrkmz/mediagrab/releases/tag/v2.5.5). Inside the app, *Settings → Feedback → Help & Support* and the *About* page link directly to the [GitHub support page (`SUPPORT.md`)](https://github.com/umitkrkmz/mediagrab/blob/master/SUPPORT.md).

| Topic | Where |
|---|---|
| Contact | Email: [zeynelumitkorkmaz@gmail.com](mailto:zeynelumitkorkmaz@gmail.com?subject=MediaGrab) |
| Past issue reports | [GitHub issue archive](https://github.com/umitkrkmz/mediagrab/issues) (read-only) |
| Security disclosures | Please report privately by email rather than opening a public issue |

When writing, it helps to include the output from *Settings → Feedback → **Copy diagnostic info*** (MediaGrab, `yt-dlp`, and Windows versions plus install type; no file paths, IP addresses, or cookies), what you did, what happened, a screenshot if helpful, and the link if the issue affects a specific video. **Never send your `cookies.txt` file;** it grants access to your account.

## Getting started & downloading

* **Opening it:** Launch MediaGrab from the Start menu. It opens in your default browser at `http://127.0.0.1:8420`—there is no separate desktop window.
* **Notification area:** While running, a blue **M** icon sits next to the clock (on Windows 11 it may be under the `^` chevron). Click it to reopen the page, or right-click → **Quit MediaGrab** to stop the app. Closing the browser tab does not stop MediaGrab.
* **Downloading & folders:** Paste any link on the home page (1700+ sites supported) and pick **Best Audio**, **Best Video**, or a specific quality, subtitle, or transcript. Files are saved by default under `Downloads\MediaGrab` grouped by channel (configurable in *Settings → Download Settings*).
* **Using from your phone:** In *Settings → Remote Access*, set a password, turn on local network access, and scan the QR code on the same Wi-Fi network. Connections use plain HTTP—use only on a trusted home or office network.

## Microsoft Store version

Microsoft Store distribution has ended. If you still have that version installed, export your settings and followed channels from *Settings → Backup* before uninstalling it. Uninstalling deletes that data; **your downloaded files stay in the folder you chose.** You can import the backup from the same menu in the [GitHub release (`v2.5.5`)](https://github.com/umitkrkmz/mediagrab/releases/tag/v2.5.5).

## Troubleshooting

* **MediaGrab does not open or the page fails to load:** Look for the blue **M** icon in the notification area—click it or open `http://127.0.0.1:8420`. If the icon is not there, start MediaGrab again from the Start menu.
* **A video does not download or stops halfway:** Sites change from time to time and the download engine then needs an update. In the GitHub and Docker editions, check for a `yt-dlp` update under *Settings → Version Checks* (on source installs you can also run `pip install -U "yt-dlp[default,deno]"`).
* **Age-restricted, members-only, or sign-in-only videos:** Follow the *Settings → Cookies* link under the error message to configure cookies.
* **“DRM” error:** Copy-protected (DRM) content from paid streaming services cannot legally be downloaded; MediaGrab does not bypass DRM.
* **Quality names differ from the site (e.g., `1020p`):** MediaGrab reports each stream’s real height and displays a short note below the list when a video uses non-standard dimensions.
* **Phone cannot connect:** Verify both devices are on the same network and *Remote Access* is enabled. Because `mediagrab.local` does not resolve reliably on some phones (especially Android), use the **IP address** or QR code shown in the panel. Long-press the link box and pick **Paste** on mobile.
* **Forgot remote access password:** Follow the reset steps in the [Remote Access guide](https://github.com/umitkrkmz/mediagrab/blob/master/docs/README.en.md#remote-access-from-your-local-network).
