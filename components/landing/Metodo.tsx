"use client";

// Bloque 2: el motor de rentabilidad, como relato con scroll.
// Escritorio: la sección queda fija a pantalla completa mientras se scrollea. A la izquierda el
// título arriba y, abajo, el paso actual (la introducción y los tres impactos); a la derecha la
// foto, que cambia con cada paso descubriéndose de abajo hacia arriba. El fondo de la sección
// cambia de tono con cada paso.
// Es `position: sticky`, no pin de GSAP: sobrevive a los refresh y no hay saltos de layout.
// Mobile: la foto queda fija bajo el header y cambia con cada paso (con el mismo cambio de tono);
// los textos suben por debajo.

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { metodo } from "@/content/landing";
import { fotos } from "@/lib/imagenes";
import { duracion, ease, movimientoReducido } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

type Paso = { numero?: string; titulo?: string; textos: string[]; foto: StaticImageData; alt: string; encuadre: string };

const fotosPaso = [fotos.metodoClase, fotos.metodoSalaLlena, fotos.metodoInstructores, fotos.metodoComunidad];

// El paso 0 es la introducción (los dos párrafos); después, un paso por impacto.
const pasos: Paso[] = [
  { textos: metodo.parrafos, foto: fotosPaso[0], alt: metodo.alts[0], encuadre: "object-center" },
  ...metodo.impactos.map((imp, i) => ({
    numero: String(i + 1).padStart(2, "0"),
    titulo: imp.titulo,
    textos: [imp.texto],
    foto: fotosPaso[i + 1],
    alt: metodo.alts[i + 1],
    encuadre: "object-center",
  })),
];

// El fondo cambia de tono con cada paso (y vuelve al de base al salir del relato): acompaña a la
// foto de cada uno. Todos claros, para que el texto no pierda contraste.
const BASE = "#e9e0d4"; // lino-hondo
const TONOS = ["#f2e5cb", "#ecd7b6", "#dde2cd", "#edd9cd"]; // dorado · ámbar · salvia · arcilla

const OCULTA = "inset(100% 0% 0% 0%)";
const VISIBLE = "inset(0% 0% 0% 0%)";

/** El relato en celular y tablet: un disparador por paso cambia la foto fija y el tono del fondo. */
function relatoMovil(el: HTMLElement | null) {
  if (!el) return;
  const reducido = movimientoReducido();
  const seccion = el.closest("section");
  const imagenes = gsap.utils.toArray<HTMLElement>("[data-m-foto]", el);
  const contador = el.querySelector<HTMLElement>("[data-m-contador]");
  const teñir = (color: string) => gsap.to(seccion, { backgroundColor: color, duration: reducido ? 0 : 0.9, ease: "power2.out", overwrite: "auto" });
  let actual = 0;
  const ir = (n: number) => {
    if (n === actual) return;
    const baja = n > actual;
    const desde = actual;
    actual = n;
    teñir(TONOS[n]);
    if (contador) contador.textContent = String(n + 1).padStart(2, "0");
    gsap.set(imagenes, { zIndex: 0 });
    gsap.set(imagenes[desde], { zIndex: 1, clipPath: VISIBLE });
    gsap.set(imagenes[n], { zIndex: 2 });
    if (reducido) {
      gsap.set(imagenes[n], { clipPath: VISIBLE });
      return;
    }
    gsap.fromTo(imagenes[n], { clipPath: baja ? OCULTA : "inset(0% 0% 100% 0%)" }, { clipPath: VISIBLE, duration: 0.95, ease: "power4.inOut", overwrite: true });
    gsap.fromTo(imagenes[n].querySelector("img"), { scale: 1.2, filter: "blur(12px)" }, { scale: 1, filter: "blur(0px)", duration: 1.3, ease: "power3.out", overwrite: true });
  };
  const pasosEl = gsap.utils.toArray<HTMLElement>("[data-m-paso]", el);
  const disparadores = pasosEl.map((paso, i) =>
    ScrollTrigger.create({ trigger: paso, start: "top 66%", end: "bottom 66%", onToggle: (s) => s.isActive && ir(i) }),
  );
  // El texto se desvanece y sube apenas antes de llegar al borde de la foto fija: nunca queda
  // cortado debajo de ella. `pie` es la altura del borde inferior de la foto en la pantalla.
  const foto = el.querySelector<HTMLElement>("[data-m-marco]");
  // (el `top` del sticky, no su offsetTop: ese es la posición dentro de la página, no en pantalla)
  const pie = () => (foto ? parseFloat(getComputedStyle(foto).top) + foto.offsetHeight : 0) + 12;
  if (!reducido) {
    // Párrafo por párrafo: un paso largo no desaparece entero cuando sólo su principio llegó a la foto
    pasosEl.flatMap((paso) => Array.from(paso.firstElementChild!.children) as HTMLElement[]).forEach((contenido) => {
      const t = gsap.fromTo(
        contenido,
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: -24,
          ease: "power1.in",
          scrollTrigger: { trigger: contenido, start: () => `top ${pie() + 90}px`, end: () => `top ${pie() - 4}px`, scrub: true, invalidateOnRefresh: true },
        },
      );
      disparadores.push(t.scrollTrigger!);
    });
  }
  disparadores.push(
    ScrollTrigger.create({
      trigger: el,
      start: "top 55%",
      end: "bottom 45%",
      onToggle: (s) => teñir(s.isActive ? TONOS[actual] : BASE),
      onLeaveBack: () => ir(0), // al volver para arriba, la foto vuelve a la primera
    }),
  );
  return () => {
    disparadores.forEach((d) => d.kill());
    gsap.killTweensOf(seccion);
    gsap.set(seccion, { clearProps: "backgroundColor" });
  };
}

export default function Metodo() {
  const pista = useRef<HTMLDivElement>(null);
  const movil = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    // En celular y tablet el relato es otro: la foto queda fija arriba y los pasos pasan por debajo
    if (!window.matchMedia("(min-width: 1024px)").matches) return relatoMovil(movil.current);
    {
      const textos = gsap.utils.toArray<HTMLElement>("[data-paso-texto]", el);
      const imagenes = gsap.utils.toArray<HTMLElement>("[data-paso-foto]", el);
      const barras = gsap.utils.toArray<HTMLElement>("[data-paso-barra]", el);
      const contador = el.querySelector<HTMLElement>("[data-paso-contador]");
      const reducido = movimientoReducido();
      let actual = 0;
      let tl: gsap.core.Timeline | null = null;
      const seccion = el.closest("section");
      const teñir = (color: string) => gsap.to(seccion, { backgroundColor: color, duration: reducido ? 0 : 0.9, ease: "power2.out", overwrite: "auto" });

      const ir = (n: number) => {
        if (n === actual) return;
        const desde = actual;
        actual = n;
        tl?.progress(1); // si venía una transición a medias, se termina de golpe
        teñir(TONOS[n]);
        if (contador) contador.textContent = String(n + 1).padStart(2, "0");
        if (reducido) {
          gsap.set(textos, { autoAlpha: 0 });
          gsap.set(textos[n], { autoAlpha: 1 });
          gsap.set(imagenes, { clipPath: OCULTA, zIndex: 0 });
          gsap.set(imagenes[n], { clipPath: VISIBLE, zIndex: 1 });
          return;
        }
        const baja = n > desde; // scrolleando hacia abajo, la foto nueva entra desde abajo
        tl = gsap.timeline();
        // Texto: sale el anterior, entra el nuevo con sus líneas escalonadas
        tl.to(textos[desde], { autoAlpha: 0, y: baja ? -24 : 24, duration: 0.3, ease: "power2.in" }, 0)
          .set(textos[n], { autoAlpha: 1, y: 0 }, 0.25)
          .fromTo(textos[n].children, { y: baja ? 34 : -34, opacity: 0 }, { y: 0, opacity: 1, duration: duracion.media, ease: ease.salida, stagger: 0.07 }, 0.25);
        // Foto: la nueva se descubre por encima; la anterior se corre apenas y queda debajo
        gsap.set(imagenes, { zIndex: 0 });
        gsap.set(imagenes[desde], { zIndex: 1 });
        gsap.set(imagenes[n], { zIndex: 2 });
        tl.fromTo(imagenes[n], { clipPath: baja ? OCULTA : "inset(0% 0% 100% 0%)" }, { clipPath: VISIBLE, duration: 1.1, ease: "power4.inOut" }, 0)
          .fromTo(imagenes[n].querySelector("img"), { scale: 1.22, filter: "blur(16px)" }, { scale: 1, filter: "blur(0px)", duration: 1.5, ease: ease.salida }, 0)
          .fromTo(imagenes[desde].querySelector("img"), { yPercent: 0 }, { yPercent: baja ? -6 : 6, duration: 1.1, ease: "power4.inOut" }, 0)
          .set(imagenes[desde], { clipPath: OCULTA })
          .set(imagenes[desde].querySelector("img"), { yPercent: 0 });
      };

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        // Al quedar fija la sección el fondo toma el tono del paso; al soltarse, vuelve al de base
        onToggle: (s) => teñir(s.isActive ? TONOS[actual] : BASE),
        onUpdate: (s) => {
          const p = s.progress * pasos.length;
          ir(Math.min(pasos.length - 1, Math.floor(p)));
          // Las barras muestran cuánto falta para el cambio
          barras.forEach((b, i) => gsap.set(b, { scaleX: gsap.utils.clamp(0, 1, p - i) }));
        },
      });
      return () => {
        st.kill();
        tl?.kill();
        gsap.killTweensOf(seccion);
        gsap.set(seccion, { clearProps: "backgroundColor" });
      };
    }
  }, []);

  return (
    <section id="metodo" className="bg-lino-hondo" aria-label={metodo.antetitulo}>
      {/* ---------- Escritorio: relato fijo ---------- */}
      <div ref={pista} className="relative hidden lg:block" style={{ height: `${pasos.length * 80 + 100}svh` }}>
        <div className="sticky top-0 h-[100svh]">
          <div className="contenedor grid h-full grid-cols-12 gap-x-[clamp(2rem,4vw,4.5rem)] pb-[clamp(2rem,4.5vh,3.5rem)] pt-[calc(var(--alto-header)+clamp(1.5rem,4vh,3rem))]">
            {/* El paso va al medio de la columna y en grande (Gerardo, 2-dic: "que esta parte de abajo
                sea más protagonista, acá en el medio, y que se pueda leer mejor") */}
            <div className="col-span-5 flex min-h-0 flex-col">
              <div>
                <p className="antetitulo" data-revelar>
                  {metodo.antetitulo}
                </p>
                <h2 className="mt-[2vh] text-[clamp(1.25rem,3.3vh,2.125rem)]" data-revelar="palabras">
                  {metodo.titulo}
                </h2>
              </div>

              <div className="my-auto pt-[2vh]">
                {/* Todos los pasos apilados en la misma celda: el alto es el del más largo */}
                <div className="grid items-center">
                  {pasos.map((p, i) => (
                    <div key={i} data-paso-texto className="col-start-1 row-start-1" style={i > 0 ? { visibility: "hidden", opacity: 0 } : undefined}>
                      {p.numero && <p className="cifra acento text-[length:var(--text-chico)]">{p.numero}</p>}
                      {p.titulo && <h3 className="mt-[1.2vh] text-[clamp(1.5rem,4.6vh,3rem)]">{p.titulo}</h3>}
                      {p.textos.map((t, j) => (
                        <p
                          key={j}
                          className={`mt-[1.6vh] ${
                            p.titulo
                              ? "suave text-[clamp(1.0625rem,2.5vh,1.5rem)] leading-snug"
                              : j === 0
                                ? "text-[clamp(1rem,2.35vh,1.4375rem)] leading-snug"
                                : "suave text-[clamp(0.9375rem,2.05vh,1.25rem)] leading-snug"
                          }`}
                        >
                          {t}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="mt-[3vh] flex items-center gap-4" aria-hidden="true">
                  <span className="cifra text-[length:var(--text-dato)]">
                    <span data-paso-contador>01</span>
                    <span className="suave"> / {String(pasos.length).padStart(2, "0")}</span>
                  </span>
                  <div className="flex flex-1 gap-1.5">
                    {pasos.map((_, i) => (
                      <span key={i} className="h-px flex-1 bg-noche/15">
                        <span data-paso-barra className="block h-full origin-left bg-ambar-hondo" style={{ transform: `scaleX(${i === 0 ? 0.02 : 0})` }} />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative col-span-7 min-h-0 overflow-hidden rounded-[1.75rem] bg-noche/10">
              {pasos.map((p, i) => (
                <div key={i} data-paso-foto className="absolute inset-0 overflow-hidden" style={i > 0 ? { clipPath: OCULTA } : { zIndex: 1 }}>
                  <Image src={p.foto} alt={p.alt} fill placeholder="blur" sizes="(min-width: 1500px) 800px, 56vw" className={`object-cover ${p.encuadre}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Mobile y tablet: foto fija + pasos ---------- */}
      <div className="contenedor pt-[clamp(4.5rem,10vw,8.5rem)] lg:hidden">
        <p className="antetitulo" data-revelar>
          {metodo.antetitulo}
        </p>
        <h2 className="mt-5 text-[length:var(--text-h2)]" data-revelar="palabras">
          {metodo.titulo}
        </h2>
        {/* La foto queda fija bajo el header y cambia con cada paso; los textos suben por debajo */}
        <div ref={movil} className="mt-8">
          <div data-m-marco className="sticky top-[var(--alto-header)] z-10 h-[36svh] overflow-hidden rounded-[1.5rem] bg-noche/10 shadow-[0_2rem_3rem_-2rem_rgb(23_17_14/0.5)]">
            {pasos.map((p, i) => (
              <div key={i} data-m-foto className="absolute inset-0 overflow-hidden" style={i > 0 ? { clipPath: OCULTA } : { zIndex: 1 }}>
                <Image src={p.foto} alt={p.alt} fill placeholder="blur" sizes="94vw" className={`object-cover ${p.encuadre}`} />
              </div>
            ))}
            <span className="cifra absolute bottom-3 left-3 z-10 rounded-full bg-noche/70 px-3 py-1.5 text-[0.75rem] text-hueso backdrop-blur-md" aria-hidden="true">
              <span data-m-contador>01</span> / {String(pasos.length).padStart(2, "0")}
            </span>
          </div>
          <ol>
            {pasos.map((p, i) => (
              <li key={i} data-m-paso className="min-h-[38svh] pt-6">
                <div data-revelar>
                  {p.numero && <p className="cifra acento text-[length:var(--text-chico)]">{p.numero}</p>}
                  {p.titulo && <h3 className="mt-2 text-[length:var(--text-h3)]">{p.titulo}</h3>}
                  {p.textos.map((t, j) => (
                    <p key={j} className={`mt-3 ${!p.titulo && j === 0 ? "text-[length:var(--text-h3)] leading-snug" : "suave"}`}>
                      {t}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="h-[clamp(3rem,7vw,6rem)] lg:hidden" />
    </section>
  );
}
