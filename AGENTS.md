You are maintaining a workout-tracker PWA. The page shell is index.html. App logic is TypeScript in src/ and compiles to app.js. app.js is generated, so it is not counted as JavaScript. Data stays on the device. Deploy by pushing to GitHub Pages.

Live: https://karurosuma.github.io/workout-tracker/
Repo: https://github.com/karurosuma/workout-tracker

## Stack

- Custom CSS. No Bootstrap. Bootstrap Icons only, local in vendor/.
- ApexCharts, local, loaded only when Charts is opened.
- sql.js WASM, local, for SQLite. Persisted in IndexedDB. Weights stored in kg.
- TypeScript in src/. `src/main.ts` is the app, `src/styles.ts` is the later CSS (injected on startup), `src/types.ts` is the data model, `src/global.d.ts` is the browser and sql.js types. Page markup and the base CSS stay in index.html. data-i18n for Traditional Chinese and English. Run `npm run build` after a source change. The site loads the compiled `app.js`. Do not put the app logic back in index.html.
- Service worker cache-first. Register ./sw.js. Bump CACHE in sw.js on every change. Precache the shell: index, app.js, manifest, muscles, body photos, map SVGs, icons, fonts, sql.js, and ApexCharts.
- muscles.json plus an embedded MUSCLE_DATA fallback in src/main.ts.
- Body maps are separate files, bodies/map-perf-front.svg, map-perf-back.svg, map-charts-front.svg, map-charts-back.svg. Load them when that page opens. Inject with DOMParser so the SVG stays valid. Show a small spinner while they load.

## Look

- iOS dark mode only. No light theme.
- Default black and yellow. Background is a warm dark-gold gradient, not pure black, so nothing under the tab bar is a black strip. Cards #1c1c1e, fields #2c2c2e, accent #ffd60a. theme_color and manifest background_color stay in sync with the theme.
- Theme swatches are solid circles only, no color names: red, green, yellow, blue, orange. The swatch changes the accent and the background gradient.
- System font: -apple-system, SF Pro, PingFang.
- Fixed top bar, title centered, translucent and blurred. Log page only: a floppy icon on the right that saves the same file as Settings.
- Floating iOS-style bottom tab bar. Pill, rounded, translucent, blurred, icons above labels, active tab in the accent color. It floats above the home indicator. No black strip and no extra home-indicator gap.
- Segmented controls for language, units, gender, and the SQLite/JSON file switch.
- Buttons have a light press scale. Fields are full width. The weight unit switch is a segmented control.
- Settings Save is green with white text.
- Toasts, not alert(). Auto-dismiss after 5 seconds. Pull-to-update label sits on a solid bar with white text.
- Do not reintroduce Bootstrap or a light theme.

## Pages

Bottom nav, fixed: Log, Performance, Charts, Settings. Only one page is visible. Keep each page's markup inside its own section. Do not leave extra closing tags that push Performance or Charts content into every tab.

Log
- In-page tabs: Add, and From list.
- Add: session date, exercise with suggestions, a clear button beside the exercise field, weight, reps, last-weight hint, recent chips. Recent shows the latest exercise first and the chips have space between them.
- Suggestions close when the user taps anywhere outside the menu.
- From list: pick a named schedule list and log its exercises.
- Workout log under that. Relative times update on a timer. Edit and delete are a button group; delete is red with a border.
- A small 新 / NEW badge sits next to an exercise the first time it is trained.

Performance
- Session date is a dropdown of trained days, newest first, with previous and next buttons. No date picker and no scrolling date pills.
- Body map for that day only, front and back. Front is visible without an extra tap.
- Exercise summary is outside the body map. Name on the left, value on the right. Volume shows percent by default. Sets show the set difference by default. Tap a value to toggle the other. Compare against the previous session of that exercise.
- That day's sets are listed and can be edited.

Charts
- Range switch: 7, 14, 30, Custom. Default is 7 days. No All and no 90 days. Date fields show only when Custom is selected.
- Body map for the selected range.
- Sets-by-muscle table, then a title, then the Best weight / Volume / Sets switch, then one chart per exercise.
- Charts use only days that have training. Area charts have a gradient. No chart animation.
- ApexCharts loads the first time this page opens, with a spinner.

Schedule
- Nested inside Settings, not a bottom-nav tab. Named lists only. No weekdays.
- Create a list and name it, then add exercises. Rename and delete lists. Suggestions come from logged exercises and can be selected.

Settings
- Sections: General, Data, Rename exercise, Lists.
- General: language, kg/lbs, gender, theme swatches.
- Data: SQLite or JSON switch, Load, Save, Reset all. Load accepts .sqlite, .db, .sqlite3, and JSON. Wait until SQL is ready. Reset wipes the database and closes the dialog first.
- Rename exercise: pick a current name, type the new name, and update every matching set and every list at once.

## Body map

- Photo clipped to the silhouette, male and female, front and back.
- Trained muscles go from light red to dark red by that muscle's share of volume. Untrained muscles stay grey. No neon and no rainbow.
- Leader lines and percentage tags. Performance uses that day's sets. Charts uses the selected range.
- Exact name in muscles.json first, then keyword fallback. Keep legacy names if a name is duplicated.
- Do not draw the map, or retry layout, while its page is hidden.

## Storage and speed

- Table sets (id, exercise, weight, reps, date, created_at).
- Schedule lists are JSON in localStorage: [{ name, exercises: [] }].
- Write the database shortly after a change, not on the same frame as the tap. Flush when the page hides and before Save.
- Render only the open page. Do not rebuild every chart or both body maps after each set.
- The app must work offline after one online visit. Do not delete the cache on pull-to-update.

## When changing the app

1. Edit src/main.ts for behavior, index.html for markup and base CSS, and src/styles.ts for the later CSS. Run `npm run build` so app.js is updated. If muscles.json changes, update the embedded MUSCLE_DATA too. If a body map changes, keep the SVG files and the page sections valid.
2. Bump CACHE in sw.js.
3. Push to GitHub. Do not send index.html, sw.js, or a zip unless asked.
4. Tell the user to hard-refresh, or pull down from the top, to load the new cache.