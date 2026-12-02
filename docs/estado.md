# Estado de VOCA (tablero del equipo)

Lo actualiza TecMasters en cada subida. Última: mié 2-dic-2026, madrugada. Cierre: **mié 2-dic, 4:00 p. m.** (entregar antes de 2:00 p. m.).

## En línea
https://voca.crm-ia.org (**abierta, sin contraseña**, a pedido de TecMasters para que Codex la pruebe; se puede volver a cerrar al publicar sin `--abierto`). Guardar en GitHub no actualiza la web: TecMasters revisa, prueba y publica.

## Hecho
- Ocho islas jugables, 24 casos, cinco tipos de escena.
- Preguntas con íconos, tres caminos visuales, ¿y si…?, recorrido familiar y hoja.
- Eko con IA (Groq): consulta fichas, compara caminos, prepara preguntas, muestra qué consultó y una mini ficha exacta; verificador y pausa de cuidado. Voz: solo la del navegador.
- 79 pruebas con la data del reto. Candado contra claves.
- Borrador de láminas, guion y pitch en `entrega/`.

## Mundos
Las **ocho islas están en línea** y se jugaron completas con un robot de prueba (24 casos). Textos de siete islas: borrador, para que Loribel los perfeccione. Codex mejorará el arte de seis islas cuando recupere cupo.

## En curso
| Quién | Qué |
|---|---|
| Loribel | **Perfeccionar los textos borrador** de `industria`, `salud`, `tecnologia`, `arte`, `ingenieria`, `negocios` y `servicios` (una por vez), más baile, agua y reunión; decidir `docs/propuestas-frases.md`; opinar sobre guion y láminas |
| TecMasters | Prueba en celular real, fluidez, pulir láminas 2, 4 y 5 |
| Codex | Encargos de desarrollo en copias aparte |

## Por decidir
- Quién graba el video y quién presenta el pitch.
- Permiso de Manantial para mostrar su data y abrir la web sin contraseña.
- Nombres para la licencia MIT.

## Fechas
- Lun 30, 10 p. m.: recorrido completo en celular real o se corta la segunda isla.
- Mar 1, noche: congelar. Grabar video.
- Mié 2, antes de 2:00 p. m.: entregar.

## 2-dic (madrugada)
- Los 24 juegos tienen tarjeta «Cómo se juega» (3 pasos, «Ganas si:» y pista) y botón Eko dentro del juego; tras 15 s sin avanzar aparece una pista.
- Ocho juegos rehechos con Codex (recreo, turno, agua, losa, sobras, carta, socios, carga) y bodega rehecha: conectar el flujo de una compra y protegerla de cobros dobles. El robot los termina en los 4 modos.
- Eko explica por qué aparece cada carrera (IA, verificada contra las fichas) y qué podría no encajar.
- Inicio más corto: dos preguntas, el caso en una sola pantalla y el acuerdo familiar un tema a la vez con botón de voz.
- 87 de 87 pruebas.
- En curso: ronda gráfica de Codex en 5 equipos (quitar lo que sobra, mejor encuadre en celular, que el problema se vea pasar).

## 30-nov (madrugada)
- Arte nuevo en Arte, Ingeniería, Negocios y Servicios; cielo propio en cada isla.
- Lo vivido en cualquier isla (por ejemplo «salud» o «programar») ya aparece en «¿Cuánto de esto es tuyo?».
- Cada isla tiene su `reunion.json` (cuatro formas de llevar la reunión; borrador para Loribel).
- Revisión adversaria: más señales de crisis, verificador más estricto, límite de intentos de clave, plazo de red y movimiento reducido.

### Para Loribel, por orden
1. `industria/casos/mototaxi.json`, finales: «Encontraste la fuga con pruebas…» afirma cosas que el joven quizá no eligió. Que el final valga para cualquier decisión. Revisar lo mismo en los demás finales.
2. `salud/casos/campana.json`, revisar: «Vino más gente, pero la fila es un caos» da por hecho un resultado. Idea: «Algunas personas se acercan y aparece una fila. ¿Qué haces?».
3. `social/eko.json`: «Imagina que eliges una y sale mal…» suena a fracaso. Idea: «Al pensar en elegir un camino, ¿qué te gustaría entender mejor?».
4. Los `reunion.json` de cada isla (botón hasta 36 letras, respuesta hasta 44).

## 30-nov (mañana): recorrido cerrado de inicio a fin
- Bienvenida, islas sugeridas según lo que contó el joven, caso a medias que se puede retomar, cierre de cada isla, turno de la familia separado y hoja que se copia, comparte o imprime.
- `app/pruebas/extremo.test.mjs` juega los 24 casos de las ocho islas tres veces, con decisiones distintas, más caminos, familia, Eko y perfiles (sin 3D).
- La cámara evita objetos delante. Los finales ya no atribuyen al joven acciones que no eligió (pedido 1 de la lista anterior, resuelto como borrador; Loribel puede mejorarlos).
- Falta: celular real, lector de pantalla real y validación con jóvenes.

## 1-dic: contexto, práctica y familia (pedidos de Loribel por WhatsApp, 30-nov)
- «¿Qué espera tu familia?», «¿A ti qué te preocupa?» y «Explora estas carreras»: hechos. La pregunta extra queda sola, sin explicación.
- Cada caso: 1) entender el problema, 2) manos a la obra (tarea del oficio), 3) acuerdo. Las pistas salen una sola vez.
- La familia ya no llena nada: recibe un plan que se lee, se copia, se comparte o se imprime.
- La bienvenida y cada pantalla explican el juego a quien nunca oyó de VOCA. «Caminos» ahora se dice «carreras».
- Prácticas en `app/contenido/<isla>/practicas.json` (título, instrucción y resultado se pueden pulir).

## 1-dic (mañana): simuladores 3D
- TecMasters pidió prácticas en 3D y serias, para 5.º de secundaria. Motor: `app/public/js/sim/nucleo3d.js`; datos: clave `sim` de cada caso en `app/contenido/<isla>/practicas.json`.
- **Listos (10 de 24 casos, las 8 carreras):** calor en el patio, robot de biblioteca, puente, señales, audiencias (celular, losa, agua), freno de mototaxi, feria y cocina.
- **Los otros 14** usan por ahora el juego 2D (`app/public/js/juegos/`), que también sirve cuando el equipo no puede con 3D.
- Para ver uno directo, en local: `http://localhost:8792/?sim=isla/caso`. Prueba sin navegador: `node app/pruebas/sim-robot.mjs isla caso`. Fotos: `node docs/encargos-codex/fotos.cjs isla caso`.
- Los montos, temperaturas y límites son **valores del simulador**: falta que los revise alguien de cada profesión.
- Acuerdos y problemas de los 24 casos reescritos para que se entiendan solos. Loribel: por favor léelos, sobre todo Derecho y Mecatrónica.
- Falta probar en celular real.

## Ajustes tras la prueba en celular (1-dic)
- Ningún grupo, sugerencia o botón queda escondido a la derecha; si hay más contenido abajo, el panel lo avisa.
- Cada pista se lee: texto en `pistas_ver` de cada caso y, en algunas, un plano o una hoja. Textos por revisar: Loribel.
- Cada opción del acuerdo dice qué se hará, qué gana y qué cuesta (`detalles`). Textos por revisar: Loribel.
- Eko recibe el caso completo y contesta directo, también sin IA. No da por descubierta una pista que aún no se vio.
- Mapa, Mis carreras, Mi patrón y Saltar un simulador preguntan antes de salir.
- Se quitaron «Caminando hacia», «Volviendo a» y frases repetidas.

## Los 24 casos en 3D (1-dic, noche)
- Cada caso tiene su simulador: 21 hechos a medida y 3 de Derecho que comparten la sala de audiencia.
- `app/public/js/sim/kit3d.js` reúne piezas comunes: calle, cuarto, arrastre a un lugar, correderas y puntos por revisar.
- Los juegos 2D quedan solo como respaldo si el equipo no puede mostrar 3D.
- Falta: probar en celular real y que profesionales revisen valores y textos.

## 2-dic (madrugada): acabado gráfico y jurado de prueba
- Los 24 juegos pasaron por una ronda de acabado: menos relleno, cámara más cerca en celular, el problema se ve ocurrir y la corrección se ve funcionar.
- Tres revisiones de Codex jugaron la web en vivo como jurado (notas 6 a 8 de 10). Se corrigió lo que encontraron:
  - Si la solución no cumple la meta o se salta una parte, el cierre dice «Caso por terminar» (antes decía «Caso resuelto»).
  - Saltar el acuerdo ya no dice «Todos aceptaron».
  - Los títulos de informe con fallo dicen «todavía no cumple la meta».
  - El aviso de que el equipo no tiene voz sale una sola vez y apaga la voz automática.
  - La etiqueta «Lo que dijiste» de la pensión ya no se corta, y «Ciberseguridad» no se parte.
- Hecho el 2-dic (mañana), lo que propuso el jurado:
  - **Escena final con la solución:** al cerrar un simulador con la meta cumplida se guarda una foto de lo que armó el jugador; en el cierre aparece en el mundo 3D como un cartel «Tu solución, aplicada» (por ejemplo, el letrero de la panadería). Si falló o saltó, no aparece.
  - **Fuente y fecha en cada ficha:** junto a duración, requisitos y pensión se ve de dónde sale el dato (base de Manantial para HACK[CIS] UNI 2026, fila de la carrera, revisada el 28-nov-2026), que requisitos y costos dependen de cada institución y un enlace a Ponte en Carrera (Minedu) para comparar.
  - **Preguntas antes de las carreras:** la pantalla «De lo que jugaste» avisa cuántas pantallas vienen; las preguntas extra dicen «pregunta 1 de 2» y todas las pantallas opcionales tienen «Ver mis carreras ya».

## 2-dic (mediodía): ronda final de juegos
- Mezcla con mecánicas de juegos conocidos (solo la mecánica; sin nombres ni arte): 16 simuladores rehechos por Codex y unidos tras pasar el robot en sus 4 modos: agua, audiencia (cel), bus, mototaxi, campaña, recreo, turno, biblioteca, bodega (tuberías), colores, cartel, cancha (cavar canales), puente (barras que cambian de color con la carga), feria, cocina y sobras. Se quitaron las fases de solo mirar antes de jugar.
- Para todos: estrellas al terminar (3 si cumple todo, 2 si hay algo por mirar, 0 si no cumple), viñeta de imagen, respuesta visual a cada acierto y error, voz en «Cómo se juega» y en lo que dicen las personas.
- Sin cambios en esta ronda: losa, carga, panadería, mural, rampa, pedidos, socios y carta.
- Robot: 24 de 24 terminan en sus 4 modos. Pruebas: 87 de 87.
