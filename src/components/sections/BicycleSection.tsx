import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import Bicycle from "../illustrations/Bicycle";
import { WEDDING } from "../../data/weddingData";

export default function BicycleSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bikeRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(bikeRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" });
    gsap.fromTo(textRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.3, ease: "power3.out" });
  }, []);

  // Gentle side-to-side "riding" motion
  useEffect(() => {
    const el = bikeRef.current;
    if (!el) return;
    const ride = gsap.to(el, {
      x: -10,
      rotation: -2,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    return () => {
      ride.kill();
    };
  }, []);

  useScrollReveal(containerRef, { from: "bottom", duration: 0.9 });

  return (
    <section className="section" id="closing" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, textAlign: "center", background: "#f7f3ea" }}>
      <div ref={bikeRef} className="enter-from-bottom relative" style={{ opacity: 0 }}>
        <Bicycle className="w-[320px] md:w-[420px] h-auto" animate />
      </div>
      <div ref={textRef} className="enter-from-bottom px-6" style={{ opacity: 0 }}>
        <p className="section-label tracking-widest">শেষ অধ্যায়</p>
        <h2 className="bengali-serif text-[30px] md:text-[40px] text-burgundy font-bold italic mb-2">{WEDDING.closingHeadline}</h2>
        <h3 className="bengali-sans text-[18px] md:text-[24px] text-ink/80 font-semibold mb-3">{WEDDING.closingSubhead}</h3>
        <p className="bengali-serif text-[16px] md:text-[20px] text-ink/75 leading-relaxed max-w-[280px]">{WEDDING.closingLine}</p>
      </div>
    </section>
  );
}
