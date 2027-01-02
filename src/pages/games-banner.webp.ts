// Banner at the top of /game-completion-tracker
import type { APIRoute } from "astro";
import { createGamesMontage } from "../utils/games-montage";

export const GET: APIRoute = async () => {
  const montage = await createGamesMontage({ width: 1504, height: 440 });
  const image = await montage.webp({ quality: 78 }).toBuffer();

  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/webp" },
  });
};
