import { useEffect, useRef } from "react";
import gsap from "gsap";
import Envelope from "../illustrations/Envelope";
import { WEDDING } from "../../data/weddingData";

export default function EnvelopeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const titlesRef = useRef<HTMLDivElement>(null);
  let animated = false;

  useEffect(() => {
    if (animated) return;
    animated = true;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      cardRef.current,
      { y: 60, opacity: 0, scale: 0.85 },
      { y: 0, opacity: 1, scale: 1, duration: 1.1 }
    )
      .fromTo(
        titlesRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.5"
      );
  }, []);

  return (
    <section
      className="section"
      id="envelope"
      ref={containerRef}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}
    >
      <div
        ref={cardRef}
        className="card-bg w-full max-w-[320px] p-[34px] md:p-[48px] text-center relative overflow-hidden"
        style={openEnvelopeStyle()}
      >
        <div className="mb-4">
          <Envelope className="w-[250px] md:w-[300px] h-auto mx-auto" animate />
        </div>
        <div ref={titlesRef} className="enter-fade">
          <p className="section-label tracking-widest">{WEDDING.envelopeCaption}</p>
          <h2 className="bengali-serif text-[30px] md:text-[40px] text-burgundy font-bold italic leading-tight mb-1">
            {WEDDING.envelopeNames}
          </h2>
          <p className="bengali-sans text-[13px] md:text-[15px] text-ink/70 mt-2">{WEDDING.sealLine}</p>
        </div>
      </div>
    </section>
  );
}

function openEnvelopeStyle() {
  return {};
}