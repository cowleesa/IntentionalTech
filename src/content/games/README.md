# Completed games

These files power the `/game-completion-tracker` page. To add a game:

1. Put two files in the folder for the year you completed it (create the folder if needed):

   ```
   src/content/games/2026/some-game.yaml
   src/content/games/2026/some-game.jpg
   ```

2. Fill in the YAML:

   ```yaml
   title: "Some Game"
   released: 2017
   rating: 4.5
   cover: ./some-game.jpg
   devices: ["Steam Deck", "Switch 2"]
   ```

- `rating` is 0.5 to 5, in half-star steps.
- `devices` is optional: whatever you played it on. Names listed in `src/data/device-reviews.ts`
  link to that device's review; add new devices there once they have one.
- `released` is the year that version first came out anywhere, so a remaster uses the remaster's year.
- Covers can be JPG, PNG or WebP. Portrait box art works best (2:3, at least 400px wide);
  other shapes are cropped to fit. Resizing and compression happen at build time.
- Years are shown newest first. Within a year, games are sorted by rating, then title.
- A missing cover or invalid value fails the build rather than publishing a broken card.
- If a cover comes from somewhere other than Steam, Nintendo or LaunchBox, add the source to the
  credit line at the bottom of `src/pages/game-completion-tracker.astro`.
- Each year can have a short intro, set in `src/data/game-years.ts`.
- Add `gameOfTheYear: true` to one game per year to show it first with a badge.
- Add `replayed: true` to a game you'd already finished before to give it a "Replayed" badge.
