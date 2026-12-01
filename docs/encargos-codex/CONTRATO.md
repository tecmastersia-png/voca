# Contrato de un simulador 3D

Three.js **r128**, scripts clásicos (sin módulos ni librerías nuevas), CSP estricta (sin `eval`, sin recursos externos, sin estilos en línea dentro de HTML). Un solo contexto WebGL: el núcleo usa el renderizador `R` del juego con una escena propia.

## Forma
```js
registrarSim('CASO',(X,D)=>{            // D = practicas.json → CASO → sim
  const es=X.escena;                     // THREE.Scene propia; agrega todo aquí
  // … construir escenario, modelo de cálculo y fases …
  return {paso(dt,t){}, toca(x,y,ev){}, baja(x,y){return false}, arrastra(x,y){}, suelta(x,y){}, auto(){return null}};
});
```
Todo vive dentro de la función: **ningún global nuevo**. Colores sRGB → siempre `C(0xRRGGBB)`.

## Lo que da el núcleo
| Función | Para qué |
|---|---|
| `X.camara({tx,ty,tz,az,el,d,an,min,max,elMin,elMax},ya)` | Cámara en órbita. `an` = metros de ancho que **deben caber** (imprescindible en celular vertical). `ya=true` sin transición |
| `X.sol(color,int,[x,y,z],cielo,suelo,amb)` `X.cielo(a,b,c)` `X.exposicion(v)` | Luz con sombras, cielo degradado, exposición. En interiores usa además 1–2 `PointLight`/`SpotLight` sin sombra |
| `X.sala({w,d,h,muro,zocalo,piso,ventanas})` | Habitación abierta hacia +z |
| `X.malla(geo,mat,x,y,z)` `X.caja(w,h,d,color\|mat,x,y,z,r)` `X.cil(a,b,h,color\|mat,x,y,z,n)` `X.barra(malla,A,B,radio)` | Piezas con sombra (no se agregan solas: `es.add(...)`) |
| `X.lamina(w,h,px,f(ctx,ancho,alto),x,y,z,brilla)` | Pantallas, carteles, gráficos vivos: `.pinta()` para redibujar (máx. 10 veces/s) |
| `MATS.concreto/madera/acero/tierra/pasto/roca()`, `ruidoTex(clave,base,[colores],rep)`, `textura(clave,tam,rep,pinta)` | Materiales con textura generada |
| `figura({...})` | Persona de proporción adulta. `detalle:true` si se ve de cerca. `userData`: `anda(f)`, `quieto(t)`, `sienta()`, `acuesta()`, `brazo(lado,hombroX,hombroZ,codo)`, `mira(y,x)`, `gesto('neutro'\|'alivio'\|'malestar'\|'habla',t)` |
| `X.etiqueta(v,texto,clase,f)` | Rótulo anclado a un punto; con `f` es botón. Devuelve `{v,ver,texto(s,estado),quita(),b}` |
| `X.medida(id,nombre,valor,estado)` `X.sinMedidas()` | Indicadores del pie (máx. 4). Estado `'ok'\|'ojo'\|'mal'\|''` |
| `X.controles([{n,sub,f,on,main,off}])` | Botones del pie (máx. 5). `main` = acción principal |
| `X.objetivo(texto)` `X.avisar(texto,tipo)` | Qué hacer ahora (máx. 90 letras) / mensaje corto que desaparece (`'mal'`, `'ok'`) |
| `X.pantalla(v)` `X.rayo(x,y)` `X.elige(x,y,lista)` `X.enPlano(x,y,alt)` `X.enFrente(x,y,v)` `X.cerca(x,y,[{p}],radio)` | Tocar y arrastrar en 3D. Para piezas chicas usa `X.cerca` con radio ≥ 34 px |
| `X.informe({titulo,filas:[[dato,valor,pedido,estado]],lectura,resumen,otra})` | Cierre obligatorio. `otra()` vuelve a la fase de decisión **conservando** lo hecho |
| `X.calm`, `X.t`, `sfx('pop'\|'clue'\|'stamp'\|'warm'\|'tense'\|'win')` | Menos movimiento, tiempo, sonidos |

`baja(x,y)` devuelve `true` si el dedo tomó una pieza; si no, el arrastre gira la cámara. `auto()` devuelve la **siguiente acción útil como función** (lo usan «Ver un paso» y las pruebas) o `null` solo mientras algo se resuelve solo; llamarla siempre debe llevar al informe, aunque el usuario haya dejado cosas a medias o mal.

## Estructura de todo simulador
1. **Observar / medir** (15–25 s): el usuario descubre el problema usando un instrumento. No se lo cuentes antes.
2. **Decidir y hacer** (40–80 s): manipula piezas 3D con consecuencias que se calculan en vivo.
3. **Ensayar** (10–20 s): se pone a prueba; la consecuencia se ve en el mundo, no solo en un número.
4. **Informe**: lo logrado frente a lo pedido, qué se sacrificó. Nunca nota, estrellas ni «eres bueno para esto».

## Vara de calidad (se rechaza si falla uno)
1. **Madurez:** aspecto de simulador profesional. Proporciones reales en metros. Nada de ojos gigantes, caritas, colores de juguete, confeti, globos de historieta ni lenguaje infantil.
2. **Modelo real:** hay ecuaciones o simulación por cuadro (física, flujo, colas, termodinámica, fisiología simple, lógica de programas). Los indicadores salen del modelo, nunca de valores fijos. Escribe en un comentario las fórmulas y unidades.
3. **Compromiso:** costo, tiempo, riesgo o personas compiten entre sí; no se puede maximizar todo. Hay ≥ 2 soluciones que cumplen y varias que no.
4. **Fallo con sentido:** lo mal hecho se ve en 3D y en el dato, se explica en una frase concreta y se puede corregir sin empezar de cero. Nunca humilla ni asusta.
5. **Manos:** la acción principal es manipular en 3D (arrastrar, colocar, girar, trazar, ajustar mirando). Los botones del pie solo eligen material, modo o ensayan. Si todo se resuelve con botones, está mal.
6. **Arte:** escenario completo con primer plano, medio y fondo; luz con dirección e intención (hora del día, lámparas), sombras, materiales con textura y rugosidad distinta, objetos reconocibles hechos de muchas piezas; detalles peruanos sobrios. Ningún plano vacío, nada flotando, enterrado ni atravesado. Cámara que cuenta: se acerca a lo importante.
7. **Vida:** algo se mueve siempre (personas, agua, vapor, máquinas, luz), con `dt`, sin `Math.random` en el dibujo (usa semilla).
8. **Celular vertical 390×844:** con `an` todo lo necesario se ve sin girar; zonas tocables ≥ 44 px; nada detrás de la cabecera ni del pie.
9. **Rendimiento:** ≤ 170 000 triángulos y ≤ 400 llamadas (objetivo 260); usa `InstancedMesh` o reutiliza geometrías y materiales; nada de crear objetos en `paso`. Sin posprocesos.
10. **Textos:** español claro de Perú, tuteo, frases cortas, sin tecnicismo sin explicar; todos en `sim.textos` o datos del JSON (sin `<`). Con tildes y signos de apertura. `titulo` ≤ 44 letras, `resultado` ≤ 90 y en pasado.
11. **Cuidado:** casos ficticios; sin sangre, armas ni sustos; salud siempre «simulación», sin dosis ni tratamientos reales; derecho sin culpables ni leyes citadas; electricidad y cocina sin instrucciones peligrosas para casa. Nunca decir que una carrera «es para ti» ni citar sueldos, universidades o marcas.
12. **Números de juego:** costos y límites son valores ficticios; el `lectura` del informe lo dice cuando haga falta («valores del simulador»).
13. **Original:** no copies escenas, personajes, arte ni niveles de otros productos.
14. **Limpieza:** nada queda vivo al salir (todo cuelga de `X.escena`; sin `setTimeout`, sin oyentes propios en `window`).

## Forma del JSON
```json
"sim": {"nombre":"CASO","titulo":"…","resultado":"…","requisitos":{…},"…datos…":[…],"textos":{…}}
```
