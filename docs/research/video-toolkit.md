# Which code-driven video toolkit fits Wrapped 2026?

Research for issue #4 (part of map #2). Checked on **2026-12-10** against official docs, licence files, GitHub repos and the npm/PyPI registries. Versions, dates and issue numbers are as of that day.

## The job

- A one-off vertical video (1080×1920, about 1–2 minutes) in Vietnamese, rendered entirely from code by one developer on Windows 11.
- Input: JSON exported from the SQLite database.
- Needs: animated number counters, bar and line charts, champion splash-art reveals, Vietnamese diacritics, transitions, and a music track (from flowmusic.com) with cuts on the beat.
- Output: an MP4 rendered locally. Deadline about 31 Dec 2026, so 3 weeks.

## Answer

**Use Remotion 4 (`remotion@4.0.549`).** Work out the beats beforehand with librosa in Python, write them to `beats.json`, and let the scenes snap their cut points to those frames.

**Runner-up: HyperFrames** (HeyGen, Apache-2.0). It's very active and built for AI agents, but it's young, ships changes daily and has open Windows render bugs right now.

Not recommended:
- **Motion Canvas:** no npm release since Dec 2024, and rendering only starts from a button in its editor.
- **Revideo:** MIT and headless, but quiet since July 2026.
- **Manim:** strong at maths and diagrams, weaker at social-video motion design.
- **MoviePy:** a video-editing library, not an animation tool; slow, and its maintainers say they need help.

## Comparison

| | Remotion | HyperFrames | Revideo | Motion Canvas | Manim CE | MoviePy |
|---|---|---|---|---|---|---|
| Latest release | 4.0.549, 2026-12-07 | 0.10.30, 2026-12-10 | 0.11.0, 2026-07-10 | 3.17.2, 2024-12-14 (npm) | 0.22.1, 2026-10-27 | 2.2.1, 2025-05-21 |
| Licence for this use | Free Licence: individuals free, commercial or not | Apache-2.0 | MIT | MIT | MIT | MIT |
| Authoring | React/TSX (HTML/CSS/SVG) | HTML + GSAP/CSS/Lottie | TS generator scenes (Motion Canvas fork) | TS generator scenes | Python | Python |
| Headless/CLI render | Yes (`npx remotion render`) | Yes (`npx hyperframes render`) | Yes (`renderVideo()`) | **No**: editor's RENDER button | Yes (CLI) | Yes |
| Audio in output | `<Audio>`, plus spectrum helpers | `<audio data-start…>` | `<Audio/>` with audio export | FFmpeg exporter muxes audio | `Scene.add_sound()` | Yes |
| Text shaping (Vietnamese) | Chromium; Google Fonts `vietnamese` subset | Chromium | Canvas 2D in Chromium | Canvas 2D in Chromium | Pango (ManimPango) | Pillow |
| Windows | Native `win32-x64` compositor; Chrome and FFmpeg bundled | Supported; **several open Windows render bugs** | Node + headless browser | Editor in browser | Supported (uv; may need MSVC build tools) | Supported |
| Agent support | Official Agent Skills | Agent-first; official skills and plugin | README says scenes are "plain TypeScript" for agents | None | None official | None official |
| Maintenance | Releases about weekly; commit today | Releases daily; created 2026-03 | Last commit 2026-07-15 | Last commit 2026-07-02 (docs domain) | Active; 0.30 alpha on 2026-11-22 | "Maintainers wanted!" |

## Findings by criterion

### Licence and cost for a private one-off

- **Remotion** isn't OSI open source. It has its own licence with two tiers. The Free Licence covers "an individual" and allows use "non-commercially or commercially for the purpose of creating videos" ([LICENSE.md](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md)). The FAQ says the Free and Company licences work the same, with unlimited local renders. Server-side (CLI) rendering sends no automatic telemetry ([licence FAQ](https://www.remotion.dev/docs/license/faq)).
- **Remotion 5.0** will change the licence slightly. The [PR "Prepare Remotion 5.0"](https://github.com/remotion-dev/remotion/pull/3750) is still open and npm `latest` is 4.0.549, so pin 4.x. The FAQ says the 5.0 telemetry requirement applies to "Remotion for Automators" customers, not Free Licence users.
- **HyperFrames:** the framework is Apache-2.0 ([repo](https://github.com/heygen-com/hyperframes)). Its hosted Studio has free and paid plans, which aren't needed here. The CLI collects telemetry; turn it off with `hyperframes telemetry disable`, `HYPERFRAMES_NO_TELEMETRY` or `DO_NOT_TRACK` ([`commands/telemetry.ts`](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/commands/telemetry.ts)).
- **Revideo** is MIT. It counts renders anonymously through PostHog; turn that off with `DISABLE_TELEMETRY=true` ([README](https://github.com/midrender/revideo)).
- **Motion Canvas, Manim CE and MoviePy** are MIT (GitHub licence metadata).
- None of these costs money for this project.

### Vertical 1080×1920

Every option sets width and height freely:
- Remotion: on the `<Composition>`, or returned from `calculateMetadata`.
- HyperFrames: `data-width` / `data-height` on the root composition.
- Motion Canvas: the Resolution setting. Its docs warn that "animations will not scale with changes in resolution" ([rendering docs](https://motioncanvas.io/docs/rendering/)).
- Manim: `pixel_width` / `pixel_height` in the config.

### Driving scenes from JSON

- **Remotion:** `calculateMetadata()` (v4.0.0+) gets the props and can return new `props` along with `durationInFrames`, `fps`, `width` and `height`. The video's length can therefore come from the data and the beat grid ([data fetching](https://www.remotion.dev/docs/data-fetching)). A JSON file can also simply be imported, or passed with `--props`.
- **HyperFrames:** plain HTML/JS, so JSON can be loaded or inlined. Timing is set in `data-start` / `data-duration` attributes ([README](https://github.com/heygen-com/hyperframes)).
- **Revideo:** documents "parameterized videos" ([docs](https://midrender.com/revideo/docs)).
- **Manim and MoviePy:** ordinary Python reads the JSON.

### Audio and beat sync

- **No candidate detects beats itself.**
  - Remotion's `@remotion/media-utils` has `getAudioData`, `useWindowedAudioData` (.wav only), `visualizeAudio` and `visualizeAudioWaveform`. These give per-frame spectrum values, but the docs describe no beat detection ([audio visualization](https://www.remotion.dev/docs/audio/visualization)).
  - Motion Canvas's FFmpeg exporter muxes the project audio and supports an offset ([`FFmpegExporterServer.ts`](https://github.com/motion-canvas/motion-canvas/blob/main/packages/ffmpeg/server/FFmpegExporterServer.ts)).
  - Manim has `add_sound(sound_file, time_offset=0, gain=None)` ([Scene docs](https://docs.manim.community/en/stable/reference/manim.scene.scene.Scene.html)).
- **Plan: detect beats once, offline.** librosa 1.0.1 (released 2026-11-12, ISC licence, Python ≥ 3.12) provides `librosa.beat.beat_track(*, y, sr, …, units="frames"|"samples"|"time")`, which returns `(tempo, beats)` ([source at tag 1.0.1](https://github.com/librosa/librosa/blob/1.0.1/librosa/beat.py)).
  - In 1.0 the arguments are keyword-only, so older examples that pass `y` positionally will fail.
  - Use `units="time"` and write the beat times to `beats.json`.
  - Convert each time to a frame with `Math.round(t * fps)` and start each scene on a chosen beat.
  - The music comes from an AI generator, so its tempo should be steady. Check the beat grid by ear once in the Remotion Studio preview.
- **Playing the track:** in Remotion, use an `<Audio>` from `@remotion/media` across the whole composition. In HyperFrames, use an `<audio data-start="0">` element.

### Animation expressiveness: counters, charts, image reveals, transitions

- **Remotion: everything is React and CSS, driven by frame number** (`useCurrentFrame`, `interpolate`, `spring`).
  - Counters: compute the number from the frame.
  - Charts: plain SVG bars and paths whose length or `stroke-dashoffset` is interpolated. `@remotion/shapes` adds SVG shape primitives. There's no official chart package, so the charts are hand-written.
  - Splash reveals: `<Img>` with an animated `clip-path`, `transform` or mask.
  - Transitions: `@remotion/transitions` provides `<TransitionSeries>` and 21 presentations, including `fade`, `slide`, `wipe`, `flip`, `clock-wipe`, `iris`, `cross-zoom`, `zoom-blur`, `film-burn` and `push-cut` (from the package's `exports` in 4.0.549).
- **HyperFrames:** anything GSAP, CSS, Lottie or Three.js can do, as long as it's seekable. It also ships about 450 ready-made registry blocks, including charts, kinetic type and transitions ([README](https://github.com/heygen-com/hyperframes)). For a Wrapped-style video this may be the strongest starting kit of any candidate.
- **Revideo and Motion Canvas:** imperative generator timelines (`yield* …`), a very good fit for tightly choreographed motion. Charts and counters are built by hand.
- **Manim:** has `BarChart`, `Axes` and value trackers, so counters and charts come easily. Its look is "maths explainer", and photo-heavy, TikTok-style design takes more effort.
- **MoviePy:** composites clips and effects. It has no tweening system, so every animation is a per-frame function by hand.

### Vietnamese text

- **Browser-based tools (Remotion, HyperFrames, Revideo, Motion Canvas)** shape text with Chromium, which handles Vietnamese stacked diacritics such as "ằ" and "ữ" correctly.
  - With Remotion, `@remotion/google-fonts` lets you choose subsets. Its generated `BeVietnamPro` module lists a `vietnamese` subset with its own WOFF2 files, and `loadFont()` "automatically blocks the render until the font is ready" ([loadFont](https://www.remotion.dev/docs/google-fonts/load-font); [package source on unpkg](https://unpkg.com/@remotion/google-fonts@4.0.549/dist/esm/BeVietnamPro.mjs)).
  - Load the font with `subsets: ['vietnamese', 'latin']`. This repo already has fonts under `assets/fonts/`, which could also be loaded locally with `@remotion/fonts` or `staticFile`.
- **Manim** shapes text with Pango through ManimPango (`manimpango>=0.7.0` is a dependency of manim 0.22.1), which also handles Vietnamese.
- **MoviePy** draws text with Pillow. That works with a TTF that has Vietnamese glyphs, but its shaping is more basic.

### Rendering on Windows and speed

- **Remotion** publishes a native `@remotion/compositor-win32-x64-msvc` 4.0.549 (os `win32`, cpu `x64`). It ships its own Chrome and FFmpeg ([Linux deps page](https://www.remotion.dev/docs/miscellaneous/linux-dependencies) says "Remotion ships with its own binaries of Chrome and FFmpeg"), so nothing else needs installing besides Node.
  - Rendering runs in parallel across tabs. Tune it with `--concurrency`, and `npx remotion benchmark` picks the value ([performance](https://www.remotion.dev/docs/performance)).
  - The docs warn that CSS `filter: blur()` and `box-shadow` are GPU-heavy. Pre-blur images if renders get slow.
  - Open Windows issues: 7, none of them blocking a basic render. The closest is #11393, a `<Video>` stall, and this project uses no video clips.
- **HyperFrames** needs Node ≥ 22.19 and FFmpeg (npm `engines`; README). Open Windows issues at the time of writing:
  - #9747 (2026-12-09): "every ffprobe call fails … even on a fresh init project".
  - #9033: a render aborts when a parent PID is reused.
  - #4060: a disk-headroom check estimates about 16 GB for 1 minute of 1080p and rejects ordinary renders.
  - #9143: console windows flash during renders.

  Some recent PRs target Windows (#9751, #9820), so these may be fixed soon. Today, though, they put the deadline at risk.
- **Motion Canvas** renders frames from inside its browser editor. That's a manual step, which goes against the "entirely from code" goal.
- **Manim** installs on Windows with uv. It may need the MSVC "Desktop development with C++" build tools ([install guide](https://docs.manim.community/en/stable/installation/uv.html)). Cairo rendering runs on the CPU.
- **Speed was not measured here.** 90 s at 30 fps is 2,700 frames. Any of the browser-based tools should render that in minutes on a desktop, but that's an estimate, not a benchmark.

### Maintenance

From the GitHub API and the registries on 2026-12-10:
- **Remotion:** releases about weekly (4.0.547 on 11-24, 4.0.548 on 11-30, 4.0.549 on 12-07); last commit today; about 79k stars.
- **HyperFrames:** repo created 2026-03-10; about 98k stars; releases daily (0.10.30 today). The API changes quickly.
- **Revideo:** moved from `redotvideo/revideo` to `midrender/revideo`. 0.11.0 came out 2026-07-10 and the last commit was 2026-07-15. It's now the engine behind a company product, Midrender.
- **Motion Canvas:** the newest GitHub tag is `v3.18.0-alpha.0` (2025-02-16) and npm `latest` is still 3.17.2 (2024-12-14). The only 2026 commit is a docs-domain change on 2026-07-02. Treat it as dormant.
- **Manim CE:** active; 0.22.1 (2026-10-27) and 0.30.0a1 (2026-11-22).
- **MoviePy:** 2.2.1 (2025-05-21). The README says "Maintainers wanted!" and that it is "slower than using ffmpeg directly".

### Learning curve and AI coding agents

- **Remotion** is React and CSS, the most widely known stack of all the candidates. It also has official Agent Skills: `/remotion-best-practices`, `/remotion-create`, `/remotion-markup`, `/remotion-render`, `/remotion-multimedia` and others. Install them with `npx remotion skills add` or `npx create-video@latest --skills` ([AI skills](https://www.remotion.dev/docs/ai/skills)). An agent can write it well: plenty of examples exist, and the frame-driven model is easy to check.
- **HyperFrames** is designed for agents from the start: skills, a Claude Code plugin, lint and preview commands, and a `/remotion-to-hyperframes` porting skill. Plain HTML and GSAP is also easy to learn.
- **Revideo and Motion Canvas** use a generator-timeline style that's elegant but less common. There's less training data for agents, and none of the 2026 tooling.
- **Manim** is easy if you know Python, but agents mostly know the maths-explainer idioms.

## Why Remotion, and why HyperFrames is second

1. **Low risk with 3 weeks left.** Remotion is mature, released every week, and ships Windows binaries with Chrome and FFmpeg bundled. A fresh project on Windows renders with `npx remotion render`.
2. **Every requirement maps to a documented API:**
   - JSON in: `calculateMetadata` or an import.
   - Counters, charts and reveals: `interpolate`/`spring` with SVG and CSS.
   - Transitions: `@remotion/transitions`.
   - Music: `<Audio>`.
   - Vietnamese: the `vietnamese` subset in `@remotion/google-fonts`.
   - Vertical output: set width and height on the `<Composition>`.
3. **Licence is fine.** An individual uses the Free Licence: no cost and no telemetry on CLI renders.
4. **Agent-friendly.** It has official Agent Skills and uses the most common web stack.

**HyperFrames** is the runner-up. Its ready-made chart, kinetic-type and transition blocks could make a more polished Wrapped video faster, and the licence (Apache-2.0) is cleaner. It loses on risk: it's nine months old, releases every day, and on 2026-12-09 had an open bug where ffprobe fails on every call in a fresh project on Windows. If Remotion turns out wrong, try HyperFrames with a pinned version after checking that #9747 is fixed.

## Caveats and follow-ups for later tickets

- Pin `remotion` and every `@remotion/*` package to the same exact 4.0.x version. Don't upgrade to 5.0 during the project.
- Beat sync relies on librosa's estimate. Check it by ear in Studio. If the generated track has tempo drift, use the `beats` array as returned rather than a fixed BPM grid.
- Champion splash art: decide between the server's `data/artwork` and Data Dragon in the art-direction ticket. Either way, download the images first and load them with `staticFile()` so renders don't depend on the network.
- Render speed on the target machine hasn't been measured. Run `npx remotion benchmark` once the first scene exists.
- Codec patents: Remotion's FAQ notes that its licence doesn't cover H.264/AAC patents. That doesn't matter for a private post to Discord.
