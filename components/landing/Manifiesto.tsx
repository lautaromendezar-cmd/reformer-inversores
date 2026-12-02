"use client";

// Bloque 6 (oscuro): el manifiesto, sobre el mural de la marca (components/Mural.tsx).
// Pedido de Gerardo (2-dic-2026, pdf-05): que el mensaje vaya corriendo y se agrande (no que se
// achique), grande y con fuerza, y que el fondo cambie mientras se lee: montaña, bosque, horizonte.
//
// El mural queda fijo a pantalla completa (`sticky` con margen negativo, no pin de GSAP) y el texto
// le pasa por encima: las cuatro frases de la cita, una por pantalla, cada una con su paisaje, y al
// final «Nuestro propósito». Cada frase entra chica y crece mientras cruza la pantalla.
// La silueta sobre el Reformer queda apoyada abajo a la derecha (abajo al centro en celular).
// Sin JS o con "reducir movimiento" se lee todo de corrido sobre la montaña.

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Mural from "@/components/Mural";
import { manifiesto } from "@/content/landing";
import { fotos } from "@/lib/imagenes";
import { movimientoReducido } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function Manifiesto() {
  const raiz = useRef<HTMLElement>(null);

  useEffect(() => {
    if (movimientoReducido()) return;
    const ctx = gsap.context(() => {
      const paisajes = gsap.utils.toArray<HTMLElement>("[data-mural-paisaje]");
      const fondo = (n: number) => paisajes.forEach((p, i) => gsap.to(p, { opacity: i === n ? 1 : 0, duration: 1.6, ease: "sine.inOut", overwrite: "auto" }));
      // En celular la frase ocupa todo el ancho: crece hasta su tamaño y no más, para no salirse
      const tope = window.innerWidth < 1024 ? 1 : 1.08;

      gsap.utils.toArray<HTMLElement>("[data-mf-frase]").forEach((bloque, i) => {
        const frase = bloque.firstElementChild;
        // El paisaje de cada frase
        ScrollTrigger.create({ trigger: bloque, start: "top 62%", onEnter: () => fondo(i), onLeaveBack: () => fondo(Math.max(0, i - 1)) });
        // La frase crece mientras cruza la pantalla: entra, se planta y se va todavía más grande
        gsap
          .timeline({ scrollTrigger: { trigger: bloque, start: "top 72%", end: "bottom 12%", scrub: 0.5 } })
          .fromTo(frase, { scale: tope - 0.3, opacity: 0 }, { scale: tope - 0.1, opacity: 1, ease: "none", duration: 0.38 })
          .to(frase, { scale: tope - 0.02, ease: "none", duration: 0.4 })
          .to(frase, { scale: tope, opacity: 0, ease: "none", duration: 0.22 });
      });

      // En celular el cierre pasa por encima de la silueta: se apaga el mural para que se lea
      gsap.fromTo("[data-mf-velo]", { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: "[data-mf-cierre]", start: "top 85%", end: "top 35%", scrub: true } });
    }, raiz);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={raiz} className="oscuro relative isolate bg-noche" aria-labelledby="manifiesto-titulo">
      {/* El mural, fijo detrás de todo el bloque */}
      <div className="sticky top-0 -z-10 -mb-[100svh] h-[100svh] overflow-clip">
        <Mural paisajes={fotos.muralPaisajes} figura={fotos.muralFigura} alt={manifiesto.alt} />
        <div data-mf-velo aria-hidden="true" className="absolute inset-0 bg-noche/80 opacity-0 lg:hidden" />
      </div>

      <div className="contenedor overflow-x-clip">
        <div className="pt-[clamp(5rem,12vw,9rem)]">
          <p className="antetitulo" data-revelar>
            {manifiesto.antetitulo}
          </p>
          <h2 id="manifiesto-titulo" className="mt-5 text-[length:var(--text-h3)]" data-revelar>
            {manifiesto.titulo}
          </h2>
        </div>

        <blockquote>
          {manifiesto.frases.map((f, i) => (
            <div key={i} data-mf-frase className="flex min-h-[70svh] items-start pt-[9svh] lg:min-h-[86svh] lg:items-center lg:pt-0">
              <p className={`titulo max-w-[17ch] origin-left text-[clamp(2.125rem,1.15rem+4.5vw,5.75rem)] !leading-[1.03] will-change-transform ${i === manifiesto.frases.length - 1 ? "text-luz" : ""}`}>
                {i === 0 && "“"}
                {f}
                {i === manifiesto.frases.length - 1 && "”"}
              </p>
            </div>
          ))}
        </blockquote>

        <div data-mf-cierre className="max-w-[44rem] pb-[clamp(6rem,16vw,11rem)] pt-[6svh] lg:min-h-[100svh]">
          <p className="antetitulo" data-revelar>
            {manifiesto.proposito.antetitulo}
          </p>
          <h3 className="mt-5 text-[clamp(1.625rem,1.1rem+2vw,3rem)] !leading-[1.1]" data-revelar="palabras">
            {manifiesto.proposito.titulo}
          </h3>
          <p className="suave mt-8 max-w-xl" data-revelar>
            {manifiesto.proposito.texto}
          </p>
          <p className="suave mt-5 max-w-xl" data-revelar>
            {manifiesto.texto}
          </p>
          <p className="regla mt-8 max-w-xl border-t pt-6 text-[length:var(--text-chico)] font-semibold text-luz" data-revelar>
            {manifiesto.cupo}
          </p>
        </div>
      </div>
    </section>
  );
}
