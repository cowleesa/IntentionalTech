// Montage of every cover in src/content/games, shown at the top of /games.
// Generated at build time, so new games are included automatically.
import type { APIRoute } from "astro";
import { createHash } from "node:crypto";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const COVERS_DIR = "src/content/games";
const BANNER = { width: 1504, height: 440 };
const TILE = { width: 168, height: 252 };
const GAP = 14;
const ANGLE = -8;

export const GET: APIRoute = async () => {
  const files = (await readdir(COVERS_DIR, { recursive: true }))
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    // Hash order mixes up the years but stays the same between builds
    .map((file) => ({ file, key: createHash("md5").update(file).digest("hex") }))
    .sort((a, b) => a.key.localeCompare(b.key));

  const tiles = await Promise.all(
    files.map(({ file }) =>
      sharp(join(COVERS_DIR, file))
        .resize({ ...TILE, fit: "cover" })
        .toBuffer(),
    ),
  );

  // Oversized sheet of staggered rows, so no empty corners show once it's tilted
  const cols = 11;
  const rows = 4;
  const stepX = TILE.width + GAP;
  const stepY = TILE.height + GAP;
  const sheet = { width: cols * stepX, height: rows * stepY };
  const background = "#1a1a2e";

  const layers = [];
  for (let slot = 0; tiles.length > 0 && slot < cols * rows; slot++) {
    const row = Math.floor(slot / cols);
    layers.push({
      input: tiles[slot % tiles.length],
      left: (slot % cols) * stepX + (row % 2 ? GAP : 0),
      top: row * stepY,
    });
  }

  const montage = await sharp({ create: { ...sheet, channels: 3, background } })
    .composite(layers)
    .png()
    .toBuffer();
  const tilted = await sharp(montage).rotate(ANGLE, { background }).png().toBuffer({
    resolveWithObject: true,
  });

  const banner = await sharp(tilted.data)
    .extract({
      left: Math.round((tilted.info.width - BANNER.width) / 2),
      top: Math.round((tilted.info.height - BANNER.height) / 2),
      ...BANNER,
    })
    .webp({ quality: 78 })
    .toBuffer();

  return new Response(new Uint8Array(banner), {
    headers: { "Content-Type": "image/webp" },
  });
};
