# Guía para escribir los casos y las frases

Todo lo que se lee en el juego sobre los casos está en `app/contenido/`. No hace falta tocar el código.

| Archivo | Qué contiene |
|---|---|
| `casos/losa.json`, `casos/cel.json`, `casos/agua.json` | Los tres problemas de la isla |
| `salidas.json` | Los tres caminos de Derecho: Abogacía, Asesoría legal y Sector público |
| `reunion.json` | Lo que se puede hacer en la reunión y cómo responden |
| `eko.json` | Cómo saluda Eko, cómo ofrece ayuda y qué dice cuando no hay IA |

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
3. Proponer los tres problemas de la segunda isla (Mecatrónica Automotriz), copiando la estructura de `losa.json`.
