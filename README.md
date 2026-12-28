# Nepali, out loud

A site for Nepali speech and language models: speech recognition, speech synthesis, speaker diarization and transliteration.

It is a plain static site. There is nothing to install and no build step.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add your recordings and models

Everything you are likely to change is in `js/content.js`.

- **Recordings:** put the file in an `audio/` folder and write its path in `audio`. Until then, that demo runs as a silent preview and the page says so.
- **Word timing:** for the speech recognition demo, list when each word starts in `LISTEN.at`.
- **Diarization:** replace `WHO.turns` with the model's output: who speaks, from when, to when, and what they say.
- **Transliteration:** replace the sample lines in `WRITE` and `UNIVERSAL`.
- **Models:** write the address in `RELEASE` and a "Get the model" button appears.
- **Work in progress card:** change `SITE.progress` to `false` when the models are out, and the card under the titles disappears.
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
| `docs/design.md` | The design rules |

Lettering is drawn from Rozha One. Fonts load from Google Fonts and are under the SIL Open Font License.
