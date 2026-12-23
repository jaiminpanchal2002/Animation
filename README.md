# Hey Bittu, Listen Na! 💗

Jinu's interactive apology film for Bittu. Built with React, TypeScript, Tailwind CSS v4 and Motion (Framer Motion).

## Run it

```powershell
npm install
npm run dev
```

Open http://localhost:5173.

## Build a shareable version

```powershell
npm run build
```

Everything Bittu needs ends up in `dist/`. Host that folder on any static host (Netlify Drop, Vercel, GitHub Pages) and send her the link.

## The scenes

1. Secret surprise: Jinu peeks in while typewriter lines appear.
2. Confession: speech bubbles under fairy lights.
3. Movie theatre: the MP4, with play, pause, replay, mute, seek and fullscreen. Background music fades out while it plays.
4. School debate scoreboard, cancelled by Jinu, then the trophy.
5. Handwritten letter and the emergency chocolate box.
6. Forgiveness question. NOPE runs away 4 times, then can be chosen. "I need some time" stays put.
7. Celebration with heart confetti, flowers, fireworks, the golden heart and a virtual hug. There's a gentle screen for "time" or "nope".
8. Certificate, which can be saved as a PNG, plus the final line and a restart button.

## Notes

- Media lives in `public/media/`. The video was re-encoded from 13 MB to 5.6 MB (H.264, faststart) so it streams quickly on phones.
- The music is a soft music-box tune synthesised live with Web Audio. There's no audio file and nothing is fetched. It starts on the first tap and can be muted with the button in the top right.
- Respects `prefers-reduced-motion`: confetti is skipped, the typewriter shows text instantly, and particles slow down.
- No tracking, no network calls, no data collection.
- While developing, `?scene=N` (0–7) jumps straight to a scene. It only works in dev mode.
