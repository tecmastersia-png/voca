# VOCA: revisión de los 24 casos

Revisión de escritorio para jóvenes de 15 a 17 años, desde las perspectivas solicitadas de oficios y diseño de juegos. Es una valoración razonada del código, no una validación por profesionales colegiados ni una prueba con estudiantes. Se revisaron `voca/docs/reto.md`, `alcance.md`, `datos.md`, `CLAUDE.md`, los 24 datos `sim` y sus historias, el motor y el kit, y los archivos de los simuladores; no se ejecutó el juego ni se abrió el navegador.

Hay 24 experiencias y 22 archivos 3D de caso: `losa` y `agua` reutilizan `cel3d.js` con sus propios datos. Los puntajes son estimaciones sobre 10: A = claridad para una persona sin conocimientos previos; B = aprendizaje verdadero y explícito; C = cercanía a una tarea profesional en Perú, no certificación normativa; D = capacidad probable de enganchar. Los valores, modelos y umbrales son del simulador. Para escoger los ocho se ordena por la suma A+B+C+D, de menor a mayor; si hay empate, primero el de menor A y luego el orden de la tabla. Una nota baja no descarta una carrera.

| Isla | Caso | A | B | C | D | Concepto que enseña, o intenta enseñar |
|---|---|---:|---:|---:|---:|---|
| Salud | recreo | 4 | 4 | 4 | 7 | Observar señales de riesgo y priorizar el aviso; el modelo de recuperación simplifica demasiado. |
| Social | agua | 5 | 5 | 4 | 5 | Comparar indicios aguas arriba y abajo no demuestra por sí solo quién causó el cambio. |
| Social | losa | 5 | 5 | 5 | 5 | Escuchar a las partes y distinguir testimonios de pruebas para sustentar un acuerdo. |
| Servicios | sobras | 5 | 5 | 5 | 6 | Separar alimentos según su historial y planificar cantidades reduce merma; la regla de seguridad es incompleta. |
| Servicios | carta | 5 | 5 | 6 | 6 | Ajustar ingredientes y cocción por etapas ayuda a reproducir una receta. |
| Negocios | socios | 5 | 6 | 6 | 6 | Compra, capacidad y reparto de trabajo afectan merma y caja; la confianza es una simplificación. |
| Industria | carga | 5 | 6 | 6 | 7 | Distribuir consumos y horarios evita sobrecargar una línea en el modelo. |
| Salud | turno | 6 | 6 | 6 | 7 | Comunicar identidad, situación, acciones y pendientes evita perder información entre turnos. |
| Salud | campaña | 6 | 7 | 6 | 7 | Escucha, conservación y organización del personal influyen en una campaña. |
| Ingeniería | puente | 5 | 7 | 7 | 7 | Las barras trianguladas reparten fuerzas y la base también necesita protección. |
| Arte | panadería | 7 | 7 | 7 | 7 | Contraste, tamaño y diferenciación hacen reconocible una identidad visual. |
| Arte | cartel | 7 | 8 | 7 | 8 | Una señal legible antes de un cruce orienta mejor una salida. |
| Arte | mural | 7 | 7 | 7 | 7 | Preparar el soporte y distribuir la composición incorporan duración y voces. |
| Industria | mototaxi | 6 | 7 | 7 | 8 | Medir la presión en varios puntos ayuda a localizar una fuga antes de reparar. |
| Industria | bus | 7 | 8 | 7 | 7 | Cambiar una variable por prueba ayuda a atribuir una mejora. |
| Ingeniería | rampa | 7 | 8 | 7 | 8 | Para salvar un desnivel, más longitud reduce la pendiente; también importan ancho y superficie. |
| Ingeniería | cancha | 7 | 8 | 7 | 8 | El drenaje debe conducir el agua sin trasladar la inundación a otra casa. |
| Negocios | feria | 7 | 7 | 7 | 8 | La ubicación de puestos afecta circulación, accesibilidad y reparto de visitas. |
| Negocios | pedidos | 7 | 8 | 8 | 8 | Etiquetar, revisar y cargar en orden de entrega reduce errores y movimientos. |
| Servicios | cocina | 7 | 8 | 8 | 8 | Separar crudo de listo y coordinar preparaciones ayuda a servir con seguridad y a tiempo. |
| Social | cel | 7 | 7 | 7 | 7 | Una foto de la caja y una boleta prueban hechos distintos, no necesariamente la causa del daño. |
| Tecnología | biblioteca | 6 | 8 | 7 | 8 | Condiciones, repetición y pruebas cubren pedidos normales y casos límite. |
| Tecnología | bodega | 8 | 8 | 8 | 8 | El orden del flujo y las protecciones contra duplicados evitan cobros repetidos en el modelo. |
| Tecnología | colores | 8 | 8 | 8 | 8 | La forma y el texto complementan al color y los botones grandes facilitan el uso. |

## Los ocho más flojos: rediseños concretos

Ordenados por el criterio anterior. Cada propuesta limita el alcance a cambiar una fase, las condiciones y el informe con piezas, correderas, puntos de observación y controles ya existentes; el objetivo es menos de una hora por caso para alguien familiarizado con el código, no una duración medida. Las frases citadas son para el resultado descrito; deben existir variantes si el jugador no cumple. Todos los valores indicados son del simulador.

### 1. Recreo — identificar y avisar antes de prevenir

**Problema:** `termina()` puede titular «Nadie quedó en riesgo» solo por temperatura, aviso y sed, sin exigir que la espera esté dentro del límite. La lectura depende del toldo o los turnos y puede decir «Atendiste» aunque el informe tenga fallas. El juego permite llevar agua a cualquier persona, incluso a quien está confundida, y su recuperación numérica puede parecer una guía clínica.

**Mecánica:** 1) Observar tres estudiantes con `K.observa`; uno responde de manera confusa. 2) Arrastrar una tarjeta «Pedir ayuda» a esa persona y después una tarjeta «Llevar a sombra»; registrar el orden. 3) Elegir toldo o turnos para prevenir otro episodio. 4) Mostrar una fila de aviso y otra de prevención; marcar logrado solo si el aviso fue primero.

**Error y consecuencia:** elegir primero el toldo retrasa el aviso: el reloj avanza y la tarjeta de la persona sigue en rojo. Bloquear la entrega de agua a la persona confundida y evitar presentar la temperatura simulada como prueba de recuperación.

**Concepto:** reconocer una señal preocupante y pedir ayuda antes de ocuparse de la prevención general. **Informe:** «Detectaste una señal preocupante y avisaste antes de organizar el patio. La prevención ayuda después de atender la urgencia. Tiempos y resultados son valores del simulador.»

### 2. Agua — investigar antes de acusar

**Problema:** la historia propone investigar una quebrada, pero el caso usa una audiencia genérica. El informe `leeBien` afirma que se puede exigir reparación a partir de observaciones que por sí solas no identifican el origen ni al responsable.

**Mecánica:** 1) Observar río arriba, tubo y río abajo. 2) Arrastrar las muestras a dos casillas en el orden del recorrido. 3) Colocar «tubo gotea», «turbidez aumenta» y «autor desconocido» en probado o por investigar. 4) Escoger «pedir revisión y nuevas muestras»; mostrar el informe.

**Error y consecuencia:** arrastrar el rumor a «probado» enciende una alerta y aparece «Nadie vio quién lo hizo»; la acusación queda sin sustento. **Concepto:** comparar puntos orienta una investigación, pero correlación y autoría necesitan más evidencia. **Informe:** «El agua cambia y el tubo gotea; estas observaciones no prueban por sí solas la causa ni quién es responsable. Pide más pruebas antes de acusar. Valores del simulador.»

### 3. Losa — mediar un acuerdo verificable

**Problema:** la historia trata de convivencia y negociación, pero las tarjetas se convierten en una audiencia con puntuaciones abstractas y no se construye el acuerdo prometido.

**Mecánica:** 1) Escuchar a vecina, grupo y junta. 2) Arrastrar «descanso», «ensayo» y «medición» a tres espacios del acta. 3) Con correderas elegir horario y volumen de prueba; añadir la tarjeta «revisar juntos». 4) Ensayar una noche simulada y mostrar qué parte queda pendiente.

**Error y consecuencia:** omitir la medición deja el indicador de ruido en «desconocido», aunque el horario esté acordado; no se presenta el conflicto como resuelto. **Concepto:** un acuerdo útil recoge intereses, fija compromisos y prevé cómo revisarlos. **Informe:** «Un acuerdo puede proteger el descanso y permitir el ensayo si ambas partes aceptan reglas y revisan si funcionan. El horario y el ruido son valores del simulador.»

### 4. Sobras — separar con información suficiente

**Problema:** el comentario describe otra regla distinta a `riesgo=d.serv||d.h>2&&d.t>8`. Esta regla simplificada permite considerar aptos alimentos a partir de datos insuficientes. La fase de reservas también está poco conectada con la clasificación inicial.

**Mecánica:** 1) Observar tres bandejas con etiquetas de historial completo, incompleto o servida. 2) Arrastrarlas a «revisar con responsable», «no compartir» o «planificar aprovechamiento»; evitar la etiqueta automática «seguro». 3) Mover una corredera de raciones y comparar demanda con sobrantes. 4) Mostrar los casos que requirieron consulta y la diferencia entre lo preparado y lo pedido.

**Error y consecuencia:** enviar una bandeja con historial incompleto al comedor la marca en rojo y devuelve el aviso «Faltan datos para decidir». **Concepto:** la trazabilidad y planificar la producción ayudan a reducir pérdidas sin confundir ausencia de datos con seguridad. **Informe:** «Registraste el historial antes de decidir y ajustaste la cantidad a los pedidos. Si faltan datos, consulta al responsable. Las cantidades son valores del simulador.»

### 5. Carta — probar una receta por cambios pequeños

**Problema:** el gráfico de cinco sabores y la cocción son difíciles de interpretar para quien empieza; una cifra de parecido no equivale a probar realmente un plato.

**Mecánica:** 1) Escuchar el recuerdo de la cocinera. 2) Arrastrar una receta base de tres ingredientes a la olla y ejecutar la primera prueba. 3) Cambiar solo una tarjeta, por ejemplo culantro, y comparar el indicador de hierbas con la muestra inicial. 4) Ajustar la corredera de fuego y servir; el informe compara ambas pruebas.

**Error y consecuencia:** cambiar tres ingredientes de golpe activa «No sabemos cuál produjo el cambio» y muestra un gráfico con varias diferencias. **Concepto:** estandarizar una receta y cambiar un ingrediente por vez facilita repetir y ajustar su sabor. **Informe:** «Anotaste la base y cambiaste un ingrediente por vez: así puedes relacionar el ajuste con el resultado y repetirlo. Los sabores son valores del simulador.»

### 6. Socios — una semana de decisiones compartidas

**Problema:** cuatro correderas, dos decisiones y seis semanas piden entender muchas relaciones a la vez. La confianza calculada por horas no puede representar por completo una relación entre socias.

**Mecánica:** 1) Escuchar a ambas y observar la fruta sobrante. 2) Arrastrar «reunión» y «reparto de tareas» a un acuerdo. 3) Elegir con una corredera fruta para una semana y probarla. 4) Comparar fruta comprada, vendida y perdida; ajustar para una segunda semana.

**Error y consecuencia:** comprar más fruta de la que se vende deja cajas visibles sin vender y baja la caja del juego. Sin reunión, el acuerdo aparece incompleto; no se atribuye una emoción real a un porcentaje. **Concepto:** comparar compras y ventas permite planificar inventario y conversar decisiones. **Informe:** «Comparaste fruta comprada con fruta vendida y revisaste el plan con ambas socias. Comprar de más aumenta la merma. Las cantidades son valores del simulador.»

### 7. Carga — probar una línea antes de repartir turnos

**Problema:** se combinan kW, kWh, dos líneas, tiempos y fecha límite desde el inicio; el jugador puede probar sin comprender la diferencia entre potencia y energía.

**Mecánica:** 1) Observar una línea con dos bloques de autos superpuestos. 2) Arrastrar primero uno a otra hora y ejecutar una prueba corta: el indicador de carga de la línea cambia. 3) Ubicar los tres bloques en horas y líneas y probar la noche. 4) Mostrar corte, carga alcanzada y hora del vehículo de reparto, incluido el caso de que no termine.

**Error y consecuencia:** juntar dos cargas en la misma línea y hora hace aparecer el corte y deja un auto incompleto. **Concepto:** la potencia simultánea carga la línea; la energía acumulada depende también del tiempo. **Informe:** «Separaste las cargas en el tiempo y comprobaste si cada auto recibió energía suficiente. Potencia y duración cumplen papeles distintos. Límites y tiempos son valores del simulador.»

### 8. Turno — alertar y entregar información por cama

**Problema:** el jugador revisa cuatro camas y luego clasifica nueve tarjetas; la plantilla mezcla pacientes y puede dar una lectura positiva aunque algún dato no coincida con lo realmente hecho. La tarjeta «se avisó» existe incluso si no se avisó.

**Mecánica:** 1) Observar las cuatro camas y señalar la que cambia. 2) Arrastrar «Pedir ayuda» a esa cama; guardar si realmente se avisó. 3) Ordenar cuatro tarjetas de esa cama: quién, qué cambió, qué se hizo y qué falta. 4) Añadir el pendiente de la cama 2 y entregar. La tarjeta «se avisó» solo se habilita si el aviso ocurrió; de lo contrario dice «no se avisó».

**Error y consecuencia:** entregar sin avisar muestra la tarjeta «Aviso pendiente» en rojo y evita el título de éxito. **Concepto:** alertar ante un cambio y comunicar por paciente lo observado, hecho y pendiente. **Informe:** «Avisaste por el cambio y entregaste quién es la persona, qué observaste, qué hiciste y qué falta. El caso y sus valores son simulados.»

## Mejora rápida de texto para los otros 16

Texto propuesto para el objetivo o la lectura final; debe elegirse una variante coherente con el resultado, sin afirmar acciones no realizadas.

1. **Campaña — objetivo:** «Escucha las dudas, ubica al personal y observa la caja fría. Descubrirás cómo la organización y la información influyen en una campaña simulada.»
2. **Puente — objetivo:** «Revisa la base y une los puntos con barras. Al ensayar, observa cómo la forma de la estructura y la protección de la base afectan el resultado.»
3. **Panadería — objetivo:** «Crea un letrero que se distinga del vecino y se lea de lejos. Prueba cómo cambian la lectura el contraste, el tamaño y la luz.»
4. **Cartel — objetivo:** «Coloca flechas visibles antes de los cruces y prueba el recorrido con poca luz. Aprenderás por qué ubicación y contraste importan.»
5. **Mural — objetivo:** «Escucha las tres voces, revisa la pared y distribuye los dibujos. Descubre cómo preparar el soporte y dar visibilidad a cada grupo.»
6. **Mototaxi — objetivo:** «Mide la presión en tres puntos antes de cambiar piezas. La caída de presión ayuda a localizar la fuga; después compara las frenadas simuladas.»
7. **Bus — objetivo:** «Prueba un cambio a la vez y compara el consumo con la medición anterior. Así podrás distinguir qué cambio ayudó en este modelo.»
8. **Rampa — objetivo:** «Ajusta largo y ancho para salvar el desnivel y prueba el recorrido. Observa cómo cambiar el largo modifica la pendiente y el espacio ocupado.»
9. **Cancha — objetivo:** «Abre un camino de salida para el agua y prueba dos lluvias. Comprueba que drene la cancha sin inundar la casa vecina.»
10. **Feria — objetivo:** «Ordena los puestos dejando paso libre y abre la feria. Compara circulación, acceso y visitas a los puestos del fondo.»
11. **Pedidos — objetivo:** «Ordena las estaciones, reparte el personal y carga las cajas según la ruta. Compara errores, colas y movimientos en la entrega.»
12. **Cocina — objetivo:** «Separa lo crudo de lo listo, corrige los riesgos y coordina tres pedidos. Observa cómo el orden y los tiempos afectan el servicio.»
13. **Cel — objetivo:** «Escucha a las partes y relaciona cada documento con lo que realmente muestra. Distingue la compra, el estado de la caja y la causa del daño.»
14. **Biblioteca — objetivo:** «Ejecuta el programa, encuentra dónde falla y corrígelo para un pedido, varios, ninguno y un libro prestado. Las pruebas revelan casos que una sola ejecución no cubre.»
15. **Bodega — lectura final si no hay duplicados:** «Ordenaste la compra y frenaste los eventos repetidos antes de cobrar. Probar fallas ayuda a proteger el flujo. Son valores del simulador.»
16. **Colores — objetivo:** «Prueba los botones con distintos lentes y cambia forma, texto y tamaño. Descubre por qué no conviene depender solo del color.»

## Hallazgos de código que conviene corregir junto con los textos

- `cancha3d.js`, `informe()`: `jar.c||poz.c ? TX.leePozo : TX.leeHuerto` elige la lectura del pozo incluso si solo hay jardín. Distinguir jardín, pozo, ambos y ninguno; el texto por sí solo no corrige la rama.
- `carga3d.js`, `informe()`: el título usa `!tarde.length`, pero un vehículo prioritario sin hora `listo` no entra en `tarde`. La fila sí lo marca como tarde; incluir también ese caso en la condición de éxito.
- `cel3d.js`, `termina()`: puede elegir `leeBien` con cuatro momentos suficientes aunque haya omisiones o escucha desigual. Las conclusiones específicas deben depender de las pruebas efectivamente colocadas y de lo que se afirmó. El 60 % es una regla del juego, no un estándar jurídico.
- `recreo3d.js`, `termina()`: la condición de éxito no incorpora `REQ.espera`; la lectura no refleja necesariamente el resultado. Las acciones e instrucciones sobre salud requieren revisión profesional antes de presentarse como orientación real.
- `sobras3d.js`, `riesgo()`: comentario y condición discrepan, y temperatura y horas aisladas no bastan para garantizar inocuidad. Hacer que la experiencia pida revisión responsable en lugar de certificar alimentos como seguros.
- `puente3d.js`: la prueba sí detiene el ensayo si no hay protección en la base, pero el cálculo del título final `ok2` solo comprueba costo, factor y deformación. Mantener explícito el resultado de la crecida en el éxito y explicar que el modelo no reemplaza un diseño profesional.

Los umbrales técnicos de ingeniería, electricidad, cocina y salud son parámetros del juego, no normas peruanas ni instrucciones para intervenir en situaciones reales. Las mejoras de texto se pueden aplicar sin cambiar las puntuaciones aquí: estas describen el estado revisado.
