# Shift

**Shift** is an open-source, cross-platform ecosystem that syncs your Android phone and Linux PC like a single device — notifications, music, clipboard, files, battery, and more. Think of it as KDE Connect, reimagined with a modern Material 3 design and a Rust-powered core.

## Stack (chosen for speed)

| Layer | Technology | Why |
| --- | --- | --- |
| Core / protocol / sync | **Rust** (`shift-core`) | Memory-safe, zero-cost, async (tokio), sub-ms latency |
| Desktop daemon + tray | **Tauri v2** (Rust + system webview) | Native performance, tiny binaries, tray + autostart |
| Desktop UI | React 19 + MUI (Material 3) + Vite | Modern, accessible, fast dev |
| Mobile app | Expo (React Native) + Reanimated 4 | Native feel, 60fps animations, OTA updates |
| Discovery | mDNS (`_shift._tcp`) | Zero-config LAN pairing |
| Security | Noise protocol + TLS | End-to-end encrypted |
| Transport | TCP/QUIC (planned) | Low-latency streaming |

## Repository layout

```
shift/
├── core/          # Rust shared library (protocol, discovery, sync, crypto)
├── src-tauri/     # Desktop daemon (Tauri v2)
├── src/           # Desktop UI (React + Material 3)
├── mobile/        # Mobile client (Expo / React Native)
└── .github/       # CI + build workflows
```

## Building

### Desktop (Linux) — local
```bash
npm ci
npm run tauri build
```
The PC used for development has a modest CPU (Pentium G4400, 2 cores). Local builds work but are slow; prefer CI for release builds.

### Mobile
```bash
cd mobile
npm install
npx expo run:android
```

### CI / GitHub Actions
Workflows in `.github/workflows/` build desktop (Linux/Windows/macOS), Android (Tauri + Expo), and run type checks. Push a `v*` tag to produce release artifacts, or trigger manually.

## Features (v0)

- [x] Device discovery & pairing model
- [x] Notification mirroring (UI + command)
- [x] Shared music playback controls
- [x] File transfer UI
- [x] Clipboard sync (command)
- [x] Battery status
- [x] System tray + hide-to-tray + autostart
- [ ] End-to-end crypto (Noise) wiring
- [ ] QUIC transport
- [ ] Mobile background sync
- [ ] iOS client

## PC spec check

Development machine: Intel Pentium G4400 @ 3.3GHz (2 cores, no HT), 11 GB RAM, Intel HD 510, CachyOS. It **can** build the desktop (Rust) and run the Expo dev server, but Android/iOS release builds are heavy — those are offloaded to GitHub Actions.

## License

MIT
