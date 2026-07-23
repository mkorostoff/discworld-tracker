# Project Context

Imported from the original [shared ChatGPT conversation](https://chatgpt.com/share/6a497b55-feec-83ea-aa4a-27dcb6cd0698) on 2026-07-04.

## Goal

Build a small, phone-friendly Discworld reading tracker that feels app-like but remains a simple static site: no server, account, login, or app-store installation. It should be publishable with GitHub Pages and installable from a phone's browser as a home-screen app.

## Established product decisions

- Track each book as **Unread**, **Reading**, or **Read**.
- Tapping a book cycles: Unread → Reading → Read → Unread.
- Use compact horizontal book rows so many titles fit on screen.
- Include a view-only **Overview map** with tiny tiles for seeing the full checklist at a glance.
- Filter by unread, currently reading, or read status.
- Support both publication-order and sub-series organization.
- Save progress locally in the browser rather than in a remote account.
- Offer export/import so progress can be moved between browsers or phones.
- Package the site as a lightweight PWA with a manifest, icons, and service worker.
- Deploy as a public static site on GitHub Pages; reading progress remains private because it stays in browser storage.

## Current repository state

The repository already contains the repo-ready package described in the conversation: `index.html`, `manifest.webmanifest`, `service-worker.js`, app icons, and `README.md`. The implemented tracker includes the three reading states, compact and overview views, filters, ordering controls, local persistence, and export/import.
