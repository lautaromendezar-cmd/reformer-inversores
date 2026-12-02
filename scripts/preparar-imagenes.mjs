// Lleva las fuentes (crudos de IA en assets/gen/out y renders en assets/renders, ambos fuera
// del repo) a JPEG de 3840 px máx. en assets/img/, que es lo que importa next/image.
// Las que se ven grandes tienen fuente en 4k (pasada de Nano Banana "mantener idéntica" en 4k).
// next/image después sirve AVIF/WebP al tamaño justo. Uso: npm run imagenes
import sharp from "sharp";
import { mkdirSync, existsSync } from "node:fs";

const lista = [
  ["assets/gen/out/hero-negocios-a-logo.png", "hero-negocios"],
  ["assets/gen/out/manifiesto-ruido-calle-2-4k.png", "manifiesto-ruido"],
  ["assets/gen/out/manifiesto-encuentro-logo.png", "manifiesto-encuentro"],
  // Recorte: la fachada corrida a la derecha para que el cartel no choque con "Bienvenidos a Fosque"
  ["assets/gen/out/manifiesto-portal-4k.png", "manifiesto-portal", { left: 0, top: 760, width: 3908, height: 2198 }],
  // negocio-recepcion: la original (assets/gen/out/negocio-recepcion-4k.png, recortada sin la máquina
  // expendedora) se rehízo el 2-dic con sonrisas más naturales; ver la tanda del 2-dic, abajo.
  ["assets/gen/out/negocio-socios-logo.png", "negocio-socios"],
  ["assets/gen/out/negocio-portal-2-logo.png", "negocio-portal"],
  ["assets/gen/out/lounge.png", "lounge"],
  ["assets/gen/out/kids.png", "kids"],
  ["assets/gen/out/detalle-manos.png", "detalle-manos"],
  ["assets/gen/out/socia-operadora.png", "socia-operadora"],
  ["assets/renders/fachada-calle-noche.jpg", "fachada-noche"],
  ["assets/renders/salon-reformer-domo-general.png", "salon-domo"],
  ["assets/renders/corredor-arcos-luz.jpg", "corredor-arcos"],
  ["assets/renders/reformer-sala-tres-cuartos.jpg", "reformer-tres-cuartos"],
  // Tanda del 2-dic-2026 (devolución de Gerardo): reparto de 30 a 50 años sin canas, sonrisas
  // naturales, sala sin madera, una imagen por ventaja y tres paisajes más para el manifiesto.
  // Prompts y referencias: assets/gen/out/devolucion-2-dic/generar.py
  ["assets/gen/out/devolucion-2-dic/resultado/mural-bosque.png", "mural-bosque"],
  ["assets/gen/out/devolucion-2-dic/resultado/mural-horizonte.png", "mural-horizonte"],
  ["assets/gen/out/devolucion-2-dic/resultado/mural-valle.png", "mural-valle"],
  ["assets/gen/out/devolucion-2-dic/resultado/ventaja-1-metodo.png", "ventaja-1-metodo"],
  ["assets/gen/out/devolucion-2-dic/resultado/ventaja-2-importacion.png", "ventaja-2-importacion"],
  ["assets/gen/out/devolucion-2-dic/resultado/ventaja-3-esquema.png", "ventaja-3-esquema"],
  ["assets/gen/out/devolucion-2-dic/resultado/ventaja-4-holding.png", "ventaja-4-holding"],
  ["assets/gen/out/devolucion-2-dic/resultado/metodo-1-clase.png", "metodo-1-clase"],
  ["assets/gen/out/devolucion-2-dic/resultado/metodo-2-sala-llena.png", "metodo-2-sala-llena"],
  ["assets/gen/out/devolucion-2-dic/resultado/metodo-3-instructores.png", "metodo-3-instructores"],
  ["assets/gen/out/devolucion-2-dic/resultado/clase-salon-sol.png", "clase-salon-sol"],
  ["assets/gen/out/devolucion-2-dic/resultado/negocio-recepcion.png", "negocio-recepcion"],
  // Renders que mandó Gerardo el 2-dic-2026 ("las únicas que hay que usar; las del manual quedaron
  // viejas"). Están en material-22-nov/ (fuera de git): por eso el resultado se commitea en assets/img.
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/fb453697-bd5a-4a1b-85dd-6c89863e3e8b.jpg", "render-fachada-dia"],
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/a8c8a02d-3097-42cc-af3d-9765c373008f.jpg", "render-fachada-noche"],
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/33c2961e-6924-44e8-a401-cacfb22ee3d3.jpg", "render-entrada-arbol"],
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/5b6b2417-4b11-4c7b-8e90-18063802eab1.jpg", "render-entrada-hojas"],
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/6ff3d6a3-e8e7-4cf9-aadf-56a24a2f38df.jpg", "render-barra"],
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/ec160c30-3a56-4335-b699-35050ce401c4.jpg", "render-zona-social"],
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/fa0d2f0f-6971-4a9f-abdb-138c42defc8c.jpg", "render-estar"],
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/3b80819c-cade-41c8-a178-4ad7d20a3258.jpg", "render-vestuario-arte"],
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/f3461ca0-be35-453c-8363-ef9d04d03591.jpg", "render-vestuario-claro"],
  ["material-22-nov/devolucion-2-dic/FOTOS A USAR (NO MIRAR MAS EL MANUAL DE MARCA)/0bdf53cc-b381-44ce-9b61-1cee1dd9583b.jpg", "render-salon"],
];

mkdirSync("assets/img", { recursive: true });
// Con un argumento sólo procesa las que empiezan así: `npm run imagenes -- render-`
const filtro = process.argv[2];
for (const [origen, nombre, recorte] of lista) {
  if (filtro && !nombre.startsWith(filtro)) continue;
  if (!existsSync(origen)) { console.log("falta", origen); continue; }
  let img = sharp(origen);
  if (recorte) img = img.extract(recorte);
  const info = await img
    .resize({ width: 3840, height: 3840, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(`assets/img/${nombre}.jpg`);
  console.log(nombre, info.width + "x" + info.height, Math.round(info.size / 1024) + " KB");
}
