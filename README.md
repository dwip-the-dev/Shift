# Shift

**Shift** is an open-source, cross-platform ecosystem that syncs your Android phone and Linux PC like a single device — notifications, music, clipboard, files, battery, and more. Think of it as KDE Connect, reimagined with a modern Material 3 design and a Rust-powered core.

> **v1.0.0** — First stable release. Linux desktop + Android mobile.

## Table of Contents

- [Features](#features)
- [Stack](#stack)
- [Repository Layout](#repository-layout)
- [Installation](#installation)
- [Building from Source](#building-from-source)
- [Architecture](#architecture)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

## Features

### Desktop (Linux)
- System tray daemon with hide-to-tray and autostart
- Global shortcut (Ctrl+Shift+S) to toggle window
- Device discovery & pairing via mDNS (`_shift._tcp`)
- Notification mirroring from phone
- Shared music playback (MPRIS integration — works with Spotify, VLC, etc.)
- Clipboard sync (auto-watcher pushes changes)
- File transfer protocol
- Battery status reporting
- Ring device (find my phone)
- Persisted settings (theme, autostart, discovery mode)
- Material 3 UI (light/dark)

### Mobile (Android)
- Device list with online/offline status and battery
- Notification mirroring to desktop
- Shared music playback controls
- File browsing and transfer
- Settings (start on boot, tray, mirror, reply, mute while gaming)
- Background sync task (expo-task-manager)
- Push notifications
- Glassmorphic Material 3 UI with Skia aurora background
- Haptic feedback throughout

### Core (Rust)
- Binary protocol (notifications, media, files, clipboard, battery)
- mDNS discovery
- Sync engine (in-memory, async)
- Pairing with 6-digit codes
- Sync daemon loop
- Optional Noise protocol crypto (feature-gated)

## Stack

| Layer | Technology | Why |
|---|---|---|
| Core / protocol / sync | **Rust** (`shift-core`) | Memory-safe, zero-cost, async (tokio), sub-ms latency |
| Desktop daemon + tray | **Tauri v2** (Rust + system webview) | Native performance, tiny binaries, tray + autostart |
| Desktop UI | React 19 + MUI (Material 3) + Vite | Modern, accessible, fast dev |
| Mobile app | Expo (React Native) + Reanimated 4 + Skia | Native feel, 60fps animations, OTA updates |
| Discovery | mDNS (`_shift._tcp`) | Zero-config LAN pairing |
| Security | Noise protocol (optional) + TLS | End-to-end encrypted |
| Transport | TCP (QUIC planned) | Low-latency streaming |
| Media | MPRIS (Linux) | Universal media player control |

## Repository Layout

```
shift/
├── core/              # Rust shared library (protocol, discovery, sync, crypto, pairing, daemon)
├── src-tauri/         # Desktop daemon (Tauri v2)
│   ├── src/lib.rs     # Commands, tray, autostart, shortcuts, settings
│   └── tauri.conf.json
├── src/               # Desktop UI (React + Material 3)
│   ├── pages/         # Devices, Notifications, Music, Files, Settings
│   ├── lib/tauri.ts   # Typed API bridge
│   └── theme.ts       # MUI Material 3 theming
├── mobile/            # Mobile client (Expo / React Native)
│   ├── app/(tabs)/    # Tab screens
│   ├── components/    # SkiaAurora, Themed
│   └── lib/           # Background sync task
├── .github/           # CI + build workflows
└── README.md
```

## Installation

### Prebuilt (Linux)
Download from [Releases](https://github.com/dwip-the-dev/Shift/releases):
- **`.AppImage`** — runs on most distros without installation
- **`.deb`** — Debian/Ubuntu: `sudo dpkg -i shift_*.deb`
- **`.rpm`** — Fedora/RHEL: `sudo rpm -i shift-*.rpm`

### Android
Download the APK from releases or build via CI. Install on your device (enable "Install from unknown sources").

## Building from Source

### System Dependencies

**Ubuntu / Debian**
```bash
sudo apt-get update
sudo apt-get install -y libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf libasound2-dev libglib2.0-dev libgtk-3-dev pkg-config
```

**Arch / CachyOS / Manjaro**
```bash
sudo pacman -S --needed webkit2gtk-4.1 libappindicator-gtk3 librsvg patchelf alsa-lib gtk3 glib2 pkgconf
```

**Fedora**
```bash
sudo dnf install webkit2gtk4.1-devel libappindicator-gtk3-devel librsvg2-devel patchelf alsa-lib-devel gtk3-devel glib2-devel pkgconfig
```

### Desktop
```bash
npm ci
npm run tauri build
```
Output: `src-tauri/target/release/bundle/`

### Mobile (Android)
```bash
cd mobile
bun install
bunx expo run:android
```

### Core (Rust) tests
```bash
cargo test --manifest-path core/Cargo.toml
```

## Architecture

```
┌─────────────────┐         LAN (mDNS)         ┌─────────────────┐
│  Linux Desktop  │ ◄────────────────────────► │  Android Phone  │
│  (Tauri + Rust) │     TCP / sync protocol    │  (Expo / RN)    │
└────────┬────────┘                            └────────┬────────┘
         │                                              │
         ▼                                              ▼
   shift-core (Rust)                              sync engine
   - protocol messages                            - notifications
   - device registry                              - media control
   - pairing codes                                - clipboard
   - sync daemon                                  - file transfer
```

### Sync Protocol
Messages are JSON-encoded with a type tag:
```json
{ "type": "notification", "app": "Messages", "title": "...", "body": "..." }
```
Types: `hello`, `pair_request`, `pair_accept`, `ping`, `pong`, `notification`, `media_control`, `media_state`, `file_offer`, `file_chunk`, `clipboard`, `battery`

### Discovery
Devices advertise via mDNS service type `_shift._tcp.local.`. Pairing uses a 6-digit code with 60s TTL.

## Usage

1. **Start the desktop app** — it appears in the system tray
2. **Open the mobile app** — it scans for Shift devices on the LAN
3. **Pair** — enter the 6-digit code shown on desktop into mobile (or vice versa)
4. **Sync** — notifications, music, clipboard, files flow automatically

### Keyboard Shortcuts
- `Ctrl+Shift+S` — Toggle window visibility

### Settings
- Start on boot (autostart)
- Show in system tray
- Auto-pair trusted devices
- Discovery mode (mDNS / manual IP)
- Mirror notifications, reply from desktop, mute while gaming
- End-to-end encryption status

## Development

### PC Specs (reference)
Development machine: Intel Pentium G4400 @ 3.3GHz (2 cores), 11 GB RAM, Intel HD 510, CachyOS.
- ✅ Can build desktop locally (~10 min release build)
- ❌ Android builds are heavy → use CI or a more powerful machine

### CI/CD
GitHub Actions workflows:
- `ci.yml` — frontend type check + cargo check
- `build-desktop.yml` — Linux/Windows/macOS release bundles
- `build-arch.yml` — Arch Linux verification
- `build-android.yml` — Tauri Android APK
- `build-mobile.yml` — Expo type check + web export

## Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make changes and test
4. Submit a pull request

### Adding a new sync feature
1. Add message type to `core/src/protocol.rs`
2. Add handler in `src-tauri/src/lib.rs` (desktop) or `mobile/lib/` (mobile)
3. Add UI in `src/pages/` or `mobile/app/(tabs)/`

## License

MIT — see [LICENSE](LICENSE)

---

**Shift** — *Your devices, in sync.*  
Built with ❤️ by [dwip-the-dev](https://github.com/dwip-the-dev)