"use client";

// La portada: primera pantalla de la landing. Un video de un pedacito del salón, a pantalla
// completa, con la frase de Gerardo encima. Abajo sigue el Hero (mensaje de negocio + foto).
// - La frase entra palabra por palabra cuando se levanta el preloader.
// - Al scrollear, el video se acerca apenas y el texto se va antes que la imagen.
// - Con "reducir movimiento" el video no arranca: queda el cuadro fijo (poster).
// El video: seis planos de Seedance (logo, general, piernas, cenital, manos, contraluz) en loop. Fuentes y
// prompts en assets/gen/out/portada-1-dic/; cómo se armó, en ASSETS_TODO.md.

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { portada } from "@/content/landing";
import { escalonado, movimientoReducido } from "@/lib/motion";
import { precargaLista } from "@/lib/precarga";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Portada() {
  const raiz = useRef<HTMLElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const el = raiz.current;
    if (!el) return;
    if (movimientoReducido()) {
      video.current?.pause();
      return;
    }
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      const resto = gsap.utils.toArray<HTMLElement>("[data-portada-entra]");
      gsap.set(resto, { y: 24, opacity: 0 });
      gsap.set(titulo.current, { opacity: 0 });

      precargaLista.then(() => {
        split = SplitText.create(titulo.current!, { type: "words" });
        gsap.set(titulo.current, { opacity: 1 });
        gsap
          .timeline()
          .from(split.words, { yPercent: 55, opacity: 0, filter: "blur(14px)", duration: 1.5, ease: "expo.out", stagger: 0.06 })
          .to(resto, { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: escalonado.items }, 0.6);
      });

      // La salida: el texto se va primero; el video se acerca y se apaga hacia el lino de abajo.
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.5 } })
        .to("[data-portada-texto]", { yPercent: -18, opacity: 0, duration: 0.55 }, 0)
        .to("[data-portada-video]", { scale: 1.12, duration: 1 }, 0);
    }, el);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={raiz} className="oscuro relative isolate flex min-h-[100svh] overflow-clip bg-noche" aria-labelledby="portada-titulo">
      <video
        ref={video}
        data-portada-video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/portada-cine4.jpg"
        aria-label={portada.alt}
      >
        <source media="(max-width: 767px)" src="/video/portada-cine4-movil.mp4" type="video/mp4" />
        <source src="/video/portada-cine4.mp4" type="video/mp4" />
      </video>
      {/* Velo: oscurece abajo y a la izquierda, donde va el texto; el sol queda limpio */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(23_17_14/0.5)_0%,transparent_22%,transparent_46%,rgb(23_17_14/0.72)_66%,rgb(23_17_14/0.92)_100%)] lg:bg-[linear-gradient(180deg,rgb(23_17_14/0.45)_0%,transparent_24%),linear-gradient(80deg,rgb(23_17_14/0.9)_0%,rgb(23_17_14/0.62)_30%,transparent_56%)]"
      />

      <div
        data-portada-texto
        className="contenedor contenedor-ancho flex w-full flex-col justify-end pb-[clamp(6.5rem,12vh,7rem)] pt-[calc(var(--alto-header)+2rem)] md:pb-[clamp(2rem,6vh,4.5rem)]"
      >
        <p className="text-[length:var(--text-dato)] font-semibold uppercase tracking-[0.14em] text-luz" data-portada-entra>
          {portada.etiqueta}
        </p>
        <h1 id="portada-titulo" ref={titulo} className="mt-[clamp(1rem,2.5vh,1.75rem)] max-w-[17ch] text-[length:var(--text-hero)] text-hueso">
          {portada.titulo[0]} <span className="text-luz">{portada.titulo[1]}</span>
        </h1>
        <div className="mt-[clamp(1.75rem,4.5vh,3rem)] flex flex-wrap items-center gap-x-6 gap-y-4" data-portada-entra>
          <Link href="/#postular" className="boton portada-boton" data-magnetico>
            {portada.cta} <span aria-hidden="true">→</span>
          </Link>
          <Link href="/#modelo" className="enlace-flecha text-hueso">
            {portada.seguir} <span aria-hidden="true">↓</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
