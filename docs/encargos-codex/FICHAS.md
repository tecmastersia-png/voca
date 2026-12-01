# Fichas de los 23 simuladores

Cada ficha es un mínimo: mejórala, no la recortes. Entre paréntesis, la ruta `isla/caso`. «Cumple» = filas del informe. Los números son valores de juego: ajústalos hasta que haya al menos dos soluciones buenas y varias malas.

---
# Primera tanda — PRINCIPAL de cada carrera

## 1. Respuesta al calor en el patio (`salud/recreo`) — Enfermería
**Escena:** patio de colegio a las 12:40 con sol fuerte: losa con líneas, aulas con corredor techado, árboles, bebedero, kiosco, mesa de enfermería con camilla, toldo enrollado. 8 estudiantes (figura) caminan, conversan o juegan; calor visible en la luz.
**Observar:** recorres el patio y tocas a quien te preocupa; la cámara se acerca (`detalle:true`) y mides arrastrando instrumentos a su lugar: termómetro en la frente, reloj para respiración (cuentas 15 s reales acelerados tocando cada respiración que ves en el pecho), prueba de pliegue o pregunta corta. Tres están en riesgo distinto; dos solo están cansados.
**Modelo:** por persona, temperatura corporal `T' = k·(ambiente+actividad+sol) − enfriamiento`, hidratación `H' = −sudor + agua`, malestar = f(T,H). Sombra, agua, paño, reposo y aflojar ropa cambian términos; cada uno tiene tiempo y unidades limitadas (2 lugares en la camilla/sombra, 6 vasos, 3 paños, 1 ayudante).
**Decidir:** orden de atención y recursos, arrastrando personas a la sombra y recursos a personas; y una medida de prevención para todos (mover el recreo, desplegar toldo girándolo, reparar bebedero).
**Ensayo:** 20 minutos acelerados; curvas en la pantalla del puesto.
**Cumple:** todos bajo 38,0; nadie espera más de 6 min en riesgo alto; agua usada; prevención. **Sacrificio:** atender rápido a uno retrasa a otro; avisar a familia/posta cuesta tiempo pero es obligatorio si alguien confunde respuestas.

## 2. Robot de la biblioteca (`tecnologia/biblioteca`) — Desarrollo de software
**Escena:** depósito de biblioteca con estantes altos, pasillos, faja y mostrador; robot transportador realista (chasis, ruedas, brazo elevador, sensor con haz visible), lámparas industriales, dos personas trabajando.
**Observar:** ejecutas el programa actual y lo ves fallar (se cae si el libro ya está reservado). Registro (log) en una pantalla 3D.
**Programar:** editor de bloques con **pseudocódigo legible** en una lámina junto al robot: `avanzar hasta estante`, `si hay libro`, `si no`, `repetir mientras haya pedidos`, `tomar`, `entregar`, `avisar`. Se arrastran e insertan con sangría; máx. 12 bloques.
**Modelo:** intérprete real con pila de condiciones/bucles; 4 casos de prueba (pedido normal, libro prestado, dos pedidos iguales, conexión caída). Cada prueba se ejecuta en 3D paso a paso (velocidad regulable) y marca la línea exacta que falla.
**Cumple:** pruebas superadas 4/4; instrucciones usadas; tiempo del recorrido; mensaje claro al usuario cuando no hay libro. **Sacrificio:** programa corto vs. que cubra errores.

## 3. Evacuación y señales (`arte/cartel`) — Diseño gráfico
**Escena:** corte 3D de un piso de colegio (aulas, pasillos en L, escalera, puerta que al abrirse tapa pared, vitrinas), luces de emergencia; 40 estudiantes con `InstancedMesh` + 8 figuras cercanas.
**Observar:** simulacro sin cambios; mapa de calor de atascos sobre el piso y trayectorias equivocadas. En primera persona desde la altura de un alumno, compruebas qué señal se ve (cono de visión, distancia, contraste calculado).
**Diseñar:** colocas carteles en paredes/piso/colgantes arrastrando, los giras y eliges composición en una lámina: flecha, tamaño de texto, color de fondo y figura. Contraste = razón de luminancia real; legibilidad por distancia = altura de letra/200.
**Modelo:** agentes con navegación por grilla; cada uno decide en el cruce según la mejor señal visible; confusión si dos señales se contradicen; densidad reduce velocidad.
**Ensayo:** con luz normal y con luz baja.
**Cumple:** tiempo de salida ≤ 75 s; perdidos 0; contraste ≥ 4,5; presupuesto de 6 carteles. **Sacrificio:** más señales confunden y cuestan.

## 4. Reconstrucción de los hechos (`social/cel`) — Derecho
**Escena:** sala de audiencia sobria (estrado, mesas, sillas de público, ventanales), jueza, dos partes, asistentes con `detalle:true`; en el centro, una **maqueta holográfica** de la ruta del paquete: tienda → moto → portería → casa.
**Observar:** escuchas 4 declaraciones (texto corto + gesto); cada una se convierte en fichas de afirmación.
**Decidir:** línea de tiempo 3D de 5 momentos; arrastras pruebas (foto del empaque, boleta, registro de portería, mensaje, caja golpeada) al momento que sustentan. La reconstrucción se reproduce en la maqueta: lo probado se ve sólido, lo supuesto translúcido. Preguntas a una parte señalando la contradicción; cada pregunta consume tiempo de audiencia (7).
**Modelo:** grafo afirmación–prueba con peso, pertinencia y contradicción; «certeza por tramo» = combinación de pesos; trato parejo = diferencia de tiempo entre partes.
**Ensayo:** presentas la teoría y la otra parte objeta los tramos débiles: los defiendes o reconoces que no está probado.
**Cumple:** tramos sustentados; contradicciones aclaradas; trato parejo; afirmaciones sin prueba 0. La conclusión nunca nombra culpable: distingue lo probado de lo no probado y propone acuerdo.

## 5. Taller: frenos de mototaxi (`industria/mototaxi`) — Mecatrónica
**Escena:** taller iluminado con fluorescentes, banco, tablero de herramientas, gata hidráulica, mototaxi 3D detallada (chasis, cabina, toldo, tres ruedas con rayos, tambor/disco, cañerías, pedal).
**Observar:** subes la moto bombeando la gata; desmontas rueda (aflojas tuercas girando el dedo; si lo haces en cruz es más parejo); conectas manómetro en 3 puntos: la presión cae después de la manguera. Ves la gota.
**Hacer:** cambias manguera (ajuste con torque: aguja; poco fuga, demasiado daña), eliges pastilla (3 materiales: fricción, calor, costo), purgas con la secuencia pedal–válvula viendo burbujas en el tubo, montas.
**Modelo:** presión `p=F·ventaja/A·(1−aire)(1−fuga)`, fuerza de frenado `μ·p·A`, distancia `d=v²/(2a)+v·t_reacción`, calor que baja μ en frenadas repetidas.
**Ensayo:** pista con 3 frenadas (30 km/h vacía, 30 con pasajeros, bajada): marcas de distancia en el piso.
**Cumple:** distancia ≤ 9 m; presión estable; torque en rango; costo. **Sacrificio:** repuesto barato se calienta; mejor repuesto supera lo que la dueña puede pagar hoy.

## 6. Plano de una feria (`negocios/feria`) — Administración
**Escena:** pasaje peruano al atardecer visto en 3D (fachadas, postes, cables, empedrado, banderines sobrios), 8 puestos con toldo y productos; 45 visitantes instanciados + figuras cercanas, coche de bebé y silla de ruedas.
**Observar:** un día normal acelerado; mapa de flujo en el piso, ventas por puesto, tiempo perdido en atascos; tocas visitantes y puestos para saber qué buscan.
**Decidir:** arrastras y giras puestos sobre rejilla de 1 m, defines entrada/salida, zona de descanso y horario de carga; reglas de ancho (silla 1,2 m; emergencia 2,4 m).
**Modelo:** agentes con preferencias, campo de distancias, capacidad de cola (llegadas/servicio), visibilidad de cada puesto, competencia entre iguales, satisfacción.
**Ensayo:** 3 franjas (mañana, salida escolar, lluvia).
**Cumple:** ventas totales; puesto menos favorecido ≥ 60 % del promedio; paso accesible; espera media. **Sacrificio:** máximo de ventas deja a uno atrás; más espacio reduce puestos.

## 7. Servicio de almuerzo (`servicios/cocina`) — Gastronomía
**Escena:** cocina profesional (acero, campana, 3 hornillas, plancha, refrigerador, mesa fría, pase), vapor, llama que cambia con la perilla; 3 cocineros (figura con delantal); ventana al salón.
**Observar:** recorres la estación con termómetro y reloj; descubres cruce entre crudo y listo, piso mojado y pedido repetido.
**Hacer:** organizas el tablero (arrastras estaciones y personas), cortas (trazos sobre el alimento; tamaño uniforme → cocción pareja), regulas fuego, controlas temperatura interna y emplatas 6 pedidos en 8 min simulados.
**Modelo:** calor por alimento `T'=h·(Tsartén−T)`, dorado, sobrecocción, enfriamiento en el pase, distancia caminada, riesgo de contaminación por cruces.
**Cumple:** pedidos a tiempo; temperatura segura; merma; riesgo 0. **Sacrificio:** adelantar cocción baja calidad; más hornillas a la vez exige más manos.

---
# Segunda tanda — los demás casos (reusa escena y piezas del principal de tu isla, copiándolas en tu archivo)

## Salud
**8. Campaña informada (`salud/campana`)** — Posta barrial con carpas. Diseñas el circuito: triaje, información, punto de vacunación **simulada**, observación. Arrastras estaciones, sillas, carteles y personal; conversas con 5 personas con dudas distintas (elige escuchar, mostrar dato, dar tiempo; nunca presionar). En primer plano practicas el gesto con un brazo de entrenamiento: limpieza, ángulo y presión estable con aplicador de práctica sin aguja. Modelo: colas, confianza por trato, aforo, cadena de frío de la caja (temperatura según apertura). Cumple: informados, espera ≤ 12 min, caja 2–8 °C, observación 15 min. Sacrificio: rapidez vs. explicación.
**9. Entrega de turno (`salud/turno`)** — Sala de hospital de noche con 4 camas, monitores con ondas reales dibujadas. Ronda: revisas pulso (contar latidos), frecuencia respiratoria, dolor y pendientes; detectas el paciente que cambia. Ordenas la entrega con método situación–antecedente–evaluación–pedido arrastrando datos a un tablero; información irrelevante roba segundos. Modelo: deterioro por minuto, probabilidad de olvido según carga y orden. Cumple: datos críticos transmitidos, tiempo, alertas atendidas.

## Tecnología
**10. Doble cobro (`tecnologia/bodega`)** — Bodega + sala de servidores abstracta: cada compra viaja como paquete luminoso por lector → app → servidor → banco → boleta. Reproduces el fallo con red lenta; pones puntos de control, lees estados, y reparas con identificador único, espera, reintento o cola (arrastrando módulos). Modelo: eventos con latencia y reintentos. Cumple: 200 compras simuladas con 0 dobles, 0 perdidas, espera ≤ 2 s. Sacrificio: seguridad vs. rapidez.
**11. Interfaz accesible (`tecnologia/colores`)** — Laboratorio de usabilidad: celular gigante en mesa, 4 usuarios con lentes de simulación (daltonismo rojo‑verde y azul, baja visión, sol). Diseñas botones (color, forma, tamaño, texto, vibración) y miras por cada lente (filtros calculados con matrices). Prueba con usuarios: aciertos y tiempo (ley de Fitts). Cumple: diferencia ≥ 3:1 en los cuatro, objetivo ≥ 44 px, error ≤ 5 %.

## Ingeniería civil
**12. Acceso universal (`ingenieria/rampa`)** — Frente de biblioteca en 3D con desnivel de 1,05 m, vereda, árbol, jardinera y puerta. Diseñas la rampa moviendo puntos: tramos, pendiente, descansos, giro, ancho, baranda, textura. Modelo: esfuerzo por pendiente y longitud, riesgo con lluvia, área ocupada, costo por m³ de concreto. Ensayo con silla manual, coche y persona con bastón, seco y mojado. Cumple: pendiente ≤ 8 %, descanso cada 9 m, ancho ≥ 1,2 m, costo. Sacrificio: talar o rodear el árbol.
**13. Drenaje de la cancha (`ingenieria/cancha`)** — Terreno 3D como malla de alturas; esculpes pendiente, cunetas y pozo con el dedo; agua por celdas (ecuación de flujo por diferencia de nivel) visible y con brillo. Eliges tubería, filtro, jardín de lluvia, pavimento permeable. Ensayo: lluvia de 20, 40 y 60 mm/h. Cumple: cancha seca en 30 min, casa vecina 0 cm, biohuerto recibe agua, costo y volumen de tierra.

## Arte y diseño
**14. Identidad de una panadería (`arte/panaderia`)** — Calle 3D de día y noche. Compones el letrero (volumen, letra, símbolo, color, luz, altura) y lo ves a 5, 20 y 50 m, desde bus y a pie. Modelo: contraste, legibilidad por distancia, parecido con el vecino (distancia de color + forma), atención de peatones por saliencia. Cumple: se reconoce a 20 m, parecido ≤ 35 %, presupuesto. Sacrificio: llamar la atención vs. respetar la calle.
**15. Mural del barrio (`arte/mural`)** — Muro 3D con humedad y textura; escuchas a tres grupos y compones capas (figura, paisaje, trama, color) arrastrando en el muro; preparas la pared (medir humedad, sellar) y pintas zonas con rodillo/aerosol sobre textura de lienzo real. Modelo: paleta (armonía/contraste), representación equilibrada de los tres grupos por área y posición, durabilidad según preparación y pintura. Ensayo: sol y lluvia de 3 años acelerados. Cumple: equilibrio ≥ 25 % por grupo, durabilidad, costo.

## Derecho y sociales
**16. Uso de la losa (`social/losa`)** — Barrio de noche con losa, casas y sonómetro: mides decibeles caminando con el instrumento (atenuación por distancia y muros). Negocias un horario 3D (bloques de tiempo × volumen × lugar) con tres partes cuyas necesidades descubres preguntando. Modelo: ruido por casa, utilidad de cada parte, acuerdos que se cumplen según control. Ensayo: una semana. Cumple: ≤ 50 dB en dormitorios tras las 22 h, horas de baile, confianza.
**17. Quebrada turbia (`social/agua`)** — Quebrada 3D con taller, colegio y casas. Tomas muestras con cadena de custodia (rotular, sellar, hora), mides turbidez con disco; separas hecho de suposición en el expediente y pides medidas. Modelo: transporte de sedimento por tramo y lluvia; más de una fuente posible. Audiencia con las partes. Cumple: tramo identificado con evidencia, muestras válidas, medidas proporcionales; sin acusación no probada.

## Mecatrónica
**18. Consumo del bus (`industria/bus`)** — Bus en fosa con capó y tren motriz visible; escáner con curvas vivas (aire, presión de llanta, inyección, temperatura). Formulas hipótesis y pruebas una variable a la vez (dinamómetro). Modelo: potencia = rodadura + aire + eficiencia; combustible por km. Cumple: −18 % de consumo, costo, causa demostrada (prueba A/B). Sacrificio: cambiar todo cuesta más y no enseña la causa.
**19. Estación de carga (`industria/carga`)** — Tablero eléctrico **simulado** y 4 cargadores. Mides corriente por circuito, separas líneas, eliges cable e interruptor y programas potencia por hora. Modelo: `I=P/V`, caída de tensión, calentamiento `I²R`, disparo. Ensayo: noche con cola de autos. Cumple: sin disparos, cable ≤ 60 °C, todos cargados antes de las 6:00, costo. Aclara que es simulación y que en la realidad lo hace personal autorizado.

## Administración
**20. Despacho sin errores (`negocios/pedidos`)** — Taller de mochilas: mesa, estantes, faja, códigos y camioneta. Observas errores, rediseñas el flujo (estaciones, etiquetas, verificación) y empaquetas cajas 3D en la camioneta según ruta de entrega. Modelo: colas, tasa de error por paso, recorrido (km) y carga. Cumple: error ≤ 1 %, entregas a tiempo, costo por pedido.
**21. Sociedad y números (`negocios/socios`)** — Local de jugos en marcha. Durante 8 semanas aceleradas decides precio, inventario, horas y reparto; ves clientes en 3D, caja, merma y cansancio. Conversas con las dos socias para fijar reglas. Modelo: demanda según precio y espera, flujo de caja, confianza por reglas cumplidas. Cumple: caja ≥ S/ 800, merma ≤ 8 %, carga pareja, acuerdo escrito.

## Gastronomía
**22. Un plato con identidad (`servicios/carta`)** — Cocina de prueba: formulas una receta regulando ingredientes (gramos) con cucharas y balanza 3D, cocinas con control de temperatura y emplatas en 3D. Modelo: perfil de sabor (5 ejes) + textura + costo por porción + recuerdo. Panel de tres comensales prueba y opina. Cumple: perfil coincide con la historia de la familia, costo ≤ S/ 9, servicio ≤ 12 min. Sacrificio: novedad vs. memoria.
**23. Menos merma (`servicios/sobras`)** — Almacén, cámara fría y huerto. Auditas la basura pesando y clasificando (balanza), rotas el inventario por fecha y temperatura, planificas menú y compras de 5 días y destinas excedente apto a comedor o compost. Modelo: demanda, vida útil `f(temperatura, días)`, costo, riesgo. Cumple: merma −60 %, riesgo 0, costo, raciones aprovechadas.
