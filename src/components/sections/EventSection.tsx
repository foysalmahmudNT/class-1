import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { WEDDING } from "../../data/weddingData";

export default function EventSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    gsap.fromTo(headRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" });
    gsap.fromTo(btnRef.current, { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: "power3.out" });
  }, []);

  useScrollReveal(containerRef, { from: "bottom", duration: 0.9 });

  return (
    <section className="section" id="event" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center" }}>
      <div ref={headRef} className="enter-from-bottom" style={{ opacity: 0 }}>
        <p className="section-label tracking-widest">অনুষ্ঠান</p>
        <h2 className="bengali-serif text-[30px] md:text-[40px] text-burgundy font-bold italic mb-2">{WEDDING.eventHeadline}</h2>
        <p className="bengali-sans text-[16px] md:text-[20px] text-ink/75 font-semibold leading-relaxed max-w-[280px]">{WEDDING.eventSubhead}</p>
      </div>
      <button ref={btnRef} className="btn-primary enter-from-bottom" style={{ opacity: 0 }} onClick={() => alert("অনুষ্ঠানের detalles শীঘ্রই পাঠানো হবে।")}>
        {WEDDING.eventCta}
      </button>
    </section>
  );
}
