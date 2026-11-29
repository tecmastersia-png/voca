# VOCA — instrucciones para agentes (Codex y otros)

## Al empezar y al terminar
1. `git pull --rebase` en tu rama. Lee `docs/estado.md` (qué está hecho, en curso y por decidir) y `docs/buzon-loribel.md`.
2. Cuéntale a Loribel en cinco líneas qué cambió y qué sigue.
3. Todo lo que Loribel diga (ideas, dudas, fallos, pedidos) anótalo en `docs/buzon-loribel.md`.
4. Al terminar, haz commit y push a `tarea/textos-loribel` para que el equipo lo vea. El buzón se sube siempre; los cambios de texto, cuando Loribel los apruebe.
5. No edites `docs/estado.md`: lo actualiza TecMasters.

Lee `CLAUDE.md`, `docs/equipo.md` y `docs/guia-textos.md` antes de cambiar algo. Responde en español.

## Si trabajas con Loribel
- Rama: `tarea/textos-loribel`. Nunca `main` ni `tarea/app-base`.
- Edita **solo** `app/contenido/social/**/*.json`, `app/contenido/industria/**/*.json` y `docs/buzon-loribel.md`. No cambies claves, estructura ni marcadores como `{c}`; no uses `<`.
- No toques `app/public`, `app/servidor`, `app/despliegue`, `data` ni archivos `.env`.
- Frases cortas, lúdicas y claras para 16 años, español de Perú. Ninguna opción es «la correcta».
- Nada de leyes, sueldos, universidades ni personas reales. Los casos son ficticios.
- Muestra a Loribel el antes y el después de cada texto. Pide su aprobación antes de guardar cambios de texto. El buzón no la necesita.

## Comprobar antes de guardar
Desde `app` (necesita Node 22 o superior):

    node --test pruebas/*.mjs

Sin los CSV del reto, una prueba se omite: es normal. No los busques ni los subas.

## Límites
- Sin claves, contraseñas ni datos personales en el repositorio.
- Sin `push --force`. Si hay conflicto, detente y explícalo.
- **Ningún commit después del miércoles 2 de diciembre de 2026, 4:00 p. m. (Lima).**
