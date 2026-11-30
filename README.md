# VOCA: un mundo para vivir profesiones antes de elegir

Orientador de IA para jóvenes de 15 a 17 años y sus familias. En lugar de responder un test, **juegas problemas de una profesión**, confirmas qué intereses son tuyos y recibes **tres caminos explicados** con requisitos, duración y salidas. **Orienta, no decide.**

HACK[CIS] UNI 2026 · Track IA & Educación · Reto de Manantial.

## El recorrido
1. **Tu avatar** y cuatro preguntas de Eko, el robot acompañante (o uno de los diez perfiles ficticios del reto).
2. **Una isla, tres problemas.** Eliges a quién atender y desde qué salida de la carrera: escuchas, investigas, medias, argumentas y firmas acuerdos. El barrio cambia con lo que haces.
3. **¿Cuánto de esto es tuyo?** Jugar no significa que te guste: solo cuenta lo que confirmas.
4. **Tres caminos** con por qué, duración, requisitos, salidas, pensión de referencia, lo que podría no calzar y qué averiguar.
5. **¿Y si…?** Cambias algo y ves qué pasa.
6. **Conversar en casa.** La familia adivina, compara y acuerdan un paso. Al final, una hoja imprimible.

Se juegan ocho islas y 24 casos: Derecho, Mecatrónica Automotriz, Enfermería, Desarrollo de Software, Diseño Gráfico, Ingeniería Civil, Administración y Gastronomía. Los textos de las siete últimas son borrador.

## Cómo funciona
| Pieza | Qué hace | Dónde |
|---|---|---|
| Motor de caminos | Código, sin IA: cruza lo confirmado con la data y siempre muestra tres caminos | `app/public/js/motor.js` |
| Eko, el agente | Conversa, decide cuándo consultar, comparar dos caminos o preparar preguntas, y muestra qué consultó | `app/servidor/eko.mjs` |
| Verificador | Bloquea cifras sin respaldo, carreras fuera de la base, sueldos, instituciones y órdenes de decisión | `app/servidor/eko.mjs` |
| Mundo | Three.js, sin compilación | `app/public/js/` |
| Islas | Cada carpeta con `isla.json` es una isla; `mundos.js` dice quién la construye | `app/contenido/`, `app/public/js/mundos.js` |
| Casos y frases | JSON que se edita sin programar | `app/contenido/` |

**La IA no elige carreras ni escribe datos.** Requisitos, duración, costo y salidas salen del CSV por código. Notas, presupuesto, ciudad y familia nunca cambian el orden.

## Instalar
Necesitas Node 22 o superior. No hay dependencias que instalar.

1. Opcional: descarga los dos CSV del reto y ponlos en `data/` (ver [data/LEEME.md](data/LEEME.md)). No se publican aquí; sin ellos, la app usa datos de ejemplo inventados y lo avisa.
2. Copia `app/.env.example` como `app/.env`. La clave de Groq es opcional: sin ella, Eko usa respuestas preparadas.
3. Desde `app`:

```powershell
node --env-file=.env servidor/index.mjs
```

Abre http://localhost:8790.

## Probar
```powershell
cd app; node --test pruebas/motor.test.mjs pruebas/servidor.test.mjs pruebas/secretos.test.mjs
```
Cubre los diez perfiles, tres caminos siempre, la prueba del gemelo (dos jóvenes iguales con distinto presupuesto, notas, ciudad o familia reciben los mismos caminos), el verificador, los límites del servidor y que no haya claves en Git. Sin los CSV, una prueba se omite.

Para activar el bloqueo de claves al guardar:
```powershell
git config core.hooksPath .githooks
```

## Privacidad y cuidado
- No pide nombre, DNI, colegio ni contacto, y no guarda respuestas.
- Lo que se escribe a Eko se envía a Groq para responder; se avisa antes. Ante una señal de crisis **no se envía**: responde con cuidado y sugiere buscar a un adulto.
- Las claves viven solo en el servidor. Sin scripts en línea, con límites por visitante y por día.

## Límites conocidos
- Los textos de siete islas son borrador; ningún caso fue validado con profesionales del Perú.
- La detección de crisis usa frases conocidas: puede fallar y no reemplaza a un profesional.
- La pensión es el rango referencial de la data; «0» no significa gratis.
- Las tareas de los casos se apoyan en O*NET 31.0 (CC BY 4.0), de Estados Unidos; los casos son ficticios y no se validaron con profesionales del Perú.

## Herramientas
Producto: Node, Three.js r128 (MIT), tipografía Outfit (OFL), Groq (`openai/gpt-oss-120b` y `gpt-oss-20b`). Construcción asistida por Claude Code y Codex.

## Documentos
[Reglas](CLAUDE.md) · [Reto](docs/reto.md) · [Alcance](docs/alcance.md) · [Datos](docs/datos.md) · [Decisiones](docs/decisiones.md) · [Equipo y fechas](docs/equipo.md) · [Guía de textos](docs/guia-textos.md)
