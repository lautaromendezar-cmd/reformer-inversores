# Assets: qué hay y qué falta

## Lo que ya está (fase 3)

Ocho fotos con gente, hechas sobre los renders del estudio (Artagaveytia-Mantel) sumando
alumnos, profes y staff con IA (Nano Banana Pro, 4-oct-2026, ~16 créditos). Pedido del cliente:
"gente feliz en los ambientes", como en fosque.com. **Nadie de las fotos existe.**

| Archivo (`assets/img/`) | Render de base | Dónde se usa |
|---|---|---|
| `hero-negocios.jpg` | salon-reformer-sol-frontal + isotipo | Hero de la home, OG (14-oct: el fundador con dos socios en la sala; la anterior, `hero-clase`, pasó al B2C) |
| `negocio-portal.jpg` (3:4) | corredor-arcos-luz | CTA final de la home (14-oct: el fundador da la mano a una socia bajo los arcos) |
| `negocio-recepcion.jpg` | recepcion-cafe-molinetes (recortada: sin la expendedora) | Por qué Fosque, portada de /portal (14-oct: la socia operadora y un inversor en la barra) |
| `negocio-socios.jpg` (3:4) | salon-palmeras-en-uso + foto real del Reformer | Co-propiedad (home y /co-propiedad). La anterior tenía un Reformer deforme |
| `lounge.jpg` | lounge-lockers-sillones | Portada de /faq |
| `kids.jpg` | sala-kids-arbol-reformer | Portada de /candidato; Flagship (Fosque Niños) |
| `detalle-manos.jpg` | reformer-sala-detalle | Portada de /academia |
| `socia-operadora.jpg` (3:4) | recepcion-cafe-vegetacion | Portada de /aplicar |

Renders sin gente: `fachada-noche`, `salon-domo`, `corredor-arcos`, `reformer-tres-cuartos`.
Manifiesto (14-oct): `manifiesto-ruido` (fachada-calle-noche-apagada del B2C, fuente `manifiesto-ruido-calle-2.png`; la primera, una avenida con lluvia, desentonaba), `manifiesto-encuentro`
(salon-palmeras-en-uso), `manifiesto-portal` (fachada-calle-noche); prompts en `assets/gen/cola-manifiesto.txt`.
Ya no hay video en este sitio.

Para regenerar o sumar: `assets/gen/cola.txt` (y `cola-negocios.txt` / `cola-negocios-2.txt` del 14-oct; recepcion, equipo, sala-instructora y hero-clase pasaron al B2C) (una línea por imagen: `nombre|render|proporción|escena`)
y `bash assets/gen/lanzar.sh` (salta lo que ya bajó). Después, `npm run imagenes`.

⚠️ **Los renders son de un estudio que no está construido.** Mismo pendiente que el B2C: la
autorización de Artagaveytia-Mantel antes de publicar.

## Lo que falta

### 1. Dossier Maestro (PDF) — lo tiene que mandar el cliente
- Destino: `public/dossier/fosque-reformer-dossier-maestro.pdf`
- Hoy el botón "Descargar Dossier" lleva al formulario y el lead llega con "Pidió el dossier: Sí".
  Cuando exista el PDF, el formulario lo entrega después de enviar.

### 2. Cadena de importación directa (/inversion, fase 4) — 2 imágenes
- `assets/img/importacion-fabrica.jpg` · 16:9 · tramo "fábrica" del recorrido animado
  > Editorial photograph of a clean, modern equipment factory floor where black Pilates Reformer machines with leather-upholstered carriages are being assembled in a row; a quality inspector in a dark polo shirt checks a carriage with a tablet. Warm, soft daylight from high windows, shallow depth of field, earthy palette with black and warm wood accents, no visible text, no logos, no signage.
- `assets/img/importacion-puerto.jpg` · 16:9 · tramo "puerto"
  > Editorial photograph at golden hour of a shipping container being loaded at a calm port terminal, seen from a low angle; warm 2700K sunset light, long soft shadows, muted earthy tones, minimalist composition with lots of sky, no visible text, no brand names on the containers, no logos.

### 3. Fotos reales (cuando exista la primera sede)
Reemplazan a las de IA con el mismo nombre de archivo: clase llena, recepción, equipo de la sede.

## Video de la portada, versión 7 (4-dic-2026) — la que está publicada

`portada-cine7.mp4` / `-movil.mp4`: el mismo plano grupal **espejado para que las mujeres miren a la
izquierda, hacia el texto** (pedido de Lautaro, composición). Se espejó el cuadro, se repintaron con
Nano Banana las leyendas «FOSQUE REFORMER» que quedaban al revés y se volvió a animar con Seedance
(dolly hacia la izquierda). Recorte de celular en x=300 (cuatro mujeres con el sol). Mismo `montaje.sh`.

## Video de la portada, versión 6 (4-dic-2026) — reemplazada

`public/video/portada-cine6.mp4` (1920×1080, 13,46 s) y `portada-cine6-movil.mp4`. Gerardo (audio
del 4-dic): **nunca una mujer sola en primer plano**, "le da un rostro a Fosque"; siempre varias
(3 a 5) en coreografía, que se lea la clase de dos filas de 7-8. Se cambió sólo el plano 2 (la
«sonrisa»): ahora son cinco mujeres en fila, sincronizadas y sonriendo, con el sol atrás.

- Cuadro: Nano Banana Pro con el plano viejo como referencia + una edición para llevarlo a la luz de
  la sala. Video: Seedance 2.5, 5 s 720p (≈35 créditos, 17,5 de reintegro) + reescalado ByteDance 1080p.
- **Montaje hecho desde el v5 publicado** (las fuentes del v5 están en la PC de casa): se corta el
  logo en 1,54 s, entra el grupal (2,3 s desde el segundo 0,5 del clip) y se funde al general desde
  3,58 s del v5; fundidos de 0,25 s. En celular, recorte en x=860 (la fila de la 2ª a la 5ª).
  Script: `assets/gen/out/portada-4-dic/montaje.sh` (fuera de git). `PLANO_DEL_SOL` = 1,6.
- Ojo: en celular el plano del contraluz muestra una sola silueta de espaldas (es el recorte).

## Video de la portada, versión 5 (2-dic-2026) — reemplazada

`public/video/portada-cine5.mp4` (1920×1080, 13,7 s) y `portada-cine5-movil.mp4`. Cambios por la
devolución de Gerardo (menos pies, una sonrisa al inicio, sin canas, sin "cenefa" ni madera):

1. **Logo** (el de antes): 1,75 s y recortado (zoom 1,24) para que los pies pesen menos.
2. **Sonrisa** (nuevo): mujer de unos 38, pelo oscuro, tirando las correas con el sol atrás. El clip
   tiene un destello fuerte entre 1 y 2 s: se usan los últimos 2 s.
3. **General** (rehecho sin canas): la primera versión pedía cambiar de lado y cada uno terminaba
   haciendo algo distinto; la buena pide que SOSTENGAN la pose y sólo respiren.
4. **Manos** (rehecho): manos jóvenes y panel verde liso (antes había un cielorraso curvo con plantas).
5. **Cenital** (rehecho con pelo oscuro): el descenso y el giro, en edición.
6. **Contraluz** (el de antes): zoom 1,2 para dejar afuera los postes de madera.

Cuadros, prompts y montaje: `assets/gen/out/portada-2-dic/` (`cuadros.py`, `videos.py`, `montaje.py`).
Planos de 4 s a 720p: 28 créditos cada uno; **el reescalado a 1080p costó bastante más de lo
previsto** (toda la tanda, ~187 créditos). `PLANO_DEL_SOL` en `Portada.tsx` quedó en 1,9.

## Video de la portada, versión 4 (1-dic-2026) — reemplazada

`public/video/portada-cine4.mp4` (1920×1080, 15,3 s, 3,5 MB) y `portada-cine4-movil.mp4` (720×1280,
recorte del mismo montaje, con un encuadre por plano), más sus `.jpg` de carga.

Seis planos de **Seedance 2.5** (Higgsfield, 720p sin audio, 5 s, reescalados a 1080p con
`bytedance_video_upscale`), cada uno desde un cuadro inicial de Nano Banana Pro. Montaje: ~2,8 s
por plano, fundidos de 0,25 s, alternando cerca y lejos, y cierra sobre el primero para que el
loop no salte. Orden:

1. **Logo:** a ras del larguero, «FOSQUE REFORMER» en foco, el carro desliza.
2. **General con sol:** toda la sala estirando, grúa que sube y avanza.
3. **Piernas:** teleobjetivo, la fila a ritmo con el sol desenfocado atrás.
4. **Cenital:** las dos filas en plancha vistas desde arriba. Seedance NO hizo el movimiento de
   cámara pedido: el descenso y el giro (9°, zoom 1,04 a 1,34) se agregaron en edición con ffmpeg
   (`hd/g-cenital-mov.mp4`); en un plano cenital no se nota la diferencia.
5. **Manos:** tiran y sueltan las correas, cuerdas tensas en primer plano.
6. **Contraluz de costado:** tres siluetas de espaldas contra el mural de palmas (lado bosque).

Criterio de Lautaro (1-dic): "tiene que ser cine", como fosque.com y las tomas de KX Pilates:
movimiento de cámara en todos, ángulos distintos, **desenfoques (85 mm f/1.8), planos sin caras
que muestren el ritmo de máquinas, piernas y manos**, un contraluz de costado, nadie sentado, y la
marca del Reformer bien visible. Referencias reales del equipo: `../fosque-reformer/equipo-reformer/`;
del salón: `../fosque-reformer/FOSQUE REFORMER_ARQUITECTURA (1).pdf` (págs. 45, 46 y 51).

Fuentes, cuadros, scripts y prompts (`cuadros.sh`, `cuadros2.sh`, `videos.sh`):
`assets/gen/out/portada-1-dic/` (fuera de git). Costo: 240 créditos de Higgsfield (24 de cuadros,
210 de video, 6 de reescalado). Antes hubo una primera versión con Veo (USD 1,88), descartada.

**Si se cambia el video, cambiarle el nombre al archivo** (los de `public/` se sirven con una semana
de caché y el navegador sigue mostrando el anterior).
