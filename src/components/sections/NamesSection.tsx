import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { WEDDING } from "../../data/weddingData";

export default function NamesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const namesRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(namesRef.current, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.7)" });
    gsap.fromTo(metaRef.current, { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: "power3.out" });
  }, []);

  useScrollReveal(containerRef, { from: "bottom", duration: 0.8 });

  return (
    <section className="section" id="names" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
      <div ref={namesRef} className="enter-from-bottom">
        <div className="flex items-center justify-center gap-4 md:gap-8">
          <span className="bengali-serif text-[34px] md:text-[44px] text-burgundy font-bold italic">{WEDDING.couple.groom}</span>
          <span className="text-[26px] md:text-[32px] text-burgundy/60 font-sans font-semibold">&amp;</span>
          <span className="bengali-serif text-[34px] md:text-[44px] text-burgundy font-bold italic">{WEDDING.couple.bride}</span>
        </div>
        <div className="w-[60px] h-[1px] bg-burgundy/30 mx-4 md:mx-6 my-2"></div>
        <p className="bengali-sans text-[14px] md:text-[16px] text-ink/60 font-medium">{WEDDING.couple.together}</p>
      </div>
      <div ref={metaRef} className="enter-from-bottom grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5 items-center max-w-[280px] px-4">
        <div className="flex flex-col items-center">
          <span className="text-[11px] md:text-[12px] text-burgundy font-semibold tracking-wider uppercase">তারিখ</span>
          <span className="bengali-serif text-[15px] md:text-[18px] text-ink font-bold">{WEDDING.announcementMeta.date}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[11px] md:text-[12px] text-burgundy font-semibold tracking-wider uppercase">সময়</span>
          <span className="bengali-serif text-[15px] md:text-[18px] text-ink font-bold">{WEDDING.announcementMeta.time}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[11px] md:text-[12px] text-burgundy font-semibold tracking-wider uppercase">স্থল</span>
          <span className="bengali-serif text-[14px] md:text-[16px] text-ink font-bold leading-tight">{WEDDING.announcementMeta.venue}</span>
        </div>
      </div>
    </section>
  );
}
