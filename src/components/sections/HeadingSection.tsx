import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { WEDDING } from "../../data/weddingData";

export default function HeadingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(headRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" });
    gsap.fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.25, ease: "power3.out" });
  }, []);

  useScrollReveal(containerRef, { from: "bottom", duration: 0.9 });

  return (
    <section className="section" id="announcement" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, textAlign: "center" }}>
      <div ref={headRef} className="enter-from-bottom">
        <span className="section-label block tracking-widest mb-2">সুবার্তা</span>
        <h1 className="bengali-serif text-[40px] md:text-[56px] text-burgundy font-bold italic leading-tight">
          {WEDDING.announcementHeadline}
        </h1>
      </div>
      <div ref={subRef} className="enter-from-bottom">
        <h2 className="bengali-sans text-[18px] md:text-[24px] text-ink/80 font-semibold tracking-wide">{WEDDING.announcementSubhead}</h2>
      </div>
    </section>
  );
}
