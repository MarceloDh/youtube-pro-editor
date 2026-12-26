# YouTube Pro Editor (Antigravity + Remotion + GitHub Actions \$0)

Estructura base modular para producir videos de YouTube (16:9 o Shorts 9:16) siguiendo la skill [youtube-pro-editor](.agents/skills/youtube-pro-editor/SKILL.md).

## Inicio rápido

1. Copia `.env.example` como `.env` y agrega tus claves gratuitas (`PEXELS_API_KEY`, `PIXABAY_API_KEY`, `FREESOUND_API_KEY`) si quieres descarga automática de B-roll y música CC0.
2. Edita el brief del episodio en `src/data/project-brief.json` y el guion en `src/data/script.txt`.
3. Ejecuta el pipeline de recursos:

```bash
npm run voice                # Genera voz con edge-tts (-14 LUFS) y src/data/transcript.json
npm run fetch:broll          # Descarga clips MP4 reales según storyboard.json (30 fps, sin audio)
npm run fetch:music          # Prepara música por mood y genera out/credits.txt
npm run fetch:memes          # Indexa memes en video y fotos meme de mascotas (public/memes/pets/)
npm run validate:storyboard  # Verifica regla 75/25, tipografías permitidas y cero duplicados
```

4. Previsualiza y valida frames antes de renderizar:

```bash
npm run studio               # Abre Remotion Studio en el navegador
npm run still                # Exporta captura de prueba en out/check.png
npm run typecheck            # Verifica TypeScript sin errores
```

5. Dispara el render paralelo gratuito en GitHub Actions (guarda el MP4 + `credits.txt` en **GitHub Releases**):

```bash
git tag render/ep01-demo
git push origin render/ep01-demo
```

## Estructura principal

- `.agents/skills/youtube-pro-editor/SKILL.md` — Skill instalada en el workspace.
- `Recursos/Canciones/CATALOGO.md` y `src/data/music-catalog.json` — Tus 52 canciones locales clasificadas por *mood* y riesgo de Content ID.
- `src/components/` — `CreativeBackground` (Boiling Paper / Blueprint / Halftone), `CleanSubtitles` (sin cajas), `PetMemePopup` (sombreado negro + desliz suave hacia arriba), `BrollShot`, `KineticType`, `AudioMix` (con *ducking*) y `FilmGrain`.
- `src/scenes/` — Escenas modulares de 12–15 s (`Scene01_Hook.tsx`, etc.).
- `.github/workflows/render-video.yml` — Reconstrucción de assets + render paralelo por chunks + unión sin recodificar (`ffmpeg -c copy`) + publicación en GitHub Releases.
