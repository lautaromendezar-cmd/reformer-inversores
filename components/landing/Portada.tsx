"use client";

// La portada: primera pantalla de la landing. Un video del salón a pantalla completa con la frase
// de Gerardo encima. Abajo sigue el Hero (mensaje de negocio + foto).
//
// La entrada va por momentos, cuando se levanta el preloader (components/Precarga.tsx):
//   0 · el video aparece sobreexpuesto y más cerca, y se asienta (viene de la luz del preloader)
//   1 · la etiqueta
//   2 · la pregunta, palabra por palabra
//   3 · una pausa, y el remate ("Es ser dueño de uno."), con más peso
//   4 · recién entonces cae el menú (marca, cápsula, ítems) y entran los botones
// Hasta que este componente toma el control, header y texto están ocultos por la clase `entrada`
// del <html> (script inline de app/layout.tsx + regla en globals.css).
//
// Al scrollear, el video se acerca apenas y el texto se va antes que la imagen.
// Con "reducir movimiento" no hay entrada y el video no arranca: queda el cuadro fijo (poster).
//
// El video: seis planos de Seedance (logo, general, piernas, cenital, manos, contraluz) en loop.
// Fuentes y prompts en assets/gen/out/portada-1-dic/; cómo se armó, en ASSETS_TODO.md.

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { portada } from "@/content/landing";
import { movimientoReducido } from "@/lib/motion";
import { precargaLista } from "@/lib/precarga";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Portada() {
  const raiz = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Que el video corra siempre. iPhone con ahorro de batería (o Safari al volver a la pestaña)
  // bloquea o pausa el autoplay y muestra su botón de play sobre el póster: el botón se oculta
  // por CSS (globals.css) y acá se reintenta el play al primer toque/scroll y al volver.
  useEffect(() => {
    const v = video.current;
    if (!v || movimientoReducido()) return;
    v.muted = true;
    v.defaultMuted = true;
    const intentar = () => {
      if (v.paused) v.play().catch(() => {});
    };
    const alVolver = () => {
      if (document.visibilityState === "visible") intentar();
    };
    const eventos = ["touchstart", "pointerdown", "scroll", "keydown"] as const;
    eventos.forEach((e) => window.addEventListener(e, intentar, { passive: true }));
    document.addEventListener("visibilitychange", alVolver);
    window.addEventListener("pageshow", intentar);
    v.addEventListener("canplay", intentar);
    intentar();
    return () => {
      eventos.forEach((e) => window.removeEventListener(e, intentar));
      document.removeEventListener("visibilitychange", alVolver);
      window.removeEventListener("pageshow", intentar);
      v.removeEventListener("canplay", intentar);
    };
  }, []);

  useLayoutEffect(() => {
    const el = raiz.current;
    const html = document.documentElement;
    if (!el) return;
    if (movimientoReducido()) {
      html.classList.remove("entrada");
      video.current?.pause();
      return;
    }
    const splits: SplitText[] = [];
    let vivo = true;
    // Primera visita (con preloader): su luz tiene que desembocar en el plano general del sol
    const conPreloader = html.classList.contains("precargando");
    const PLANO_DEL_SOL = 1.6; // segundo del video donde ya entró ese plano (ver ASSETS_TODO.md)
    // El header vive fuera de esta sección (app/layout.tsx): se anima desde acá y se limpia al salir
    const barra = gsap.utils.toArray<HTMLElement>("header > div > *");
    const items = gsap.utils.toArray<HTMLElement>("header nav li, header nav > a");

    const ctx = gsap.context(() => {
      const pregunta = el.querySelector<HTMLElement>("[data-portada-pregunta]")!;
      const remate = el.querySelector<HTMLElement>("[data-portada-remate]")!;
      const etiqueta = el.querySelector<HTMLElement>("[data-portada-etiqueta]")!;
      const botones = gsap.utils.toArray<HTMLElement>("[data-portada-boton]");

      // Estado inicial: todo oculto por estilo en línea, y recién entonces se suelta la clase
      gsap.set([pregunta, remate], { opacity: 0 });
      gsap.set(etiqueta, { opacity: 0, y: 14 });
      gsap.set(botones, { opacity: 0, y: 34 });
      gsap.set("[data-portada-velo]", { opacity: 0.35 });
      gsap.set(video.current, { scale: 1.22, filter: "brightness(1.7) saturate(1.15)" });

      precargaLista.then(() => {
        if (!vivo) return;
        if (conPreloader && video.current) {
          video.current.currentTime = PLANO_DEL_SOL;
          video.current.play().catch(() => {});
        }
        const sp = SplitText.create(pregunta, { type: "words" });
        const sr = SplitText.create(remate, { type: "words" });
        splits.push(sp, sr);
        gsap.set([pregunta, remate], { opacity: 1 });

        gsap
          .timeline()
          // 0 · la película se asienta
          .to(video.current, { scale: 1, filter: "brightness(1) saturate(1)", duration: 2.8, ease: "power2.out" }, 0)
          .to("[data-portada-velo]", { opacity: 1, duration: 1.6, ease: "power2.out" }, 0.1)
          // 1 · etiqueta
          .to(etiqueta, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out" }, 0.5)
          // 2 · la pregunta
          .from(sp.words, { yPercent: 60, opacity: 0, filter: "blur(14px)", duration: 1.3, ease: "expo.out", stagger: 0.07 }, 0.7)
          // 3 · el remate, después de una pausa y con más peso
          .from(sr.words, { yPercent: 70, opacity: 0, scale: 1.12, filter: "blur(20px)", duration: 1.5, ease: "expo.out", stagger: 0.11, transformOrigin: "0% 100%" }, 1.95)
          // 4 · cae el menú y entran los botones
          .to(barra, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.12 }, 3.0)
          .to(items, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.06 }, 3.1)
          .to(botones, { y: 0, opacity: 1, duration: 1.1, ease: "back.out(1.5)", stagger: 0.14 }, 3.35);
      });

      // La salida: el texto se va primero; el video se acerca hacia el lino de abajo.
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.5 } })
        .to("[data-portada-texto]", { yPercent: -18, opacity: 0, duration: 0.55 }, 0)
        .to("[data-portada-video]", { scale: 1.12, duration: 1 }, 0);
    }, el);

    // El header arranca arriba y transparente; se setea fuera del contexto (no es hijo de `el`)
    gsap.set(barra, { y: -44, opacity: 0 });
    gsap.set(items, { y: -16, opacity: 0 });
    html.classList.remove("entrada");

    return () => {
      vivo = false;
      splits.forEach((s) => s.revert());
      ctx.revert();
      gsap.killTweensOf([...barra, ...items]);
      gsap.set([...barra, ...items], { clearProps: "transform,opacity" });
    };
  }, []);

  return (
    <section ref={raiz} className="oscuro relative isolate flex min-h-[100svh] overflow-clip bg-noche" aria-labelledby="portada-titulo">
      {/* El envoltorio se acerca con el scroll; el video se asienta en la entrada */}
      <div data-portada-video className="absolute inset-0 -z-20">
        <video
          ref={video}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          data-video-fondo
          preload="auto"
          poster="/video/portada-cine7.jpg"
          aria-label={portada.alt}
        >
          <source media="(max-width: 767px)" src="/video/portada-cine7-movil.mp4" type="video/mp4" />
          <source src="/video/portada-cine7.mp4" type="video/mp4" />
        </video>
      </div>
      {/* Velo: oscurece abajo y a la izquierda, donde va el texto; el sol queda limpio */}
      <div
        data-portada-velo
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(23_17_14/0.5)_0%,transparent_22%,transparent_46%,rgb(23_17_14/0.72)_66%,rgb(23_17_14/0.92)_100%)] lg:bg-[linear-gradient(180deg,rgb(23_17_14/0.45)_0%,transparent_24%),linear-gradient(80deg,rgb(23_17_14/0.9)_0%,rgb(23_17_14/0.62)_30%,transparent_56%)]"
      />

      <div
        data-portada-texto
        className="contenedor contenedor-ancho flex w-full flex-col justify-end pb-[clamp(6.5rem,12vh,7rem)] pt-[calc(var(--alto-header)+2rem)] md:pb-[clamp(2rem,6vh,4.5rem)]"
      >
        <p data-portada-etiqueta className="text-[length:var(--text-dato)] font-semibold uppercase tracking-[0.14em] text-luz">
          {portada.etiqueta}
        </p>
        <h1 id="portada-titulo" className="mt-[clamp(1rem,2.5vh,1.75rem)] max-w-[17ch] text-[length:var(--text-hero)] text-hueso">
          <span data-portada-pregunta>{portada.titulo[0]}</span>{" "}
          <span data-portada-remate className="text-luz">
            {portada.titulo[1]}
          </span>
        </h1>
        <div className="mt-[clamp(1.75rem,4.5vh,3rem)] flex flex-wrap items-center gap-x-6 gap-y-4">
          <div data-portada-boton>
            <Link href="/#postular" className="boton portada-boton" data-magnetico>
              {portada.cta} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div data-portada-boton>
            <Link href="/#modelo" className="enlace-flecha text-hueso">
              {portada.seguir} <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
