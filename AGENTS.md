# 📐 Animation Template & Pipeline — Kilo Agent System

This project uses the [Animation Template for LLM Training](https://github.com/rifaterdemsahin/animation-template-llm-training) with the Kilo agent system.

## ⚡ Kilo Commands

| Command | Purpose |
|---|---|
| `/pipeline "<topic>"` | Full pipeline: generate assets + render all videos |
| `/render [scene]` | Render-only: render Remotion MP4s from existing assets |
| `/generate-assets "<topic>"` | Generate SVG + narration + MP3 via Gemini |
| `/serve` | Start Flask dev server (port 5177) |

## 🤖 Kilo Agents

| Agent | Purpose |
|---|---|
| `remotion-dev` | Remotion composition development, debugging, scene creation |
| `infographic-builder` | SVG infographic generation, narration scripts, API calls |

## 🎬 Video Pipeline: Show Don't Tell — ≤7 Words, Symbols & Graphics Only

Each video MUST explain concepts visually — symbols, icons, diagrams, animated graphics. Max 7 words of on-screen text per concept. No paragraphs, no voiceover explaining what the viewer can see.

## 🎨 Generate Visual Assets

Use the Flask server (server.py on port 5177) via its Gemini API endpoints:
- POST /api/generate/infographic — creates SVG infographics
- POST /api/generate/audio — creates narration scripts

Save to `generated-assets/`.

## 🎬 Render Remotion Video

Compositions accept:
- `svgData` (string, SVG markup via data URI as background `<Img>`)
- `audioSrc` (path to MP3 as `<Audio>`)
- `script` (narration text for overlay)

```bash
cd remotion && npm install && npm run render:all
```

## 📁 Remotion Scene Structure

```
remotion/
├── package.json
├── src/
│   ├── Scene1_Intro.tsx
│   ├── Scene2_NaiveFails.tsx
│   ├── Scene3_ResilientSucceeds.tsx
│   ├── Scene4_Metrics.tsx
│   ├── Scene5_Conclusion.tsx
│   └── FullVideo.tsx
└── exports/
    ├── scene1-intro.mp4
    ├── scene2-naive.mp4
    ├── scene3-resilient.mp4
    ├── scene4-metrics.mp4
    ├── scene5-conclusion.mp4
    └── full-video.mp4
```

## 🎨 Color Story

cyan → violet → green → red (neutral → warning → success → emphasis)

## ✏️ Show Don't Tell

≤7 words maximum on-screen text per concept. Icons, arrows, and color-coded flows convey the message.

## 🔧 Environment

- Node.js 20+
- Remotion 4.x
- Python 3.x (for Flask server)
- ffmpeg (for audio conversion)
