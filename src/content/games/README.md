# Completed games

These files power the `/games` page. To add a game:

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
   ```

- `rating` is 0.5 to 5, in half-star steps.
- Covers can be JPG, PNG or WebP. Portrait box art works best (3:4, at least 400px wide);
  other shapes are cropped to fit. Resizing and compression happen at build time.
- Years are shown newest first. Within a year, games are sorted by rating, then title.
- A missing cover or invalid value fails the build rather than publishing a broken card.
