# Surer Studio

A polished front-end workspace for creating Bangla AI music, cover art, and YouTube-ready release packs with Hugging Face Inference API.

![Surer Studio](https://img.shields.io/badge/Bangla%20AI%20music-Surer%20Studio-7258e8)

## What is included

- **Audio mode** — describe a Bangla or bilingual song and generate an audio file with `facebook/musicgen-small`.
- **Thumbnail mode** — turn the same creative direction into a downloadable cover image with Stable Diffusion XL.
- **Music video mode** — a video-pack workflow for combining a generated track, thumbnail, and metadata before editing/exporting.
- **3–4 minute release planning** — 03:00, 03:30, and 04:00 presets, with 03:30 selected for the starter project.
- **Bangla inspiration library** — searchable starter prompts for lo-fi pop, Baul fusion, cinematic ballad, folk ambient, and Dhaka electronica.
- **YouTube export workspace** — title, description, tags, thumbnail preview, publishing checklist, and a release-pack download action.
- **Local-first token connection** — the Hugging Face access token is stored in `localStorage` for this demo.

## Run locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in your terminal. The app also works as a static build:

```bash
npm run build
npm run preview
```

## Connect Hugging Face

1. Create a Hugging Face access token with **Inference** permission at <https://huggingface.co/settings/tokens>.
2. In Surer Studio, choose **Connect Hugging Face** or open **Settings → Hugging Face**.
3. Paste the token and save it. It is kept only in this browser.
4. Choose Audio or Thumbnail mode and generate.

The browser calls these Hugging Face endpoints:

- `facebook/musicgen-small` for text-to-music audio
- `stabilityai/stable-diffusion-xl-base-1.0` for thumbnail images

> **Production note:** do not expose a long-lived Hugging Face token in a public browser app. Move the calls into a small server-side proxy, add rate limiting, and keep `HF_TOKEN` in server environment variables. The current client-side connection is intentionally convenient for a local prototype.

## YouTube publishing

The UI prepares title, description, tags, audio, and thumbnail metadata. Direct publishing needs a server-side YouTube Data API OAuth flow; this project does not pretend to upload without that consent. For production:

1. Create Google OAuth web credentials.
2. Request the YouTube upload scope.
3. Handle OAuth and token refresh on your server.
4. Upload the rendered MP4 with `videos.insert`, then set the thumbnail with `thumbnails.set`.

The **Download pack** action is the safe local handoff for editing and manual upload today.

## Creative and rights checklist

- Write your own Bangla lyrics or use lyrics you have permission to publish.
- Review generated audio for accidental similarity, samples, and model/provider terms before uploading.
- Label AI-assisted work clearly when a platform or distributor requires it.
- YouTube generally expects a video file. Audio plus thumbnail alone is not an MP4; assemble them in an editor or a server-side FFmpeg job for the music-video path.

## Stack

Vite, semantic HTML, modern CSS, vanilla JavaScript, Web Audio API for the local preview, and Hugging Face Inference API.
