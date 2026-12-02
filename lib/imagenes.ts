// Las fotos del sitio, por nombre. Import estático: next/image obtiene ancho, alto y el blur de
// carga solo. Para reemplazar una: pisar el archivo en assets/img/ (mismo nombre) o volver a
// correr `npm run imagenes` con la fuente nueva. Ver ASSETS_TODO.md.
//
// Las de gente son renders del estudio (Artagaveytia-Mantel) con personas sumadas con IA
// (Nano Banana Pro, oct-2026). Nadie de las fotos existe: no hace falta consentimiento.
//
// 2-dic-2026: Gerardo pidió público de 30 a 50 años (casi sin canas), sonrisas naturales y la sala
// sin madera (panel verde liso). Se rehicieron con ese criterio las tres primeras de Método, la
// clase del salón y la de negocios (sólo las sonrisas). La 4 de Método ("divertidísima") quedó.
//
// La landing usa sólo estas. Salvo las cuatro de Método, todas estaban hechas de antes.
// En assets/img/ quedan las demás (lounge, kids, negocio-socios, negocio-portal…) por si se piden.

// Negocios en la zona social (recepción), no dentro del salón: pedido de Gerardo del 1-dic-2026.
// La anterior (fundador y socios en la sala con la clase) quedó en assets/img/hero-negocios.jpg.
import heroNegocios from "@/assets/img/negocio-recepcion.jpg";
import claseSalonSol from "@/assets/img/clase-salon-sol.jpg";
import muralMontana from "@/assets/img/mural-montana.jpg";
import muralFigura from "@/assets/img/mural-figura.png";
import muralBosque from "@/assets/img/mural-bosque.jpg";
import muralHorizonte from "@/assets/img/mural-horizonte.jpg";
import muralValle from "@/assets/img/mural-valle.jpg";
import metodoClase from "@/assets/img/metodo-1-clase.jpg";
import metodoSalaLlena from "@/assets/img/metodo-2-sala-llena.jpg";
import metodoInstructores from "@/assets/img/metodo-3-instructores.jpg";
import metodoComunidad from "@/assets/img/metodo-4-comunidad.jpg";
import fachadaNoche from "@/assets/img/fachada-noche.jpg";
import corredorArcos from "@/assets/img/corredor-arcos.jpg";
import pilarPreventa from "@/assets/img/pilar-preventa.jpg";
import pilarSocietario from "@/assets/img/pilar-societario.jpg";
import pilarTablero from "@/assets/img/pilar-tablero.jpg";
import detalleManos from "@/assets/img/detalle-manos.jpg";
import lounge from "@/assets/img/lounge.jpg";
import salonDomo from "@/assets/img/salon-domo.jpg";
import reformerTresCuartos from "@/assets/img/reformer-tres-cuartos.jpg";
// Renders de la sucursal que mandó Gerardo el 2-dic-2026: "las únicas que hay que usar; las del
// manual de marca quedaron viejas". Fuente en material-22-nov/devolucion-2-dic/ (fuera de git).
import renderFachadaDia from "@/assets/img/render-fachada-dia.jpg";
import renderFachadaNoche from "@/assets/img/render-fachada-noche.jpg";
import renderEntradaArbol from "@/assets/img/render-entrada-arbol.jpg";
import renderEntradaHojas from "@/assets/img/render-entrada-hojas.jpg";
import renderBarra from "@/assets/img/render-barra.jpg";
import renderZonaSocial from "@/assets/img/render-zona-social.jpg";
import renderEstar from "@/assets/img/render-estar.jpg";
import renderVestuarioArte from "@/assets/img/render-vestuario-arte.jpg";
import renderVestuarioClaro from "@/assets/img/render-vestuario-claro.jpg";
import renderSalon from "@/assets/img/render-salon.jpg";
import ventajaMetodo from "@/assets/img/ventaja-1-metodo.jpg";
import ventajaImportacion from "@/assets/img/ventaja-2-importacion.jpg";
import ventajaEsquema from "@/assets/img/ventaja-3-esquema.jpg";
import ventajaHolding from "@/assets/img/ventaja-4-holding.jpg";

export const fotos = {
  heroNegocios,
  claseSalonSol,
  // El mural del Manifiesto (components/Mural.tsx): el paisaje del manual de marca rehecho en
  // grande y la silueta sobre el Reformer, recortada con transparencia. 23-nov-2026, 4 créditos.
  // Fuentes y prompts en assets/gen/out/mural-23-nov/.
  // Un paisaje por frase del manifiesto, en orden (pedido de Gerardo del 2-dic: "una montaña, un
  // bosque, un horizonte"). Los tres nuevos: assets/gen/out/devolucion-2-dic/.
  muralPaisajes: [muralMontana, muralBosque, muralHorizonte, muralValle],
  muralFigura,
  reformerTresCuartos,
  // Arquitectura (bloque del salón): los renders de Gerardo del 2-dic-2026.
  // `flotantes` rodean el título; `recorrido` va debajo, en el orden de content/landing.ts
  // (fachada, entrada, zona social, estar, vestuarios, salón).
  renders: {
    flotantes: { fachada: renderFachadaDia, barra: renderBarra, entrada: renderEntradaArbol, vestuario: renderVestuarioClaro },
    recorrido: [renderFachadaNoche, renderEntradaHojas, renderZonaSocial, renderEstar, renderVestuarioArte, renderSalon],
  },
  // Una imagen por ventaja de «La Ecuación Financiera Inteligente», en el orden de content/landing.ts.
  ventajas: [ventajaMetodo, ventajaImportacion, ventajaEsquema, ventajaHolding],
  // De la tanda de octubre. Gerardo las bajó el 2-dic: el domo "no va" (madera, diseño anterior)
  // y el lounge tiene gente muy canosa. Quedan sin uso.
  lounge,
  salonDomo,
  // Los 6 pilares del Sistema (scroll horizontal). Fachada, corredor y manos son de octubre;
  // preventa, societario y tablero se hicieron el 23-nov-2026 con el reparto de edades variadas
  // (6 créditos; prompts en assets/gen/out/sistema-23-nov/).
  fachadaNoche,
  corredorArcos,
  pilarPreventa,
  detalleManos,
  pilarSocietario,
  pilarTablero,
  // Método: las cuatro verticales (3:4) hechas el 23-nov-2026 con Nano Banana Pro en Higgsfield,
  // 8 créditos. Prompts y referencias en assets/gen/out/metodo-23-nov/PROMPTS.md.
  metodoClase,
  metodoSalaLlena,
  metodoInstructores,
  metodoComunidad,
};
