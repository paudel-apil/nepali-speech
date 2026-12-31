# Speech site: locked design

Version 1, locked 28 December 2026.

## The idea
Nepali, out loud. Each model is one Nepali word, and the word rings outward like sound. The mood is a late-night 1970s soul record sleeve: grown-up, dark, elegant and loud.

| Word | Meaning | Model | How it echoes |
|---|---|---|---|
| सुन | listen | Speech recognition | Tight, fine rings, like record grooves |
| बोल | speak | Speech synthesis | Thick, loud bands. Also the opening image |
| को? | who? | Speaker diarization | Two sets of rings that collide |
| लेख | write | Transliteration | The word drags its colours behind it |

## Colour
| Name | Hex | Use |
|---|---|---|
| Black | #100a0c | Main ground |
| Wine | #4b0d1e | Second ground, for alternate sections |
| Vermilion | #e2441d | The one loud colour: buttons, what is playing, first speaker |
| Rose | #d8918c | Second speaker, small labels on wine, inner rings |
| Bone | #efe2cd | Text and lettering |

Support tones, never used for text: #1f0a10, #2e0b15 and #571024 (quiet rings), #6b3040 and #7c3547 (thin lines, unplayed waveform). Words not spoken yet are #856a68.

## Type
- **Rozha One**: titles, Nepali display lines and big numbers.
- **Anek Devanagari** 400 and 600: everything you read, in both scripts.
- Other scripts: Anek Bangla, Gujarati, Tamil and Telugu, and Mukta Mahee for Gurmukhi, all at 600.
- Desktop title 132px, section titles 104px, body 21 to 26px. Phone title 76px, section titles 64px, body 17 to 20px. Nothing below 15px.

## Rules
- Dark only. Sections alternate between black and wine.
- Square corners and 2px lines. The only circle is the play button.
- No faces, eyes, mascots, bubble lettering, gradients or drop shadows.
- Ribbons show who is speaking: a ribbon swells while its voice talks.
- Each voice has a line mark drawn from its own scores: more petals for faster speech, deeper petals for more errors, more twist for a more natural sound.
- Echo rings may move with sound. They stay still when a visitor asks for reduced motion.
- Touch targets are at least 44px.

## Still to decide
- The site's name. आवाज is a stand-in.
- Which scripts the universal model supports, and in which direction.
- Real clips for diarization and transliteration. The current ones are samples.

The voice scores in `js/content.js` come from the published [nepali_tts](https://huggingface.co/paudelapil/nepali_tts) model page.

Fonts are under the SIL Open Font License.
