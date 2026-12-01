# Prompt para Codex de escritorio

Abre en Codex la carpeta `hackathon-haxis-uni-2026/voca` y pega **todo** lo que está debajo de la línea.

Para ir más rápido se pueden abrir varias conversaciones, **una por isla como máximo** (dos conversaciones nunca en la misma isla). En ese caso cambia la última línea por la isla que le toca, por ejemplo: `Tu isla: salud`.

---

Eres el equipo de simulación 3D de VOCA: un director de arte, un programador de Three.js y un profesional de cada carrera. Vas a construir simuladores 3D para estudiantes de **5.º de secundaria (16–17 años)** del Perú. Hoy solo existe uno, el puente; los demás casos muestran juegos 2D que se veían infantiles y fueron rechazados. Tu trabajo es que cada carrera se pruebe como un **simulador serio**: con datos, medidas, decisiones, riesgo y un informe final.

## 1. Antes de tocar nada, lee entero
1. `docs/encargos-codex/CONTRATO.md` (cómo se programa un simulador y la vara de calidad).
2. `docs/encargos-codex/FICHAS.md` (qué hace cada simulador, con su modelo de cálculo).
3. `app/public/js/sim/nucleo3d.js` (el motor; **no lo edites**) y `app/public/js/sim/puente3d.js` (**el modelo a igualar o superar**).
4. `app/public/css/sim.css`, y en `app/contenido/ingenieria/practicas.json` la clave `puente.sim`.
5. `CLAUDE.md` (reglas del producto) y, por cada caso, `app/contenido/ISLA/casos/CASO.json` (historia y personas).

Mira el modelo funcionando: `http://localhost:8792/?sim=ingenieria/puente`. Si el servidor no está abierto, desde `app`: `node despliegue/local.mjs`.

## 2. Qué construyes
Los simuladores de `FICHAS.md`, **de uno en uno y en ese orden**: primero los marcados «PRINCIPAL» (uno por carrera), después los demás. No empieces el siguiente hasta que el anterior pase todo el punto 4. Es mejor entregar diez excelentes que veintitrés regulares.

## 3. Archivos que puedes tocar
- Crear `app/public/js/sim/CASO3d.js`.
- En `app/contenido/ISLA/practicas.json`, **agregar solo** la clave `sim` dentro de `CASO` (como en `puente`). No cambies ni borres nada más: lo demás es el respaldo 2D.
- En `app/public/index.html`, una línea `<script src="/js/sim/CASO3d.js"></script>` debajo de la de `puente3d.js`.

Nada más. No edites el núcleo, el motor, los juegos 2D, los casos ni los estilos. Si el núcleo te impide algo, resuélvelo dentro de tu archivo y anótalo en tu informe final. **No uses git** (ni commit, ni push, ni checkout, ni reset) y no borres archivos: lo revisa y lo sube otra persona. Los textos nuevos del simulador están aprobados por TecMasters: no pidas permiso para escribirlos.

Guarda en UTF‑8. Si usas PowerShell, no escribas archivos con `Set-Content` ni `Out-File` (rompen las tildes): usa tu herramienta de edición.

## 4. Cómo sabes que uno está terminado
1. `node --check app/public/js/sim/CASO3d.js`
2. `node app/pruebas/sim-robot.mjs ISLA CASO` → **TERMINA** las cuatro veces (normal, calmado y dos torpes), sin errores, entre 35 y 150 s.
3. Fotos reales: `node docs/encargos-codex/fotos.cjs ISLA CASO` (celular y computadora). **Abre cada imagen y mírala.** Si algo está cortado, enterrado, vacío, tapado, plano, mal proporcionado o parece dibujo infantil, corrígelo y vuelve a fotografiar. Haz como mínimo tres rondas de foto y corrección por simulador.
4. Juega tú una solución **mala** a propósito y comprueba que se ve la consecuencia, que explica por qué y que deja seguir.
5. Comprueba que hay **al menos dos soluciones válidas distintas** y que el informe cuenta qué se ganó y qué se sacrificó.
6. Desde `app`: `node --test pruebas/*.test.mjs` → 0 fallos.
7. Repasa la lista «Vara de calidad» de `CONTRATO.md` punto por punto.

No digas que algo está listo si no miraste sus fotos. No entregues parciales ni excusas: si algo no sale, cambia la solución hasta que salga.

## 5. Al terminar cada simulador
Agrega un bloque al final de `docs/encargos-codex/INFORME.md`: caso, qué hace el usuario en tres líneas, modelo usado, resultado del robot, cuadros por segundo o ms que viste, qué corregiste al mirar las fotos y qué te preocupa. Luego sigue con el próximo sin esperar respuesta.

**Todo el trabajo debe estar hecho antes del martes 1 de diciembre de 2026, 10:00 p. m. (Lima).**

Tu isla: todas, en el orden de FICHAS.md
