import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import FloralOrnament from "../illustrations/FloralOrnament";
import { WEDDING } from "../../data/weddingData";

export default function InvitationCardSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(cardRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" });
    gsap.fromTo(linesRef.current, { y: 25, opacity: 0, stagger: 0.08 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.3, ease: "power3.out" });
  }, []);

  useScrollReveal(containerRef, { from: "bottom", duration: 0.9 });

  return (
    <section className="section" id="invitation-card" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <p className="section-label tracking-widest enter-from-bottom">ডিজিটাল আমন্ত্রণপত্র</p>
      <div ref={cardRef} className="card-bg p-6 md:p-10 w-full max-w-[340px] text-center relative overflow-hidden enter-from-bottom" style={{ opacity: 0 }}>
        <div className="flex justify-between px-2 md:px-4 mb-4">
          <FloralOrnament side="tl" className="w-[34px] h-[34px]" />
          <FloralOrnament side="tr" className="w-[34px] h-[34px]" />
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
            <svg className="w-[200px] h-[200px] text-burgundy" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
              <path d="M 50 12 Q 85 12 85 50 Q 85 85 50 85 Q 15 85 15 50 Q 15 15 50 12 Z" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="8,8" />
            </svg>
          </div>
          <div ref={linesRef} className="relative z-10 space-y-2 enter-from-bottom" style={{ opacity: 0 }}>
            {WEDDING.invitationBody.map((line, i) => (
              <p key={i} className={`bengali-serif ${i === 0 ? "text-[20px] md:text-[24px] text-burgundy font-bold mb-2" : i === WEDDING.invitationBody.length - 1 ? "text-[15px] md:text-[17px] text-burgundy font-bold mt-2 italic" : "text-[15px] md:text-[17px] text-ink/80 leading-relaxed"}`}>
                {line}
              </p>
            ))}
          </div>
        </div>
        <div className="flex justify-between px-2 md:px-4 mt-6">
          <FloralOrnament side="bl" className="w-[34px] h-[34px]" />
          <FloralOrnament side="br" className="w-[34px] h-[34px]" />
        </div>
        <div className="absolute bottom-4 right-4 text-[10px] text-burgundy/40 font-sans font-semibold tracking-wider">নিমন্ত্রণ</div>
      </div>
    </section>
  );
}
