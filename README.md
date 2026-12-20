# Азбука

Learn to read Russian. A small, dark, offline-capable web app (PWA) with letter-sound quizzes, word and sentence practice, tracing, and spaced review.

- **10,000+ words** and **1,000+ sentences**, each with stress marks, transliteration and an English meaning
- Letters unlock in groups, and words and sentences only use letters you have unlocked
- Spaced repetition, daily goal and streak calendar
- Works offline and can be installed to the home screen
- No build step, no dependencies, no tracking. Progress is stored in your browser's `localStorage`

## Run locally

It is a static site. Serve the folder with any web server (a service worker needs `http://localhost`, not `file://`):

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy with GitHub Pages

1. Push these files to the root of a GitHub repository (branch `main`).
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the app is live at `https://<your-username>.github.io/<repository-name>/`.

The `.nojekyll` file tells GitHub Pages to serve the files as they are.

## Updating the app

When you change `index.html` or other files, bump the cache name in `sw.js` (`const V='azbuka-vNN'`). Installed copies will pick up the update the next time they are opened online.

## Project layout

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: styles, data and code |
| `sw.js` | Service worker for offline use |
| `manifest.webmanifest` | Install metadata |
| `icons/` | App icons |
| `.nojekyll` | Disables Jekyll on GitHub Pages |

Word and sentence lists live in `index.html` as `W` (words) and `SEN` (sentences), one entry per line in the form `stressed'form|transliteration|English`. An apostrophe after a vowel marks stress.

## Data and attribution

The word list was built from the Russian entries of the English Wiktionary, via the [Wiktionary-Dictionaries](https://github.com/Vuizur/Wiktionary-Dictionaries) project (extracted with [kaikki.org](https://kaikki.org) / Wiktextract), and ranked with [wordfreq](https://github.com/rspeer/wordfreq). Wiktionary content is available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) and the GFDL, so if you reuse or redistribute the word data, keep this attribution and share it under the same terms.

Most of the sentences were written for this project. Stress marks and translations may contain mistakes, so please open an issue or pull request if you spot one.

## Reading practice (v39)

The Reading tab includes 15 signs and 15 short paragraphs. These independent exercises use the full alphabet. Start a timed read, tap Done reading, then answer a comprehension question. Leaving the tab cancels an active timer. A completed answer counts toward the daily goal.

The app keeps the latest 100 attempts per category in the existing azbuka2 local storage entry. Average sign time and paragraph speed include correct answers only. Paragraph speed uses total words divided by total minutes. Accuracy includes every attempt. Times are self-reported by tapping Done.

Adaptive mode is enabled by default for words, sentences and reading. Three consecutive correct answers move up one level and one miss moves down one level, within Easy to Hard. A missed reading returns for review after two intervening attempts. In quizzes, a missed item returns after two other questions if there is space in the round. The existing end-of-round mistake review remains available. Select a fixed level for manual practice. Word and sentence quizzes retain the original unlocked-letter filtering and fallback pools.

To upgrade an existing v38 deployment, replace index.html and sw.js together at the same path. Keep browser data intact to retain saved progress.

## Alphabet controls (v40)

Unlock all letters or individual groups in Alphabet. Already available groups show Unlocked. Manual unlocks persist without changing mastery, review dates or reading statistics. To upgrade from v39, replace index.html and sw.js together.

## Dark redesign (v41)

Deploy the entire archive contents to the existing GitHub Pages root, including fonts/ and icons/. Keep the same URL for existing browser progress. The default Manrope and PT Serif files are bundled with licenses in fonts/. Additional typeface choices may need an internet connection the first time. The sliders button opens typeface preferences. On phones the chart button jumps to progress.
