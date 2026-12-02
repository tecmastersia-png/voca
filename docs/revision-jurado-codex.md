# VOCA: evaluación adversaria de jurado

## Veredicto en tres líneas

VOCA tiene una propuesta memorable: ensayar situaciones antes de explorar carreras, con una salida pensada para conversar en familia.
Hoy la evidencia revisada demuestra una arquitectura y un prototipo parcial, pero no demuestra que un joven termine dos casos 3D ni que la IA funcione en una demo real.
El mayor peligro ante el jurado es enseñar carreras ficticias o un Eko preparado mientras el discurso promete base oficial y agente real.

## Alcance y honestidad de la prueba

Leí el reto, las reglas, alcance, estado, README, datos, entrega y código. Arranqué `node despliegue/local.mjs`: el servidor informó `http://127.0.0.1:8794`. **No conseguí jugar ni tomar capturas**: Playwright no estaba instalado; su instalación falló por acceso a la red. Edge headless arrancó con perfil temporal, pero su proceso GPU falló repetidamente y terminó antes de poder automatizarlo; el acceso alternativo al navegador también falló. Por tanto, **no verifiqué las vistas 390 × 844 ni 1366 × 768**, los toques reales, el rendimiento, dos simuladores, el acuerdo ni la pantalla final. Las notas de experiencia son provisionales, derivadas del código, no de una sesión jugada. No hice prueba en celular físico ni con estudiantes o familias.

El entorno solicitado no tiene clave: Eko usa respuestas preparadas. **Eso no es un fallo de esta prueba**, pero impide validar aquí el requisito de IA real. Tampoco están los CSV oficiales: el servidor usa datos de ejemplo inventados y muestra un aviso. Ejecuté las pruebas indicadas en el README: **19 aprobadas, 0 fallidas, 3 omitidas**; una omisión corresponde a la base oficial y dos a comprobaciones dependientes de Git. Las pruebas no sustituyen el recorrido visual ni una consulta real a Groq. No inspeccioné historial ni usé Git.

## Notas del equipo — provisionales

| Criterio | Nota / 10 | Juicio |
|---|---:|---|
| Claridad | 6 | La bienvenida explica las etapas y cada ficha contiene coincidencias, requisitos y salidas. Pero «la base relaciona eso» no explica el trabajo concreto, y una fortaleza se repite sin conectar con cada carrera. Falta observarlo con una familia. |
| Facilidad | 5 | Cuatro preguntas, avatar, isla, caso, personajes, rol, decisiones, práctica y acuerdo crean un trayecto largo antes de ver el resultado. El código permite saltar y ver carreras sin jugar; no he medido toques ni legibilidad móvil. |
| Entretenimiento | 6 | La idea de situaciones y simuladores tiene potencial y hay consecuencias visuales. Los primeros pasos son formularios y personalización; no puedo afirmar que enganchen ni medir los primeros 30 segundos sin jugar. |
| Resuelve el reto | 6 | Hay fichas, tres caminos, explicaciones, herramientas para IA y plan familiar. Las fortalezas apenas participan en el orden; esta copia usa data inventada y no he verificado IA real ni recorrido completo. |

## Rúbrica de selección — estimación conservadora

| Criterio | Puntos | Razón |
|---|---:|---|
| Problema y reto | 16 / 20 | Problema y público claros; impacto en decisiones y utilidad familiar aún sin validación. |
| Prototipo funcionando | 14 / 25 | Servidor y pruebas parciales funcionan; faltan evidencia visual de dos casos, experiencia móvil y prueba con la base oficial. |
| Uso de agentes de IA | 10 / 20 | Existe implementación con herramientas y verificador; en este entorno solo vi pruebas automatizadas con proveedor simulado, sin interacción real con IA. |
| Viabilidad técnica y de negocio | 12 / 20 | Modo alternativo y límites documentados ayudan; costos, despliegue, autorización de datos y adopción son hipótesis. |
| Presentación de la entrega | 8 / 15 | Hay borradores y PDF, pero el checklist no acredita enlaces, video, licencia completa ni entrega final accesible. |
| **Total** | **60 / 100** | No es un resultado oficial ni una evaluación visual completa; puede subir o bajar tras la demo real. |

## Problemas y arreglos

P0 significa que puede bloquear una demo o una exigencia si el riesgo se materializa; P1 resta puntos; P2 es pulido. Las líneas son de esta copia.

1. **P0 · M · Demo completa sin acreditar.** Dónde: recorrido completo; `docs/estado.md`, sección «Los 24 casos en 3D». Qué pasa: esta revisión no pudo jugar dos casos ni probar móvil y escritorio; el propio estado deja pendiente el celular real. Por qué importa: el criterio con más puntos es un prototipo funcionando y un fallo de navegación o 3D puede cortar la demostración. Arreglo: ensayar en un celular real y en el equipo de presentación, con dos islas, práctica, acuerdo y tres carreras; medir tiempos, capturar evidencias y repetir tras cualquier cambio. Es un riesgo pendiente, no un fallo de interfaz demostrado.

2. **P0 · S · La copia entrega carreras inventadas.** Dónde: `data/LEEME.md`, `app/servidor/datos.mjs:24` y `app/public/js/inicio.js:4`. Qué pasa: faltan ambos CSV oficiales, así que se cargan ejemplos inventados con aviso. Por qué importa: mostrar requisitos, costos o salidas ficticios como si fueran la base de Manantial debilita el núcleo del reto. Arreglo: conseguir autorización y preparar la base oficial en el equipo de demo; comprobar el aviso y las fichas antes de presentar. Si no se consigue, decir expresamente que son ejemplos y no afirmar que la demo consulta las 40 carreras reales.

3. **P0 · S · Agente real no demostrado.** Dónde: `app/servidor/eko.mjs:109-123`, `entrega/pitch.md:13-21`. Qué pasa: existe integración Groq, pero aquí se ejecutó sin clave y no se verificó proveedor real ni latencia. Por qué importa: el reto exige agente de IA y supone 20 puntos de selección. Arreglo: ensayar una consulta en el entorno autorizado con clave, mostrar una herramienta consultada y la respuesta verificable; tener respaldo preparado identificado. El modo sin clave en esta prueba es esperado, no un defecto.

4. **P1 · M · La recomendación explica coincidencias, no una relación vocacional suficiente.** Dónde: `app/public/js/caminos.js:60-63`, `app/public/js/resultados.js:26-31`. Qué pasa: «la base relaciona eso con [carrera]» repite el interés; las fortalezas se enumeran igual para las fichas y se deja al joven imaginar su aplicación. Por qué importa: una madre puede preguntar «¿qué hace con esa fortaleza y por qué aquí?». Arreglo: para cada ficha añadir una frase breve respaldada por sus cursos o salidas, vinculada a una selección confirmada; marcar como hipótesis la conexión con fortalezas.

5. **P1 · M · Las fortalezas pesan muy poco.** Dónde: `app/public/js/motor.js:5-16, 35-38`. Qué pasa: el orden usa coincidencias exactas de intereses y preferencia; fortalezas solo pueden alimentar una pregunta cuando faltan coincidencias, y no ordenan directamente. Por qué importa: el reto pide identificar fortalezas y cruzar respuestas, no solo mostrarlas. Arreglo: explicar claramente el alcance actual y hacer una pregunta de confirmación que conecte una fortaleza con un interés disponible; no presentar inferencias como hechos.

6. **P1 · S · Tres resultados pueden ser relleno débil.** Dónde: `app/public/js/motor.js:18-29`, `app/public/js/caminos.js:61`. Qué pasa: sin coincidencias se completan opciones por cercanía o por comparación; si hay muchos rechazos, el último bucle puede reincorporar carreras rechazadas como «para explorar». Por qué importa: cumplir el número no garantiza utilidad y contradecir una preferencia erosiona confianza. Arreglo: indicar de forma destacada que faltan datos, pedir una preferencia más y, si solo quedan rechazadas, decir por qué reaparecen y permitir recuperarlas conscientemente.

7. **P1 · S · Promesa de «diez minutos» sin medición.** Dónde: `app/public/js/pantallas.js:26, 27-68`. Qué pasa: antes del simulador se encadenan avatar, cuatro pantallas, selección de isla, presentación de personajes, misión, persona, rol y decisión. Por qué importa: el jurado tiene tiempo limitado y puede no llegar al valor diferencial; no se han medido toques ni duración reales. Arreglo: cronometrar un recorrido nuevo en móvil y sustituir el tiempo prometido por uno observado; ofrecer un inicio rápido hacia un caso. No afirmo un número exacto sin prueba.

8. **P1 · S · Poco juego en los primeros segundos.** Dónde: `app/public/js/pantallas.js:26-33`, `app/public/js/caminos.js:13-34`. Qué pasa: el primer contacto útil exige pasar por avatar y preguntas antes de elegir isla. Por qué importa: puede parecer un test con una capa 3D y perder al joven antes de la práctica. Arreglo: en la demo mostrar un fragmento jugable inmediatamente y después el vínculo con recomendaciones; en producto ofrecer «probar un caso» temprano. Hipótesis de experiencia, pendiente de observar con jóvenes.

9. **P1 · M · Una práctica omitida puede narrarse como realizada.** Dónde: `app/public/js/sim/nucleo3d.js:152`, `app/public/js/pantallas.js:65-68`. Qué pasa: saltar el simulador continúa al siguiente paso; el resumen incorpora la etiqueta «Practicaste» al salir de la práctica. Por qué importa: una explicación o informe no debe atribuir experiencia que no ocurrió. Arreglo: registrar explícitamente si se completó o saltó y cambiar el texto del resumen y las señales de interés en consecuencia. Verificar también los distintos respaldos.

10. **P1 · M · El acuerdo puede aparentar consenso automático.** Dónde: `app/public/js/escenas.js:107-112`. Qué pasa: elegidas tres opciones, los personajes firman y se dice que todos aceptaron; no se aprecia una comprobación sustantiva de posiciones en esta ruta de código. Por qué importa: reduce una negociación a marcar casillas y puede dar una imagen engañosa del oficio. Arreglo: distinguir una propuesta del acuerdo logrado y mostrar al menos una consecuencia o reserva coherente con la selección.

11. **P1 · S · El resumen familiar visible es menos completo que la versión copiada.** Dónde: `app/public/js/caminos.js:85-86`. Qué pasa: el texto preparado para copiar o imprimir incluye requisitos y salidas, mientras el resumen visual de las tres carreras muestra principalmente nombre, duración, coincidencia y pensión. Por qué importa: la familia que solo mira la pantalla puede perder datos necesarios para comparar. Arreglo: añadir a cada carrera una línea breve de requisitos y salidas o un enlace claro a su ficha.

12. **P1 · S · Presupuesto «más de S/ 1.500» no permite advertencia personalizada.** Dónde: `app/public/js/caminos.js:32-33, 64-65`; `app/public/js/resultados.js:19-20`. Qué pasa: se guarda como texto y las advertencias comparan solo valores numéricos. Por qué importa: la familia puede interpretar la ausencia de alerta como señal de asequibilidad. Arreglo: decir que ese rango es abierto y no permite comparar con precisión, u ofrecer importe opcional; jamás asegurar accesibilidad por el mínimo.

13. **P1 · M · No hay validación de profesiones peruanas ni de jóvenes documentada.** Dónde: `README.md`, «Límites conocidos»; `entrega/pitch.md:45-47`. Qué pasa: los casos se apoyan en O*NET estadounidense, siete islas tienen textos borrador y no se acredita prueba con jóvenes. Por qué importa: simulaciones convincentes pueden representar mal el trabajo o el contexto local. Arreglo: revisión rápida por un profesional peruano de las dos islas elegidas y una prueba observada con un joven y un adulto, con los cuidados y permisos adecuados; presentar lo demás como hipótesis.

14. **P1 · S · La entrega no está demostrada lista.** Dónde: `entrega/entregables.md:5-19`, `docs/estado.md`, «Por decidir». Qué pasa: campos de enlaces y tareas de comprobación aparecen vacíos; la licencia y el permiso de uso de datos siguen por decidir en la documentación. Esto no prueba que el equipo no los tenga fuera de esta copia. Por qué importa: repositorio, video, PDF y accesibilidad son requisitos de entrega, independientemente del juego. Arreglo: completar enlaces, revisar apertura sin permisos, video ≤ 60 s, PDF ≤ 7 láminas, licencia MIT y autorización de datos antes del cierre.

15. **P1 · S · Operación y negocio aún son hipótesis.** Dónde: `entrega/pitch.md:33, 48`. Qué pasa: colegios y ferias se proponen como canal, sin evidencia aquí de adopción, costo por uso ni responsable de mantenimiento. Por qué importa: viabilidad vale 20 puntos. Arreglo: presentar un piloto concreto con alcance, responsable, costos medidos y una métrica de utilidad; identificar explícitamente qué falta validar.

16. **P2 · S · Demasiada confianza en señales de cuidado.** Dónde: `README.md`, «Límites conocidos»; `app/servidor/eko.mjs:113`. Qué pasa: se bloquean frases detectadas, pero el propio proyecto reconoce que el detector puede fallar. Por qué importa: menores pueden escribir situaciones ambiguas; el jurado preguntará por límites. Arreglo: exponer en el pitch que no es detección exhaustiva ni servicio de crisis y ensayar ejemplos ficticios, sin prometer cobertura total.

## Cinco mejoras de mayor impacto en menos de tres horas

Tiempo estimado conjunto: **2 h 45 min**, si ya están disponibles el dispositivo, una clave autorizada y los datos oficiales. Si no, las dependencias externas pueden excederlo.

1. **45 min — Ensayo real y cronometrado:** dos casos de islas distintas, simuladores, acuerdo y fichas en móvil; repetir el camino corto de demo y guardar capturas. Corregir primero cualquier bloqueo observado.
2. **25 min — Blindar la evidencia:** comprobar si cargan CSV oficiales y qué aviso aparece; probar Eko con IA y una consulta de herramienta; preparar respaldo identificado sin IA.
3. **30 min — Explicaciones útiles:** mejorar las frases de las tres fichas de la demo con interés confirmado + dato concreto de ficha + una duda relevante; evitar atribuir aptitudes no demostradas.
4. **25 min — Afinar demo y entrega:** recortar el recorrido a un caso representativo, tres carreras y plan; comprobar enlaces, límites de duración, licencia y PDF.
5. **40 min — Ensayar preguntas difíciles:** una persona hace de jurado, otra cronometra; preparar respuestas honestas sobre datos, agente, coste, validación y casos no probados.

## Preguntas que haría en los dos minutos

1. Si quito Groq y sigo obteniendo las mismas tres carreras, ¿qué valor indispensable aporta realmente vuestro agente al reto?
2. Muéstrenme una consulta en vivo: ¿qué herramienta decidió usar Eko, qué dato devolvió y qué harían si inventa una carrera?
3. ¿Qué respuesta concreta de este estudiante causó cada recomendación y qué harían si ninguna coincide con sus intereses?
4. ¿Están viendo ahora las 40 carreras oficiales o ejemplos inventados? ¿Tienen permiso para distribuir y enseñar esa base?
5. ¿Qué evidencia tienen de que un chico de 16 años y su familia entienden el resultado y terminan el juego en un celular económico?
6. ¿Quién validó que estas tareas representan el trabajo en el Perú y cómo evitan que una simulación simpática genere una idea falsa?
7. Si una familia solo puede pagar S/ 300, ¿cómo evitan que un mínimo referencial de S/ 0 se interprete como una vacante accesible?
8. ¿Cuánto cuesta atender a mil estudiantes, quién lo paga y qué ocurre cuando falla el proveedor de IA?
9. ¿Qué ocurre si un menor comparte datos personales o expresa malestar con palabras que vuestro detector no reconoce?
10. ¿Qué pasa si no hay internet o falla el 3D y cómo demostrarán el requisito de IA en ese escenario?
