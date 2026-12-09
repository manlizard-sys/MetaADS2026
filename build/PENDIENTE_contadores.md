# Pendiente: estructura de anuncios (aprobada por Héctor, 10 dic 2026)

Bloqueo: la sesión del 10 dic no podía usar la clave de Meta (la clave cargada no tiene ads_management).
Héctor ya actualizó META_ACCESS_TOKEN en el entorno "Orchid Meta"; una sesión nueva la toma.

## Pasos en la sesión nueva
1. Probar la clave con una lectura: `get('act_1806647434085082', fields='name')`.
2. `cd scripts && python3 launch_contadores_tiers.py --mark` (🟣 solo en el conjunto Contadores y sus anuncios; Six figure sin marca, pedido de Héctor)
3. `python3 launch_contadores_tiers.py --create` (los anuncios nuevos ya salen con 🟣)
   - 3 anuncios con foto (Entry, Intermedio, Avanzado), 1 carrusel con los 3 niveles (estilo Orchid, 1:1) y "Save $30,000+". Copies: build/creatives/tiers/COPIES.md
   - Pausa "Under $7/hr" (tarifa incorrecta) y "Only accountants" (Save $40,000).
   - Contadores a $25/día.
4. Sacar vistas previas (Feed y Stories) y mostrárselas a Héctor ANTES de activar.
5. Con su OK: `python3 launch_contadores_sixfigure.py --activate`
   (activa Contadores y Six figure, que arranca el 13 dic; v2 pasa a 35–64 y se pausa v2 Accounting).
6. Registrar en build/CHANGELOG_META.md.

## Estructura final
| Conjunto | $/día | Anuncios |
|---|---|---|
| v2 Dueños + cargos | 35 | Entrepreneurs, Realtors, Finance (35–64) |
| Hanukkah (hasta 12 dic) | 35 | A, B, C |
| Six figure (13–20 dic) | 35 | Foto, Texto |
| Contadores (hasta 20 dic) | 25 | 3 con foto + carrusel + "Save $30,000+" |

## Confirmado (10 dic)
- Tarifas de bookkeeper ($13.70 / $20 / $25.60) son todo incluido → se usan % de ahorro y "Save $30,000+".
- $1,100/mes sigue valiendo para asistente general (Six figure).
- Fotos: mujeres generadas con IA (Higgsfield), sin nombre ni testimonio.

## UTM (decidido 9 dic)
- Estándar desde ahora: `utm_source=facebook&utm_medium=paid_social` en todo anuncio nuevo (script de leads dic26 ya corregido).
- Anuncios v2 activos (meta / paid): NO se les cambia el creativo — en Meta los url_tags viven en el creativo y cambiarlo reinicia aprendizaje y borra likes/comentarios. En el reporte se trata `meta/paid` = `facebook/paid_social`.
- Si un anuncio v2 se rehace por otra razón (copy, imagen), sale con el UTM nuevo.
