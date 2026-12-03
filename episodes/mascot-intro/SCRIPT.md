# Meet Noir

**Logline:** A twenty-second introduction to Noir — the pixel-art character who carries the studio's films.
**Audience:** Someone who has seen a Noir Studio film but does not know who the character is. No prior knowledge assumed.
**Format:** reel — 9:16, because this is a social introduction and the character is a vertical silhouette.
**Runtime target:** 20 s
**Structure:** B (launch), adapted: the character is the finished result.
**Cold open:** contrast — the first frame is the character, not the logo. It proves the subject immediately.

## Beat sheet

| # | Scene id | Shot | Seconds | On screen | Narration | Notes |
|---|---|---|---|---|---|---|
| 1 | hello | mascot (`wave`) | 2.0 | Say hello to Noir. | — | Greeting pose; eyes are the only color. |
| 2 | name | big-statement | 4.0 | Studio mascot / Pixel art. / Headphones on. / Two glowing eyes. | — | One look, three facts. The kicker is the frame's one accent. |
| 3 | skeptical | mascot (`cross-arms`) | 1.6 | Skeptical. | — | Pose montage starts. |
| 4 | thinking | mascot (`thinking`) | 1.6 | Thinking. | — | Question mark effect stays on. |
| 5 | sold | mascot (`thumbs-up`) | 1.6 | Sold. | — | Sparkle effect stays on. |
| 6 | range | stat-slam | 3.0 | 20 poses / one character, one reference sheet | — | Proof: the character has range. |
| 7 | difference | big-statement | 4.0 | A character, / not a *logo*. | — | The turn. No kicker: "*logo*" is the frame's one accent. |
| 8 | close | end-card | 4.0 | The studio, in one character. / Follow the build / @noirstudio | — | One ask. |

Transitions overlap, so the real runtime is about 19.7 s, not the sum of the
seconds column. `npm run check` is the source of truth.

## Narration script

None. Noir does not speak: the character reads through poses, and the film is
scored with the studio bed plus cues. This also keeps the episode runnable
without an ElevenLabs key.

## Cue sheet sketch

| at (s) | cue | for |
|---|---|---|
| 0.1 | whoosh-soft | hello enters |
| 1.7 | sparkle | the name lands |
| 5.5 | pop | skeptical |
| 6.9 | pop | thinking |
| 8.3 | pop | sold |
| 9.6 | transition-soft | into the stat |
| 10.1 | click | 20 poses settles |
| 12.3 | whoosh-soft | the turn |
| 15.8 | whoosh-soft | close enters |
| 16.3 | sparkle | lockup |
| 17.0 | impact | end card lands |

## What this film deliberately does not do

- **It does not show all twenty poses.** That is `mascot-poses`, a silent
  reference film. Three poses here prove range without turning into a catalogue.
- **It does not explain the engine.** That is `demo-engine`. This film's only
  job is the character.
- **It does not give Noir a voice.** No voiceover, no dialogue, no lip sync.
- **It does not put gold and the ice-blue eyes in the same frame.** The mascot
  scenes stay on the character palette; gold appears only in the type scenes.
