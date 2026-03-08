# 🎵 Audio Folder

Place your music file here before opening the project.

## Required filename

```
merry-christmas-mr-lawrence.mp3
```

The file **must** be named exactly as above (lowercase, hyphens).

## Where to get the song

Search for the **piano / instrumental** version of:

> **"Merry Christmas, Mr. Lawrence"** — Ryuichi Sakamoto (1983)

Suggested sources:
- **YouTube → MP3**: Use a YouTube audio downloader (yt-dlp, etc.)
  - Search: "Merry Christmas Mr Lawrence piano Ryuichi Sakamoto"
- **Spotify / Apple Music**: Download via a licensed app, then locate the file
- **Free MIDI renderings**: Sites like Musescore.com often have piano-only MP3 exports
- **Your own CD rip**: The original soundtrack album is "Merry Christmas, Mr. Lawrence OST" (1983)

## Optional OGG version

For broader browser support you can also provide:

```
merry-christmas-mr-lawrence.ogg
```

The `<audio>` element in `index.html` will prefer the `.mp3` and fall back to `.ogg`.

## Volume

Volume is controlled in `js/music.js` — look for `fadeAudio(0, 0.55, 2000)`.
Change `0.55` (55%) to any value between 0 and 1.
