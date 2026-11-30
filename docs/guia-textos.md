# Guía para escribir los casos y las frases

Todo lo que se lee en el juego sobre los casos está en `app/contenido/social/` y `app/contenido/industria/`. No hace falta tocar el código.

| Archivo | Qué contiene |
|---|---|
| `social/casos/losa.json`, `social/casos/cel.json`, `social/casos/agua.json` | Los tres problemas de la isla |
| `social/salidas.json` | Los tres caminos de Derecho: Abogacía, Asesoría legal y Sector público |
| `social/reunion.json` | Lo que se puede hacer en la reunión y cómo responden |
| `social/eko.json` | Cómo saluda Eko, cómo ofrece ayuda y qué dice cuando no hay IA |

## Cómo se cuenta un caso
1. **`introduccion`**: hablan los tres involucrados. Al terminar, se debe entender qué pasa y por qué no es fácil.
2. **`mision`**: completa la frase «Lograr…».
3. **`entender`**: primera decisión, con tres opciones.
4. Lo que hace según su salida (`salidas.json`).
5. **`revisar`**: pasó un tiempo y algo no salió perfecto.
6. **`finales`**: cómo quedó el caso para cada salida.

## Cada opción abre una escena
En `escena` se escribe una de estas palabras: `escuchar`, `investigar`, `reunion`, `argumentar`, `acuerdo`.

| Escena | De dónde salen sus textos |
|---|---|
| `escuchar` | `escuchar`: una frase por persona, en el mismo orden de `personas` |
| `investigar` | `pistas`: tres cosas que se encuentran en el barrio |
| `reunion` | `reunion`: dos frases tensas; `persona` es 1, 2 o 3 |
| `argumentar` | `razones`: tres razones cortas |
| `acuerdo` | `acuerdo`: tres temas con dos opciones |

## Reglas
- Frases cortas, como hablaría alguien de 16 años. Sin groserías ni moraleja.
- Ninguna opción es la correcta; las tres deben dar ganas de elegirlas.
- Nada de leyes, sueldos, universidades ni personas reales. Los casos son ficticios.
- `{c}` se reemplaza por la persona atendida. No borrarlo.
- No usar el signo `<`. No cambiar los nombres que están a la izquierda de los dos puntos.

## Comprobar antes de enviar
Desde la carpeta `app`:

```powershell
node --test pruebas/motor.test.mjs
```

Si un texto falta o es muy largo, el mensaje dice cuál es y cuántas letras puede tener.

## Qué necesitamos primero
1. Pulir `losa` y `agua`: en la prueba no se entendió bien cómo se llevaron.
2. Mejorar las opciones de `reunion.json`.
3. Revisar los borradores de Mecatrónica Automotriz y confirmar los nombres de las salidas con la base.

## Isla Industria

Los casos están en `industria/casos/mototaxi.json`, `bus.json` y `carga.json`. Son borradores y llevan `"estado": "borrador"`. Usan el mismo formato y las cinco escenas de la isla social; sus finales corresponden a los identificadores de `industria/salidas.json`. Los nombres de las tres salidas son marcadores configurables en `nombre`: quien revisa debe sustituirlos por las salidas exactas del programa en la base. La reunión y los mensajes de Eko se comparten desde `social/`.

Para comprobar ambas islas, desde la raíz: `node --test app/pruebas/*.mjs`.

## Islas (29-nov)
Cada carpeta de `app/contenido` con `isla.json` es una isla: `social`, `industria`, `salud`, `tecnologia`, `arte`, `ingenieria`, `negocios`, `servicios`. Todas menos `social` son **borrador** para que Loribel las perfeccione. El campo `nombre` de cada salida viene de la base y no se cambia. Una isla aparece en el juego cuando su mundo 3D está integrado.
