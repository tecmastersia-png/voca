# Pitch VOCA · 4 minutos

## 0:00–0:30 · Problema

Elegir qué estudiar es difícil cuando una lista de carreras dice poco sobre cómo se vive cada camino. Para un joven de secundaria y su familia, VOCA convierte esa primera duda en una exploración que se puede jugar y conversar.

## 0:30–1:00 · Propuesta

En VOCA creas un avatar y entras a ocho islas, de Salud a Tecnología. En cada una vives una carrera de muestra en tres casos ficticios. Escuchas, investigas, tomas decisiones y ves sus consecuencias. Después confirmas qué intereses te representan: jugar una actividad no significa automáticamente que te guste.

## 1:00–2:20 · Demostración

**Plan A: web en línea.** Abrir https://voca.crm-ia.org, comprobar acceso, conexión y respuesta de Eko, y usar un perfil ficticio.

1. Mostrar el avatar, entrar al mapa y abrir un caso de Sociales. Elegir una persona y enseñar una decisión, una reunión o un acuerdo.
2. Pasar a Salud o Ingeniería, mostrar cómo cambia el mundo y abrir un caso. Volver a los caminos y confirmar intereses.
3. Enseñar los tres caminos y abrir el detalle: por qué aparece, duración, requisitos, salidas y qué podría no calzar. Las alternativas adicionales se identifican como «para explorar».
4. Pedirle a Eko que compare dos caminos y luego preguntas para alguien que ejerce. Mostrar lo que consultó y la mini ficha que arma el código.
5. Abrir «Conversarlo en casa»: la familia compara intereses y acuerda un paso con el joven.

**Plan B: local.** Preparar y ensayar la aplicación en el equipo de presentación con Node 22 o superior, siguiendo el README. Abrir `http://localhost:8790`; sin clave de IA, Eko responde con contenido preparado. Si el servicio de IA falla, cambiar al modo sin IA y explicarlo. Sin los CSV oficiales, el sistema muestra datos ficticios de ejemplo y lo indica. Mantener las capturas locales como último respaldo visual, identificándolas como capturas.

## 2:20–3:00 · Cómo funciona Eko

El motor cruza lo confirmado con la base y presenta tres caminos. Si no hay suficientes coincidencias, añade opciones identificadas para explorar. Eko conversa y elige entre cuatro herramientas: ver la ficha, buscar carreras por interés, comparar caminos y preparar preguntas; el verificador filtra determinados datos sin respaldo y órdenes que deciden por el joven. Requisitos, duración, costo referencial y salidas proceden de la base por código. La IA conversa; el código ordena.

## 3:00–3:35 · Familia y cuidado

El recorrido familiar permite compartir, comparar y acordar un siguiente paso. El prototipo no solicita nombre, DNI, colegio ni contacto, y no guarda respuestas. Con IA activa, se informa que el texto enviado a Eko va al proveedor. Si se detecta una señal de crisis contemplada, se responde con cuidado sin enviar ese mensaje.

## 3:35–4:00 · Estado y cierre

Hoy hay ocho islas, 24 casos, y modos sin IA y sin 3D. Pasan 61 pruebas automáticas. Proponemos probar VOCA con colegios y en ferias de Manantial para ayudar a jóvenes y familias a explorar caminos; esa aplicación es una hipótesis por validar. El siguiente paso es probar el recorrido en un celular y validar los casos con profesionales del Perú. VOCA orienta; el joven decide.

## Preguntas difíciles

1. **¿Por qué un juego?** Permite explorar situaciones concretas y conversar sobre intereses. Su efecto en decisiones vocacionales requiere validación con usuarios.
2. **¿En qué se diferencia de un test?** El joven prueba situaciones y confirma qué le representa antes de ver caminos explicados; VOCA no diagnostica aptitudes.
3. **¿La IA elige la carrera?** No. El código ordena caminos a partir de lo confirmado y la base; el joven decide cuáles explorar.
4. **¿Y si hay menos de tres coincidencias?** Se completan tres opciones y las adicionales se identifican como «para explorar».
5. **¿Cómo controlan las invenciones?** Eko consulta herramientas y un verificador filtra determinadas afirmaciones sin respaldo. Puede recurrir a respuestas preparadas; el filtro no garantiza perfección.
6. **¿Las notas o el presupuesto cierran puertas?** No cambian el orden. La pensión es referencial: un mínimo de cero no demuestra que una opción sea gratuita o accesible.
7. **¿Qué ocurre con los datos?** No se solicitan datos identificatorios ni se guardan respuestas. Con IA activa, el texto enviado a Eko va a Groq previo aviso.
8. **¿Y ante una crisis?** Una frase detectada activa una respuesta de cuidado y no se envía al proveedor. La detección por frases puede fallar y no sustituye ayuda profesional.
9. **¿Los casos representan el Perú?** Son ficticios y se apoyan en O*NET de Estados Unidos. Su validación con profesionales peruanos está pendiente; siete islas tienen textos en borrador.
10. **¿Qué pasa sin IA?** La aplicación puede ejecutarse en local y Eko usa respuestas preparadas sin clave. Conviene ensayar antes el equipo y el recorrido.
11. **¿Se probó con jóvenes?** Esta copia no acredita validación con jóvenes reales. El siguiente paso es realizarla con consentimiento y cuidado apropiados.
12. **¿Cómo escalaría?** La hipótesis inicial son colegios y ferias de Manantial. Antes de escalar hay que validar utilidad, costos y condiciones de uso de datos y servicios.
