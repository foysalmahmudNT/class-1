import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import Postbox from "../illustrations/Postbox";
import { WEDDING } from "../../data/weddingData";

export default function PostboxSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(boxRef.current, { x: 40, opacity: 0, rotation: 4 }, { x: 0, opacity: 1, rotation: 0, duration: 0.9, ease: "power3.out" });
  }, []);

  useScrollReveal(containerRef, { from: "bottom", duration: 0.9 });

  return (
    <section className="section" id="postbox" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center" }}>
      <p className="section-label tracking-widest">ডাক</p>
      <div ref={boxRef} className="enter-from-bottom" style={{ opacity: 0 }}>
        <Postbox className="w-[260px] md:w-[320px] h-auto" animate />
      </div>
      <div className="text-center">
        <h3 className="bengali-serif text-[24px] md:text-[30px] text-burgundy font-bold mb-1">{WEDDING.postboxHeadline}</h3>
        <p className="bengali-sans text-[15px] md:text-[17px] text-ink/70 max-w-[260px]">{WEDDING.postboxSubhead}</p>
      </div>
    </section>
  );
}
