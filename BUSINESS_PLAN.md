# DJLEOJ AI CLIPS: plan de negocio (borrador realista)

> Borrador para validar ANTES de abrir partita IVA. Las cifras son hipótesis, no promesas.

## Idea
Servicio y herramienta que convierte vídeos largos (streams, podcasts, directos) en clips verticales
con subtítulos, listos para TikTok / Reels / Shorts.

## Clientes
1. Streamers y podcasters que no tienen tiempo de editar.
2. Pequeñas empresas y creadores que necesitan contenido corto constante.

## Ofertas (de menos a más riesgo)
| Fase | Oferta | Precio orientativo |
|------|--------|--------------------|
| 1 | Servicio de clips a medida (20 clips/mes por cliente) | 150-300 €/mes |
| 2 | Suscripción a la herramienta (SaaS) | 15-49 €/mes |
| 3 | Plan para agencias / API | 199+ €/mes |

## Objetivos realistas
| Hito | Plazo estimado | Ingresos mensuales |
|------|----------------|--------------------|
| 3 clientes de pago (validación) | 1-2 meses | ~600 € |
| 20 clientes | 6-9 meses | ~3.000-4.000 € |
| 100 suscriptores SaaS | 12-24 meses | ~3.000-5.000 € |

Valorar una empresa en 1 M€ exige, de forma típica, ingresos recurrentes anuales de cientos de miles de euros
y varios años de crecimiento. Es una meta a largo plazo, no de una noche.

## Validar antes de gastar (gratis)
- [ ] Hacer 5 clips de muestra de creadores reales y enseñárselos por mensaje directo.
- [ ] Conseguir 3 clientes que paguen, o 10 que digan "lo pagaría".
- [ ] Solo entonces: partita IVA (en Italia, regime forfettario suele ser lo más simple; confírmalo con un commercialista).

## Primeros pasos técnicos
- Pipeline: transcripción -> detección de highlights -> recorte 9:16 -> subtítulos -> exportación.
- Comparar costes de modelos y herramientas antes de fijar precios.

## Riesgos
- Derechos de autor: trabajar solo con contenido del cliente o con su permiso.
- Competencia (OpusClip y similares): diferenciarse con nicho (p. ej. creadores italianos / hispanohablantes) y precio.

## Investigación de mercado (2 dic 2026)
Aviso: casi todas las fuentes son blogs de empresas que venden herramientas, así que las cifras son orientativas.

- **Servicios de clips/repurposing para empresas y creadores (B2B):** retainers citados de ~2.500-5.000 $/mes por cliente. Es el modelo mejor alineado con este repo.
- **Clipping a comisión (Whop, Vyro...):** ~0,50-3 $ por 1.000 visitas (media ~1 $). Ingresos bajos y dependientes de visitas verificables. No sirve como negocio principal.
- **Ingresos por anuncios de Shorts:** céntimos por 1.000 visitas. Descartado.
- **Agencia de automatización con IA:** 3.000-10.000 $ por proyecto según blogs; el SaaS pequeño suele tardar 12-18 meses en llegar a 5.000 $/mes.
- **Ruta recomendada:** servicio primero, luego productizar la herramienta (SaaS).

Fuentes:
- https://dev.to/kyle_clipspeedai/how-video-agencies-are-adding-10kmonth-services-using-ai-clipping-38kn
- https://www.opus.pro/blog/why-creator-agencies-are-booming-ai-video-tools
- https://openclip.app/guides/how-much-do-clippers-make
- https://www.opus.pro/blog/whop-content-rewards
- https://startupik.com/how-much-do-ai-saas-apps-actually-earn-founder-data/
