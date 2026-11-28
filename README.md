<p align="center">
  <img src="src-tauri/icons/app-icon-source.svg" width="120" alt="DailyBoard logo" />
</p>

# DailyBoard

A minimalist productivity tool designed for managing tasks and organizing daily execution.

DailyBoard was originally created as a way to learn Rust and explore desktop application development. The application is built with a **Tauri + Rust backend** hand coded from scratch and front-end developed with assistance from **Claude Code**. (for **V1**)

For **V2** and future changes **Claude Code** will be used to expedite the feature additions to the app. All back-end logic will be mine unless explicitly pointed out by the comments. 

The goal of DailyBoard is to provide a simple, focused task management experience without unnecessary complexity.

## Install (Nix)

Requires Nix with [flakes enabled](https://nixos.wiki/wiki/Flakes).

```bash
# Install to your profile (adds to GNOME Activities launcher)
nix profile install github:asr41/DailyBoard

# Or run without installing
nix run github:asr41/DailyBoard
```

To uninstall:

```bash
nix profile remove dailyboard
```

## Install (Windows/Mac)

Download the latest installer from the [Releases page](https://github.com/asr41/DailyBoard/releases):

**Windows**
- `DailyBoard_<version>_x64-setup.exe` — NSIS installer (recommended)
- `DailyBoard_<version>_x64_en-US.msi` — MSI installer

**Mac**
- `DailyBoard_<version>_aarch64.dmg`

## Tech Stack

- **Backend:** Rust + Tauri
- **Frontend:** React
