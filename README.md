# Nepali, out loud

A site for Nepali speech and language models: speech recognition, speech synthesis, speaker diarization and transliteration.

## The models

| Model | Status |
|---|---|
| Speech recognition | Out: [nepali_asr](https://huggingface.co/paudelapil/nepali_asr) |
| Speech synthesis, 24 voices | Out: [nepali_tts](https://huggingface.co/paudelapil/nepali_tts) |
| Speaker diarization | In progress; the demo is a sample |
| Transliteration | In progress; the demo is a sample |

Test scores, training data and limitations are on each model's page.

On real phone calls (NepTel v0.2, 78 segments), nepali_asr gets 36.7% of words wrong, against 45.2% for the AI4Bharat model it was fine-tuned from. On clean read speech the two are about level.

## The site

It is a plain static site. There is nothing to install and no build step.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add your recordings and models

Everything you are likely to change is in `js/content.js`.

- **Recordings:** files live in `audio/`, and `audio` in `js/content.js` holds each path. A demo without one runs as a silent preview and the page says so.
- **Word timing:** for the speech recognition demo, `LISTEN.at` lists when each word starts, in seconds.
- **Diarization:** replace `WHO.turns` with the model's output: who speaks, from when, to when, and what they say.
- **Transliteration:** replace the sample lines in `WRITE` and `UNIVERSAL`.
- **Models:** write the address in `RELEASE` and a "Get the model" button appears.
- **Work in progress card:** change `SITE.progress` to `false` when every model is out, and the card on the home page disappears.
- **Name:** `SITE.name`. The large lettering at the foot of the home page is drawn from `js/words.js`.

If the site's address changes, update it in the `og:url`, `og:image` and `canonical` lines of both pages, so shared links keep showing the picture.

## Files

| Path | What it does |
|---|---|
| `index.html`, `voices.html` | The two pages |
| `js/content.js` | Text, samples, recordings, links and voice scores |
| `js/art.js` | Echo lettering, voice marks, ribbons and the player |
| `js/home.js`, `js/voices.js` | How each page behaves |
| `css/style.css` | Colours, type and layout |
| `audio/` | The recordings, all made with nepali_tts |
| `docs/design.md` | The design rules |

Lettering is drawn from Rozha One. Fonts load from Google Fonts and are under the SIL Open Font License.
