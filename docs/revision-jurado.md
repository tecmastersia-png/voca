# Revisión como jurado — mar 1-dic, 11:45 p. m.

Dos jurados revisaron VOCA por separado: Claude (jugó Salud completo en celular 390×844, 37 pantallas, sin errores) y Codex (copia limpia del repositorio, sin claves ni CSV oficiales). Cada punto dice dónde, qué pasa, cómo arreglarlo, esfuerzo (S/M/L) y prioridad: **P0** pone en riesgo la demo o la nota de un criterio, **P1** baja puntos, **P2** es pulido.

## Veredicto de Claude

¿Está para presentar? **Sí: funciona de punta a punta y cumple lo que pide el reto.** Pero un jurado de 16 años se aburre antes de jugar y un jurado técnico verá la IA como opcional. Esos dos puntos valen más que cualquier pulido.

| Criterio | Nota | Por qué |
|---|---|---|
| Claridad | 7/10 | La portada y el plan para la familia son claros. El «por qué» de las tres carreras repite la misma frase y en el celular se ven tres íconos iguales. |
| Facilidad | 6/10 | 4 pantallas de preguntas, muchas opciones y «desliza: hay más» antes de jugar. Luego, 8 toques de introducción antes de la primera decisión real. |
| Entretenimiento | 7/10 | El mundo 3D, el personaje y los simuladores impresionan. La acción llega tarde: alrededor de 2 minutos de lectura y formulario primero. |
| Resuelve el reto | 8/10 | Hay tres caminos con requisitos, duración, pensión, salidas, dudas y enlaces oficiales. «Orienta, no decide» está bien dicho. Falta que se note el agente de IA en el momento clave. |

Rúbrica de selección estimada hoy: problema 17/20 · prototipo 21/25 · agentes de IA **12/20** · viabilidad 14/20 · presentación ?/15 (falta video y PDF).

## Puntos de Claude

### P0
1. **La IA no se ve en el momento clave.** Hoy el agente solo interviene si escribes texto libre (`/api/entender`) o si abres a Eko. El «por qué te la mostramos» de los resultados es una plantilla (`app/public/js/caminos.js:60-63`). Un jurado puede decir «es un quiz con un chatbot pegado» y en «Uso de agentes de IA» hay 20 puntos. **Arreglo:** al abrir los tres caminos, Eko escribe una explicación personal de 2 o 3 frases por carrera. Usa solo los datos del CSV y lo que hizo el estudiante, y se valida que no invente cifras. Si la IA falla, queda la plantilla actual. Se muestra con la etiqueta «Eko te explica». (M)
2. **El gancho llega tarde.** Hay 4 pantallas de preguntas (la 1 tiene 6 grupos y más de 20 chips) antes del mapa. Después vienen problema, tres testimonios, misión, a quién ayudar, traje y decisión: 8 toques antes de la primera decisión. **Arreglo:** dejar la pregunta 1 y pasar «familia» y «cómo te imaginas estudiando» al final, antes de los resultados, porque solo afectan las dudas. Juntar «misión» con «¿a quién ayudas?». (M)
3. **El «por qué» es igual en las tres carreras.** Medicina, Enfermería y Nutrición dicen el mismo texto («Dijiste que te interesa ayudar a personas… Tú nombraste como fortaleza: lógica. Piensa en cuál usarías aquí»). Eso choca con el criterio de Manantial («que se entienda por qué se recomienda cada camino»). **Arreglo:** que cada carrera diga qué la distingue de las otras dos (duración, tipo, curso o interés que solo ella cruza). Lo resuelve el punto 1 y, sin IA, una frase de contraste en la plantilla. (S)

### P1
4. **Las tres carreras salen de la misma área** cuando juegas una sola isla (Medicina, Enfermería y Nutrición, todas con «2 coincidencias»). Parece que el juego te encasilla. **Arreglo:** el tercer camino debería ser uno «para comparar» de otra área que use la fortaleza nombrada (lógica, por ejemplo). (S)
5. **Las tres carreras tienen el mismo ícono (⊕).** No ayuda a recordarlas. **Arreglo:** un ícono por área (salud, ingeniería, etc.); ya existen en `iconos.js`. (S)
6. **La barra superior tiene 5 botones y debajo 6 íconos grises sin texto** (pantallas 10–25). Un estudiante no sabe qué es cada uno. **Arreglo:** ocultar la fila de herramientas en el celular o dejarla dentro de «i», y que la barra muestre solo Mapa, Voz y Eko. (S)
7. **Se elige a la persona dos veces:** «¿A quién quieres ayudar?» y luego «Tienes tiempo para dos personas, ¿a quiénes escuchas?». Se siente repetido. **Arreglo:** quitar la primera, o que la primera defina el foco y no se vuelva a preguntar. (S)
8. **«Explora estas carreras» en la pantalla de marcar gustos** (pantalla 26). Ahí se marcan intereses (Salud, Escuchar), no carreras. **Arreglo:** usar «¿Qué te gustó de verdad?». (S)
9. **«¿Te interesa alimentación?» aparece sin contexto.** **Arreglo:** decir por qué se pregunta: «Nos ayuda a decidir entre Medicina y Nutrición». (S)
10. **Falta la vista de familia en el pitch.** El plan «Muéstrale esto a tu familia», con preguntas para conversar en casa y enlaces oficiales, es lo más fuerte para Manantial y hoy está al final. **Arreglo:** mostrarlo en el video y en una lámina. (S)

### P2
11. Los «Dónde podrías trabajar» quedan cortados al pie de la tarjeta. Hay que bajar para verlos y no se nota que hay algo. (S)
12. El progreso de la isla (○○○) no se ve como logro. Una insignia al resolver un caso daría ganas de jugar otro. (S)
13. Falta medir: el pitch no tiene un número (tiempo de partida, estudiantes que probaron, etc.). Una prueba con 3 o 5 jóvenes reales (sin guardar datos), anotando si entendieron el porqué, sería un dato fuerte para el jurado. (M, fuera del código)

## Preguntas difíciles que haría el jurado
- «¿Dónde está el agente de IA? Si lo apago, ¿el juego cambia?» → hoy la respuesta honesta es «poco». El punto 1 lo resuelve.
- «¿Cómo saben que no inventa?» → los datos salen del CSV por código; Eko tiene reglas y no habla de sueldos ni de universidades. Mostrarlo en una lámina.
- «Solo hay 8 islas. ¿Y si a alguien le gusta algo que no está?» → las recomendaciones salen de toda la base, no solo de las 8 islas (Medicina Humana no es una isla). Decirlo explícitamente.
- «¿Cuánto cuesta mantenerlo y quién lo paga?» → falta un modelo de negocio con números: colegios, UGEL, Manantial.
- «¿Lo probó algún estudiante?»

## Puntos de Codex

Informe completo en [revision-jurado-codex.md](revision-jurado-codex.md). Codex **no pudo jugar**: su copia no tenía navegador que funcionara, ni CSV oficiales, ni clave de IA. Por eso puso 60/100 y notas de 5 a 6, basadas solo en el código. Sus tres P0 (demo sin probar, carreras inventadas, IA sin probar) no aplican a la web: ahí cargan los CSV oficiales, Eko responde con Groq y el recorrido completo pasa sin errores. Aun así son útiles como **lista de ensayo**: hay que mostrarlos en vivo el día de la final.

Lo que sí aporta, revisado en el código:

14. **P1 · Si saltas el simulador, el resumen dice «Practicaste» igual** (`pantallas.js:67`). Además se cuenta como interés vivido. Es una afirmación falsa ante el jurado. **Arreglo:** guardar si se saltó y decir «Saltaste la práctica». (S) *Confirmado en el código.*
15. **P1 · Las fortalezas no ordenan las carreras** (`motor.js`). Solo se mencionan. El reto pide «identificar fortalezas y cruzarlas». **Arreglo:** que una fortaleza sume un poco al orden cuando la carrera la usa, y que el porqué lo diga. (M)
16. **P1 · El acuerdo siempre termina en «todos aceptaron»,** elijas lo que elijas (`escenas.js:107-112`). **Arreglo:** si una opción no le sirve a alguien, esa persona pone una condición o una reserva. (M)
17. **P1 · El plan visible para la familia no muestra requisitos ni salidas.** Solo aparecen en el texto que se copia. **Arreglo:** una línea por carrera. (S)
18. **P1 · «Más de S/ 1,500» no genera ninguna advertencia de costo.** **Arreglo:** decir que es un rango abierto y que conviene comparar pensiones. (S)
19. **P1 · Si se rechaza casi todo, pueden volver carreras rechazadas** para completar tres. **Arreglo:** decir por qué reaparecen. (S)
20. **P1 · «Unos 10 minutos» no está medido.** **Arreglo:** cronometrar a una persona nueva y poner el tiempo real. (S)
21. **P2 · Pitch: decir sin rodeos que el detector de crisis no es un servicio de crisis** y que nunca reemplaza a un adulto. (S)

## Plan para subir de nivel (mié 2-dic, entregar antes de las 2 p. m.)

| Orden | Qué | Puntos | Tiempo |
|---|---|---|---|
| 1 | Eko explica cada uno de los tres caminos con IA, con datos de la base y la plantilla de respaldo | 1, 3 | 1 h 15 |
| 2 | Inicio más corto: 1 pregunta antes de jugar, el resto antes de los resultados; juntar misión con «¿a quién ayudas?» | 2, 7 | 1 h |
| 3 | Arreglos rápidos: «Saltaste», tercer camino de otra área, íconos por área, barra superior limpia, textos de las pantallas 26 y 27, plan con requisitos y salidas, rango de pensión abierto | 4–9, 14, 17, 18 | 1 h 15 |
| 4 | Fortalezas en el orden y acuerdo con reservas | 15, 16 | 1 h |
| 5 | Pruebas, recorrido en celular, publicar y ensayo de la demo (2 islas, Eko en vivo, plan familiar) | 10, 20 | 45 min |

Después de las 2 p. m., solo el video y el PDF. Ningún commit después de las 4 p. m.
