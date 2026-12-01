# Decisiones

## Tomadas
- 28-nov: equipo inscrito en el track Educación (confirmado por el usuario).
- 28-nov: carpeta propia; el repositorio compartido se crea después.
- 28-nov: **no depender de respuestas de terceros.** Se adopta la opción segura en cada duda:

| Duda | Qué encontramos | Cómo avanzamos |
|---|---|---|
| ¿Se puede programar con agentes de IA? | Sí: la web pide sumar un agente al equipo, y en la charla se mencionó programar con Claude o Codex | No preguntar |
| ¿«Solo gratuitas» alcanza a una suscripción de pago usada para programar? | No está aclarado | El producto usa solo servicios gratuitos. Declarar con honestidad las herramientas usadas |
| ¿Se pueden publicar los CSV? | Sin regla para Educación. Fintech sí declara confidenciales los suyos | No subirlos. Archivos de ejemplo e instrucciones |
| ¿Qué significa pensión mínima 0? | No está explicado | Mostrar el rango «referencial», sin decir «gratis» |
| ¿Se pueden sumar otras fuentes? | Las bases permiten herramientas, librerías y código abierto; no hablan de datos | Usar solo la data entregada |

## Abiertas
- [ ] Aprobar el alcance con Loribel.
- [ ] Modelo de IA y tecnología (regla: gratuito o con crédito educativo).
- GitHub de Loribel: `loribelarayaci-dotcom` (dado por el usuario el 28-nov; invitación pendiente).
- [ ] Dónde vive el repositorio y con qué cuenta principal. Sugerencia: privado mientras se construye y público antes de entregar.
- [ ] Nombres para la licencia MIT.
- [ ] Reparto de tareas.

## Consulta a Manantial
**Sin enviar.** Revisar antes los avisos de WhatsApp y Discord del track. Si responden que sí, se suben los CSV; si responden que no o no responden, no cambia nada.

> Hola, somos un equipo del track Educación. Como el repositorio final será público, ¿podemos incluir en él los dos CSV del reto (carreras y perfiles ficticios) o prefieren que no los publiquemos? Gracias.

## 29-nov-2026: rumbo aprobado
- VOCA es un mundo 3D con casos jugables; el alcance de `alcance.md` queda reemplazado por este recorrido: avatar, Eko, casos, pregunta que separa caminos, tres caminos, ¿y si…?, familia y hoja.
- Los textos viven en `app/contenido` y los pule Loribel.
- JavaScript sin dependencias (Node 22) en lugar de TypeScript: menos piezas para cuatro días.
- La IA es Groq con una sola cuenta; sin clave, Eko usa respuestas preparadas y el recorrido se completa.
- La data se lee del CSV en el servidor; no va a Git ni a la imagen. Acceso con contraseña mientras no haya permiso de publicación.

## 2026-11-29 · Eko con Groq y posible voz con Sol
- Eko usa Groq (`gpt-oss-120b`, respaldo `gpt-oss-20b` de la misma cuenta). Solo puede nombrar carreras de la base.
- Sol (buildsol.ai, cupón de la hackatón) sirve para voz y traducción; no reemplaza a Groq. Integración por acordar.

## 2026-11-29 · Voz: por ahora, la del navegador
- Sol está disponible pero **apagado**: la app no lo llama ni recibe su clave. Se decide cuando el recorrido completo esté sólido.
- `app/pruebas/secretos.test.mjs` y `.githooks/pre-commit` impiden guardar claves en Git.
- Cada publicación arranca la versión nueva antes de apagar la anterior (`start-first`), para no cortar el servicio durante la evaluación.

## 2026-11-29 · Segunda isla jugable
- Se incorpora Industria con Mecatrónica Automotriz como segunda isla, a pedido del equipo; el corte de alcance y la comprobación en un celular real siguen pendientes.
- Los casos son borradores. Las salidas de Industria son marcadores configurables sujetos a cotejo con la base del reto.

## 2026-11-29 · Contexto compartido
- Cada avance de TecMasters se sube a `tarea/app-base` y a `tarea/textos-loribel`. `docs/estado.md` es el tablero; `docs/buzon-loribel.md`, los pedidos de Loribel.

## 2026-11-29 · Más mundos
- El equipo decidió avanzar todas las islas. El motor admite cualquier cantidad (`isla.json` + `mundos.js`); los textos nacen como borrador y los perfecciona Loribel. Una isla se publica solo si se jugó completa.

## 2026-12-01 · Más simple
- Se quita el turno de la familia (adivinar, comparar, firmar): confundía. Queda un plan de lectura para conversar en casa.
- Cada caso pasa de tres decisiones a entender, practicar y acordar. Las preguntas `revisar` y las opciones de `salidas.json` quedan en los textos, pero ya no se muestran.

## 2026-12-01 · Prácticas en 3D
- Las prácticas pasan a simuladores 3D con medir, decidir, ensayar e informe. No dan nota ni estrellas. Los juegos 2D quedan de respaldo.
