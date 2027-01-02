// Social sharing preview for /game-completion-tracker. JPEG, as some platforms do not support WebP
import type { APIRoute } from "astro";
import { createGamesMontage } from "../utils/games-montage";

export const GET: APIRoute = async () => {
  const montage = await createGamesMontage({ width: 1200, height: 630 });
  const image = await montage.jpeg({ quality: 82 }).toBuffer();

  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/jpeg" },
  });
};
