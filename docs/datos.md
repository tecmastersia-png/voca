# La data

Copia exacta de los archivos de Manantial, analizada el 28-nov-2026. Sin celdas vacías ni nombres duplicados.

## `manantial-carreras.csv` · 40 filas
26 carreras universitarias y 14 programas técnicos. Áreas: Tecnología 8, Negocios 8, Ingeniería 6, Salud 6, Sociales y comunicación 4, Arte y diseño 3, Industria 3, Servicios 2.
Campos: id, nombre, tipo, área, duración, pensión mensual mínima y máxima de referencia, requisitos, cursos relacionados, intereses afines, salidas laborales. Las listas se separan con `;`.

## `manantial-perfiles.csv` · 10 filas
Edad, grado, ciudad, intereses, fortalezas, 7 notas (AD, A, B, C), presupuesto mensual, preferencia y preocupación.

## Coincidencia exacta de intereses
| Perfil | Carreras con al menos 1 interés en común | Nota |
|---|---|---|
| P01 | 7 | «videojuegos» no existe en la base |
| P02 | 9 | |
| P03 | 6 | |
| **P04** | **2** | No alcanza para 3 caminos |
| P05 | 6 | |
| P06 | 5 | |
| P07 | 6 | |
| **P08** | **2** | No alcanza para 3 caminos |
| P09 | 3 | Dos son Contabilidad (universitaria y técnica): poca variedad real |
| **P10** | **0** | «música», «videos» y «varias cosas» no existen en la base |

**Conclusión:** filtrar por palabras no basta. Hace falta conversar, entender intereses cercanos y usar fortalezas, cursos, presupuesto y preferencia. Aquí se justifica el agente.

## Límites
- **Costo:** 33 de 40 tienen mínimo 0. La data no explica ese 0. Podría reflejar una opción pública, pero es una suposición y no se muestra como hecho. No decir «gratis»; mostrar «desde S/ 0 hasta S/ X al mes, referencial».
- **Que el mínimo entre en el presupuesto no significa que sea accesible:** el máximo suele superarlo y no sabemos qué institución cobra cada monto.
- **Sin ciudad, instituciones ni becas en las carreras:** no se puede prometer «cerca de casa» (P04), «en tu ciudad» (P07) ni «con beca» (P09). Se convierten en preguntas para investigar.
- **Sin sueldos, demanda laboral ni horarios:** «trabajar y estudiar» (P05) tampoco se puede garantizar.
- **Fortalezas:** la base no las relaciona con carreras; si el agente lo hace, es una inferencia y debe presentarse así.

## Perfiles para la demo (propuesta)
- **P10**, «sentir que todos ya decidieron menos él o ella»: demuestra lo que un test no resuelve.
- **P08**, presión familiar por estudiar medicina: demuestra el pasaporte para la familia.
- **P09**, presupuesto de S/ 300: demuestra honestidad con los costos.
