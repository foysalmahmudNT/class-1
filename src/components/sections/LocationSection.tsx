import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import FloralOrnament from "../illustrations/FloralOrnament";
import { WEDDING } from "../../data/weddingData";

export default function LocationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(cardRef.current, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" });
  }, []);

  useScrollReveal(containerRef, { from: "bottom", duration: 0.9 });

  return (
    <section className="section" id="location" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
      <p className="section-label tracking-widest">স্থান</p>
      <div ref={cardRef} className="card-bg p-6 md:p-10 w-full max-w-[340px] text-center relative overflow-hidden enter-from-bottom" style={{ opacity: 0 }}>
        <div className="flex justify-between px-2 mb-4">
          <FloralOrnament side="tl" className="w-[30px] h-[30px]" />
          <FloralOrnament side="tr" className="w-[30px] h-[30px]" />
        </div>
        <div className="text-[44px] md:text-[60px] mb-3">📍</div>
        <h3 className="bengali-serif text-[24px] md:text-[30px] text-burgundy font-bold mb-1">{WEDDING.locationHeadline}</h3>
        <p className="bengali-sans text-[14px] md:text-[17px] text-ink/80 mb-4">{WEDDING.locationSubhead}</p>
        <div className="flex flex-col items-center gap-1">
          <span className="bengali-serif text-[17px] text-burgundy font-semibold">{WEDDING.venueName}</span>
          <span className="bengali-sans text-[13px] text-ink/60">{WEDDING.venueAddress}</span>
        </div>
        <div className="w-[44px] h-[44px] rounded-full border-2 border-burgundy/50 flex items-center justify-center mx-auto mt-6 cursor-pointer hover:bg-burgundy hover:text-white transition-colors" title={WEDDING.mapCta}>
          <span className="text-[16px]">🗺️</span>
        </div>
        <div className="absolute bottom-3 right-3 text-[10px] text-burgundy/40 font-sans font-semibold tracking-wider">নিমন্ত্রণ</div>
      </div>
    </section>
  );
}
