import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import Heart from "../illustrations/Heart";

export default function HeartAnimationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heartRef = useRef<HTMLDivElement>(null);
  let drawn = false;

  useEffect(() => {
    if (drawn) return;
    drawn = true;
    gsap
      .timeline()
      .to(heartRef.current, { opacity: 1, duration: 0.4 })
      .fromTo(
        heartRef.current,
        { scale: 0.4 },
        { scale: 1, duration: 0.7, ease: "back.out(1.7)" },
        "-=0.25"
      );
  }, []);

  useScrollReveal(containerRef, { from: "bottom", duration: 0.8 });

  return (
    <section className="section" id="heart" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center" }}>
      <p className="section-label tracking-widest enter-from-bottom">ভালোবাসা</p>
      <div ref={heartRef} className="enter-from-bottom" style={{ opacity: 0 }}>
        <Heart color="#9b2c3c" drawOnMount />
      </div>
      <p className="bengali-serif text-[20px] md:text-[28px] text-ink/80 font-semibold italic leading-tight enter-from-bottom" style={{ animationDelay: "0.35s" }}>
        দুটি মন, এক আত্মা
      </p>
    </section>
  );
}
