# What can "flowmusic.com" produce for the Wrapped 2026 soundtrack?

Research for issue #5 (sub-issue of #2). Checked 2026-12-10 against first-party pages.
I did not sign up or log in, so nothing here comes from inside the app.

## TL;DR

- **flowmusic.com does not serve a website.** Its DNS is hosted by Google (Google Domains
  nameservers, `v=spf1 -all`) but it has no A/AAAA record. The product the user means is
  almost certainly **Google Flow Music** at **https://www.flowmusic.app** (formerly Riffusion,
  then ProducerAI). `riffusion.com` 301-redirects to `producer.ai`, which 301-redirects to
  `flowmusic.app` (checked with `curl -I` on 2026-12-10).
- It generates **full-length songs with or without vocals** on Google DeepMind's
  **Lyria 3.5** model, by chatting with an AI "Producer". It has **stem splitting**, and
  **downloads in MP3, WAV or M4A on the free plan**.
- **Length and structure are set by the prompt**, not by settings: you can ask for a
  "2-minute song", use section tags (`[Verse]`, `[Chorus]`, `[Bridge]`) or timestamps
  (for example "Intro" and "Outro"). Lyria 3.5 goes up to about 3 minutes.
- **BPM is a prompt hint, not a setting or an output.** You can ask for "120 BPM". No
  documented feature reports the tempo or the beat grid, so detect the beats from the
  downloaded file (see below).
- **Vietnamese lyrics are unconfirmed.** Lyria "generates lyrics in the language of your
  prompt", but the only official language list (Lyria 3 in Gemini, Feb 2026) has 8
  languages and Vietnamese is not one of them. **An instrumental track avoids the question.**
- **Free plan is enough** for a one-off track: daily top-up credits, all core features.
  Paid plans start at $8/month.
- **Licence:** the Google Terms of Service and the Generative AI Prohibited Use Policy
  apply. Google says it "doesn't claim ownership of original content you create", and the
  user is responsible for following the law and third-party rights. No attribution is
  required. Nothing forbids using a track in a video posted to a private Discord server.

## What it is and who runs it

- The homepage `<title>` and JSON-LD name the product **"Google Flow Music"**. It describes
  itself as "a generative AI platform". Its features are Create song, Create music video
  (Veo), Playlists, and "Spaces" (vibe-coded instruments).
  Source: https://www.flowmusic.app/
- The homepage onboarding offers "Create music for videos" as a starting goal.
  It says: "Create full-length songs with rich musicality and dynamic vocals… our latest
  frontier music model, Lyria 3.5". Other features listed: "Stem split", "Audio effects",
  "Remix your audio", "Daily credits", "Unlimited downloads".
  Source: https://www.flowmusic.app/
- DeepMind's Lyria page links Lyria 3.5 to "Try in Google Flow Music".
  Source: https://deepmind.google/models/lyria/
- Google's blog (4 Sep 2026): Lyria 3.5 "is also available for artists and AI creatives in
  Google Flow Music". Source:
  https://blog.google/innovation-and-ai/products/gemini-app/better-tracks-lyria-gemini/
- `flowmusic.app/terms` and `/privacy` redirect to Google's own policies, so **Google
  LLC** is the operator.

## Genres, vocals and language

- **Genres:** open-ended text prompt. The homepage samples are tagged Pop, Electronica and
  R&B. DeepMind says Lyria spans "genres from pop to funk to Motown". Electronic, trap or
  phonk-style tracks for a gaming montage are plain prompts.
  Sources: https://www.flowmusic.app/, https://deepmind.google/models/lyria/
- **Vocals or instrumental:** both. The Gemini API docs say "you can prompt the model to
  produce instrumental-only tracks" (example: "Instrumental only, no vocals").
  Source: https://aistudio.google.com/docs/music-generation
- **Vietnamese lyrics:** *unconfirmed.*
  - The Gemini API docs: "Lyria 3.5 generates lyrics in the language of your prompt."
    They list no languages. Source: https://aistudio.google.com/docs/music-generation
  - The Lyria 3 launch in Gemini (18 Feb 2026) lists "English, German, Spanish, French,
    Hindi, Japanese, Korean and Portuguese", with "plans to expand… more languages".
    Source: https://blog.google/innovation-and-ai/products/gemini-app/lyria-3/
  - No Lyria 3.5 or Flow Music page lists languages.
  - **Implication:** a Vietnamese vocal might work, but pronunciation quality isn't
    promised. Test it with one free generation, or go instrumental.

## Length and structure

- Lyria 3.5 makes tracks "up to 3 minutes long", with "variable song lengths".
  Source: https://deepmind.google/models/lyria/
- Gemini API docs, for the `lyria-3.5` model: duration is "A couple of minutes
  (controllable using prompt)". You set it by "specifying it in your prompt (e.g., 'create
  a 2-minute song')" or by timestamps. "Exact duration can be influenced through your
  prompt", so expect it to be close to the target, not exact.
  Source: https://aistudio.google.com/docs/music-generation
- Structure:
  - "Use section tags like `[Verse]`, `[Chorus]`, and `[Bridge]`."
  - "You can specify exactly what happens at specific moments in the song using
    timestamps." The docs' example uses Intro and Outro labels.
  - The Lyria 3 Pro announcement says you can prompt for "intros, verses, choruses and
    bridges".
  - Sources: https://aistudio.google.com/docs/music-generation,
    https://blog.google/innovation-and-ai/technology/ai/lyria-3-pro/
- **Caveat:** these controls are documented for the Gemini API, which runs the same model.
  I could not check whether the Flow Music chat UI passes tags and timestamps through
  identically. It is prompt-driven ("Chat with Producer"), so it very likely accepts the
  same wording. If the exact length matters, trim or fade in the video renderer.

## Tempo, beats and stems

- **BPM:** no BPM field or parameter is documented. The API docs say to "Mention
  instruments, BPM, key, mood, and structure" in the prompt, and DeepMind's examples
  include "82 BPM". The response returns lyrics or a "JSON description of the song
  structure". The docs don't say it returns BPM, key or beat times.
  Sources: https://aistudio.google.com/docs/music-generation,
  https://deepmind.google/models/lyria/
- **Stems:** yes. "Split tracks into individual stems (like vocals and instruments)" is a
  Free-plan feature, and "Stem downloads" is in the plan comparison. The pricing page does
  not list which stems you get (for example a separate drum stem).
  Source: https://www.flowmusic.app/pricing
- **Getting beat timings (recommended regardless):**
  - Run beat detection on the downloaded WAV, for example Python `librosa`:
    `tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units="time")` returns the
    estimated tempo and the beat times in seconds.
    Source: https://librosa.org/doc/latest/api/generated/librosa.beat.beat_track.html
  - Prompting a fixed BPM (for example "128 BPM, steady four-on-the-floor") makes the grid
    regular and easy to verify.
  - Running detection on a drum stem, if one is offered, gives cleaner onsets.
  - Export the beat times to JSON for the video renderer to cut on.
  - The aubio and essentia libraries are alternatives for the same job.

## Export formats and quality

- Pricing FAQ: "Download your music in MP3, WAV, or M4A formats" on the Free plan. The plan
  table lists "Downloads (mp3, wav, m4a)". Source: https://www.flowmusic.app/pricing
- The API docs describe Lyria 3.5 output as "44.1 kHz high-fidelity stereo", MP3 by default
  or WAV on request. Flow Music's own page states no sample rate.
  Source: https://aistudio.google.com/docs/music-generation
- All Lyria audio carries an inaudible **SynthID** watermark. This has no practical effect
  on the video. Source: https://deepmind.google/models/lyria/

## Free vs paid (as listed on 2026-12-10)

Source: https://www.flowmusic.app/pricing

| Plan    | Monthly billing | Yearly billing | Credits                        | Concurrent generations |
|---------|-----------------|----------------|--------------------------------|------------------------|
| Free    | $0              | $0             | daily top-ups                  | 2                      |
| Starter | $8/mo           | $6/mo          | 3,000/mo (~600 songs) + top-ups | 8                      |
| Plus    | $24/mo          | $18/mo         | 10,000/mo (~2,000 songs) + top-ups | 12                  |
| Member  | $64/mo          | $48/mo         | 30,000/mo (~6,000 songs) + top-ups | 16                  |

- All plans have "All core features", including full-length songs, stems and MP3/WAV/M4A
  downloads.
- Paid plans are included with Google AI Plus, Pro and Ultra.
- Extra credit packs cost "$3 per 500 credits" and are for paid subscribers only.
- Eligibility: "18 or older in a supported region", signing in with a Google Account.
- **Not published:** the size of the daily free top-up, and whether Vietnam is a supported
  region. Check both when signing in.

## Licence for a private-Discord recap video

- Pricing FAQ, verbatim: "Your use of Google Flow Music—including original songs, music
  videos, and Spaces you create, download, or publish—is subject to the Google Terms of
  Service and the Generative AI Prohibited Use Policy. Consistent with the Google Terms of
  Service, Google doesn't claim ownership of original content you create, and you are
  responsible for ensuring your inputs and use of generated outputs comply with applicable
  laws and third-party rights." Source: https://www.flowmusic.app/pricing
- Google Terms of Service (effective 30 Jul 2026): "Some of our services allow you to
  generate original content. Google won't claim ownership over that content."
  Source: https://policies.google.com/terms
- Prohibited-use policy: https://policies.google.com/terms/generative-ai/use-policy. Its
  concerns are things like infringing IP and deceiving people about AI origin. A private
  friend-group recap is none of these.
- Neither the FAQ nor the Terms require attribution or separate commercial and
  non-commercial tiers.
- **Conclusion:** using a self-generated track in a one-off video in a private Discord
  server is allowed. Don't prompt it to imitate a named artist or reuse copyrighted lyrics.
  Lyria is designed not to mimic artists (see the Lyria 3 Pro blog post).

## Open points and caveats

- Nothing here was checked inside the logged-in app. Prompt-level control of length,
  sections and BPM is documented for the same Lyria 3.5 model via the Gemini API.
- Vietnamese vocal quality is unknown. Test it, or use an instrumental.
- Third-party blogs (not used as evidence) give the Riffusion → ProducerAI → Google Flow
  Music history and the Feb 2026 acquisition date. The redirect chain above is the
  first-hand evidence for the history.
