# Pendiente: estructura de anuncios (aprobada por Héctor, 10 dic 2026)

Bloqueo: la sesión del 10 dic no podía usar la clave de Meta (la clave cargada no tiene ads_management).
Héctor ya actualizó META_ACCESS_TOKEN en el entorno "Orchid Meta"; una sesión nueva la toma.

## Pasos en la sesión nueva
1. Probar la clave con una lectura: `get('act_1806647434085082', fields='name')`.
2. `cd scripts && python3 launch_contadores_tiers.py --create`
   - 3 anuncios con foto (Entry, Intermedio, Avanzado) y 1 carrusel con los 3 niveles (estilo Orchid, 1:1).
   - Pausa "Under $7/hr" (tarifa incorrecta) y "Only accountants" (Save $40,000).
   - Contadores a $25/día.
3. Sacar vistas previas (Feed y Stories) y mostrárselas a Héctor ANTES de activar.
4. Con su OK: `python3 launch_contadores_sixfigure.py --activate`
   (activa Contadores y Six figure, que arranca el 13 dic; v2 pasa a 35–64 y se pausa v2 Accounting).
5. Registrar en build/CHANGELOG_META.md.

## Estructura final
| Conjunto | $/día | Anuncios |
|---|---|---|
| v2 Dueños + cargos | 35 | Entrepreneurs, Realtors, Finance (35–64) |
| Hanukkah (hasta 12 dic) | 35 | A, B, C |
| Six figure (13–20 dic) | 35 | Foto, Texto |
| Contadores (hasta 20 dic) | 25 | 3 con foto + carrusel (+ "Save $30,000+" si se confirma) |

## Por confirmar con Josue
- ¿Las tarifas de bookkeeper ($13.70 / $20 / $25.60) son todo incluido? Si sí: se puede agregar "Save ~40–55%" y el anuncio "Save $30,000+". Si no: no se usa ningún monto de ahorro anual.
- ¿$1,100/mes sigue valiendo para un asistente general (copy de Six figure)?
- Las fotos son mujeres generadas con IA (Higgsfield): sin nombre ni testimonio.
