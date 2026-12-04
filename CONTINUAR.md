# Continuar · Fosque Reformer, landing B2B de franquicias

Estado al 4-dic-2026. Leer también `CLAUDE.md` (cómo está armado) y `DUDAS-PARA-GERARDO.md`.

## Dónde está

- **Publicada:** https://fosque-reformer-franquicias.vercel.app (pública, noindex).
  Proyecto de Vercel **aparte**: `fosque-reformer-franquicias` (`prj_KBq1znpLEvLCuQQuF9o6eYfASt45`).
- **Código:** rama `landing-22-nov` en `lautaromendezar-cmd/reformer-inversores` (pusheada).
- **El sitio anterior (Partners, 7 páginas) sigue intacto:** rama `main` y
  https://fosque-reformer-partners.vercel.app. No se tocó.

### Cómo publicar un cambio

La carpeta sigue vinculada al proyecto viejo, por eso van las variables:

```
VERCEL_ORG_ID=team_L0j0G63bpw9TEydWSb2mQPL3 VERCEL_PROJECT_ID=prj_KBq1znpLEvLCuQQuF9o6eYfASt45 \
vercel deploy --prod --yes --scope lautaro-mendez-s-projects \
  --build-env NEXT_PUBLIC_SITE_URL=https://fosque-reformer-franquicias.vercel.app
```

Sin las variables, `--prod` pisa el sitio viejo de Partners.

## 4-dic-2026 · Respuestas de Gerardo y video v6 (PUBLICADO)

- Contestó las dudas: título de Arquitectura sí; comparativa queda «Las Mejores Franquicias de
  Pilates del Mundo vs. Fosque Reformer»; «Productividad relativa» +150 % sí; estados de
  territorios quedan y **se sumó Neuquén**. Siguen faltando WhatsApp comercial y mail (el
  formulario no llega a nadie).
- Audio: le encanta la página (un operador de franquicias, Mario Comi, dijo que está muy por encima
  del promedio). Único pedido: **ninguna mujer sola en primer plano**, siempre varias en coreografía.
  Se rehízo el plano 2 del video → `portada-cine7`, espejado para que miren hacia el texto (ver
  `ASSETS_TODO.md`).
- El video de portada ya no muestra el botón de play de iPhone (ahorro de batería): se oculta por CSS
  (`video[data-video-fondo]`) y `Portada.tsx` reintenta el play al primer toque/scroll y al volver a la pestaña.

### Cierre del 4-dic: lo que Gerardo todavía debe

1. **WhatsApp comercial y mail para las postulaciones** (pregunta 5 del mensaje del 4-dic, sin
   respuesta). Es lo único que bloquea: hoy el formulario no llega a nadie.
2. **Pregunta 6** del mismo mensaje: no entró en la captura que pasó Lautaro; revisar en el WhatsApp
   cuál era y si la contestó.
3. Que vea el video v7 (plano grupal espejado) y diga si le cierra.
4. Arrastradas de `DUDAS-PARA-GERARDO.md` sin cerrar por escrito: si el **Dossier Financiero** en PDF
   existe (el formulario promete enviarlo), si el «LTV promedio > 18 meses» es dato suyo, y si la
   comparativa puede salir con los nombres de Club Pilates / JETSET / STRONG (¿lo vio Francorp?).

Lo de la lista "Falta" del 2-dic quedó resuelto (vio la versión, contestó el resumen, video
reemplazado). Siguen pendientes nuestros: `PRELOADER_SIEMPRE`, fotos de los pilares 5 y 6, video
vertical nativo, y en celular el plano del contraluz es una sola silueta de espaldas (recorte).

## 2-dic-2026 · Devolución de Gerardo aplicada y PUBLICADA (página y video nuevo)

Gerardo contestó con un audio, 3 videos sobre la página y 9 sobre el PDF de 8 preguntas. Todo
desgrabado y cruzado en `material-22-nov/devolucion-2-dic/_analisis/ANALISIS.md`. También mandó 17
renders de la sucursal ("las únicas que hay que usar; las del manual de marca quedaron viejas").
Pagó los USD 150 de imágenes.

**Hecho (en local, `npm run build` y lint limpios, revisado con capturas en 1440, 1366×720 y 390):**

- **Copy** (`content/landing.ts`): voseo, «Método Fosque (creado por Gerardo Fosque)», «Reformers»
  por «camas», «Inversión» por «CAPEX», tope USD 270.000, Compacta 15-19, preventa 90 días, niveles y
  pilares del boceto del 1-dic, y **«mayor productividad por clase» (+50% a +80%)** en vez de
  facturación o ingresos (él dijo que eso era un error suyo).
- **Arquitectura** (ex Salón): título «Diseño, Experiencia y Productividad», renders de Gerardo
  flotando y un recorrido de seis (fachada, entrada, zona social, estar, vestuarios, salón).
- **La Ecuación Financiera Inteligente**: las 4 ventajas con sus textos nuevos y una imagen por
  ventaja que cambia al pasar (Reformer con gente, contenedor, esquema, maquetas en el mapa).
- **Manifiesto**: frase por frase, grande y creciendo con el scroll, con cuatro paisajes (montaña,
  bosque, horizonte, valle) y «Nuestro propósito» al final.
- **Método**: el paso va al medio y más grande. **Letra general** +1 a 2 px (`globals.css`).
- **Imágenes** (12, Nano Banana Pro en Higgsfield, 44,5 créditos; quedan ~110): reparto de 30 a 50
  años sin canas, sala sin madera (panel verde liso), Reformers con la marca, sonrisas naturales en
  la de negocios. Prompts: `assets/gen/out/devolucion-2-dic/generar.py` (fuera de git).
- Simulador: 270.000 con 25; la inversión sigue la banda de cada formato. Imagen para compartir al día.

**Falta:**

- Que Gerardo vea la versión publicada y conteste el resumen que le mandó Lautaro el 2-dic.
- Video de portada v5 publicado (`portada-cine5`): logo corto, sonrisa, general sin canas, manos sin
  cenefa, cenital, contraluz recortado. La sonrisa es suave y dura poco: si la pide más marcada, otro
  plano. Ver `ASSETS_TODO.md`.
- Dudas chicas: el título de Arquitectura (él dijo "diseño, experiencia y productividad, por ahí");
  la comparativa conserva su título (lo aprobó en video) aunque el boceto trae otro.
- Sigue de antes: WhatsApp y mail reales, `PRELOADER_SIEMPRE`, pilares 5 y 6, video vertical.

## 1-dic-2026 (cierre de sesión)

Todo lo de abajo está **publicado** en https://fosque-reformer-franquicias.vercel.app y pusheado.

- **Portada con video** (seis planos de Seedance), **preloader de cine** (palmas que respiran, sin
  sol ni bandas) y **entrada por momentos**; la sección 2 tiene un tramo quieto para leer. Ver
  `CLAUDE.md` y `ASSETS_TODO.md`.
- **Esperando a Gerardo:** que conteste el PDF de 8 preguntas
  (`material-22-nov/decisiones-1-dic/Fosque Reformer - Que dejamos y que sacamos.pdf`): qué
  secciones quedan (salón, 4 ventajas, simulador, territorios, frase del manifiesto, aviso legal) y
  dos números (inversión máxima 250 o 270 mil; +50-80 % o +40-65 %).
- **Cuando conteste, hacer todo de una vez en `content/landing.ts`:** pasar el copy a voseo, «Método
  Fosque (creado por Gerardo Fosque)», «Reformers» por «camas», «Inversión» por «CAPEX», cifras
  nuevas, sumar «Ecuación Financiera Inteligente» y «Nuestro propósito» (boceto en
  `material-22-nov/boceto-1-dic/`), y sacar o dejar las secciones según diga.
- **Para revertir cuando Gerardo apruebe:** el preloader sale en cada carga (`PRELOADER_SIEMPRE = true`
  en `app/layout.tsx`). Lautaro pidió dejarlo así sólo mientras se revisa; después va en `false`
  (una vez por sesión).
- **Sin hacer:** fotos de los pilares 5 y 6 de Sistema (muestran negocios dentro del salón, que él
  pidió no mezclar); video vertical nativo para celular (hoy es recorte); la imagen para compartir
  (OG) sigue con el titular y la foto viejos.
- **Saldos:** Higgsfield ~14 créditos; Google USD 3,00 de 5 en diciembre.

## Pendientes

### Esperando a Gerardo (se le escribió el 24-nov)

- [ ] Que vea la página y devuelva cambios.
- [ ] Que responda el PDF de consultas (`material-22-nov/Fosque Reformer - Consultas pagina B2B.pdf`,
      13 preguntas: cifras que no coinciden, textos a validar, comparativa con nombres, dossier).
- [ ] **WhatsApp comercial** → `content/sitio.ts` (`contacto.whatsapp`; hoy `5491100000000`, inventado).
- [ ] **Mail para las postulaciones** → cargar en el proyecto de Vercel nuevo `RESEND_API_KEY`,
      `LEADS_TO_EMAIL` (y `LEADS_FROM_EMAIL` con dominio verificado). Sin eso el formulario ofrece WhatsApp.
- [ ] **Transferencia de los USD 150 de imágenes con IA.** Se generaron imágenes a cuenta para que
      la demo no fuera un esqueleto (34 créditos de Higgsfield). Cuando pague:
      - rehacer las fotos que quedan de octubre con el criterio de gente "normal" y edades variadas
        (fachada, corredor, manos, recepción, encuentro del manifiesto, salón domo, Reformer sala clara);
      - versión vertical del hero para celular (hoy se recorta al fundador solo);
      - video corto de la sala en movimiento (hero o manifiesto);
      - si pasa fotos suyas y de las profes (Sabri, Flor, Valen), integrarlas en las escenas.
- [ ] Si existe el **Dossier Financiero** en PDF, sumarlo al formulario (hoy promete enviarlo después).

### Cuando apruebe

- [ ] Decidir dirección: pasar la landing a `fosque-reformer-partners.vercel.app` (las rutas viejas ya
      redirigen a su bloque) o dejar cada una en su dirección. Dominio final: lo define él.
- [ ] Mergear `landing-22-nov` a `main` si reemplaza al sitio viejo.
- [ ] Sacar el `noindex` sólo cuando haya dominio y él lo pida (`NEXT_PUBLIC_ALLOW_INDEXING=true`).

### Míos (opcionales)

- [ ] Celular chico (360×640): quedan instantes breves sin texto entre pasos de Método. En 390 de ancho, perfecto.
- [ ] Lighthouse de la versión publicada (no se midió desde la landing nueva).

## Decisiones que no hay que reabrir

- **Textos tal cual del boceto y el Documento Maestro**, tuteo incluido; lo contradictorio va al PDF de dudas, no se corrige.
- **Estética de Partners en claro** (Baloo + Figtree, logo del manual), no la serif del boceto (era de la plantilla de IA).
- **"Más luz":** base clara; en oscuro sólo cifras, niveles, comparativa y manifiesto.
- **Gente "normal" y de edades variadas** en toda foto con personas (bloque "Casting" en `assets/gen/out/metodo-23-nov/PROMPTS.md`).
- **Costuras entre secciones rectas.** Se probaron en arco y no gustaron.
- **Siluetas del manual sólo en el Manifiesto**, no en el hero.
