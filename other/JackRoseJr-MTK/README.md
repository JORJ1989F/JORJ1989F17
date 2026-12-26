# Music Toolkit

157 music tools in one page: drum machine, synths, ear trainers, theory explorers, practice tools and more. Everything runs in the browser and nothing is uploaded anywhere.

**Use it online: https://jackrose2029.github.io/MusicToolkit/**

## Downloads

Every version runs the same Music Toolkit. Pick the one for your device.

| Platform | Download | Notes |
|---|---|---|
| Web (GitHub Pages) | [Open the live site](https://jackrose2029.github.io/MusicToolkit/) | Nothing to install. The page is served from this repository's root. |
| Windows | [MusicToolkit-Windows.zip](downloads/MusicToolkit-Windows.zip) | Unzip, then run `START HERE - Windows.bat`. |
| Mac | [MusicToolkit-Mac.zip](downloads/MusicToolkit-Mac.zip) | macOS 11 or later, Intel and Apple silicon. Not signed by Apple, so the first launch is right-click, then Open. See the README inside. |
| Linux | [MusicToolkit-Linux.zip](downloads/MusicToolkit-Linux.zip) | amd64 and arm64. Run `run.sh`, or `install-menu.sh` to add it to your app menu. |
| Android (project) | [MusicToolkit-Android-Project.zip](downloads/MusicToolkit-Android-Project.zip) | Android Studio / Gradle project, with a GitHub Actions workflow that builds the APK. |
| iPhone (project) | [MusicToolkit-iPhone-Project.zip](downloads/MusicToolkit-iPhone-Project.zip) | Xcode project (generated from `project.yml`), with a GitHub Actions workflow. |
| Source | [MusicToolkit-Source.zip](downloads/MusicToolkit-Source.zip) | One file per tool, plus `build.py` to join them into `index.html`. Also browsable in [`source/`](source/). |
| GitHub Pages package | [MusicToolkit-GitHubPages.zip](downloads/MusicToolkit-GitHubPages.zip) | The files that make up the live site, in case you want to host your own copy. |

All the zips are also listed on the [downloads page](https://jackrose2029.github.io/MusicToolkit/downloads/).

The Android and iPhone downloads are projects, not ready-to-install apps. They need to be built first, and the README inside each one explains how.

## What is in this repository

| Path | What it is |
|---|---|
| `index.html`, `favicon.svg`, `.nojekyll` | The live GitHub Pages site |
| `downloads/` | The distribution zips and a downloads page |
| `source/` | The unbundled source code |
| `CREDITS.md` | Credits |

## Good to know

- GitHub Pages uses HTTPS, so the microphone tools (tuner, recorder, vocal range, sight-singing and others) and MIDI keyboards work there. The browser asks permission the first time.
- Saved work (patterns, settings, practice log, scores) is stored in your browser on each device. Use **Export & Backup** in the toolkit to move it between devices.
- MP3 export and PDF saving download a small library from cdnjs the first time you use them, so they need an internet connection.
- Fonts load from Google Fonts; without a connection the page falls back to system fonts.

## Rebuilding the page from source

```
cd source
python3 build.py
```

This joins `head.html`, the files in `js/` and `tail.html` into `source/index.html`. The live `index.html` at the repository root also carries the favicon link, description and credit lines in its `<head>`, which `head.html` does not have yet, so add those before replacing the live page with a rebuilt one.

## Credits

Produced by Jack Orville Rose Jr
