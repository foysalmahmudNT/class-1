import { useEffect, useRef } from "react";
import gsap from "gsap";
import Bride from "../illustrations/Bride";
import Groom from "../illustrations/Groom";
import { useScrollReveal } from "../../hooks/useScrollReveal";

export default function CoupleIntroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const groomWrapRef = useRef<HTMLDivElement>(null);
  const brideWrapRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  // Initial entrance (side-in) on mount
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      groomWrapRef.current,
      { x: -140, opacity: 0, rotation: -6 },
      { x: 0, opacity: 1, rotation: 0, duration: 1.2 },
      0
    )
      .fromTo(
        brideWrapRef.current,
        { x: 140, opacity: 0, rotation: 6 },
        { x: 0, opacity: 1, rotation: 0, duration: 1.2 },
        0
      )
      .fromTo(
        labelRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.6"
      );
  }, []);

  // Gentle floating loop
  useEffect(() => {
    const float = gsap.to([groomWrapRef.current, brideWrapRef.current], {
      y: () => (Math.random() > 0.5 ? -10 : 10),
      duration: () => 3 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    return () => {
      float.kill();
    };
  }, []);

  useScrollReveal(containerRef, { from: "bottom", duration: 0.8 });

  return (
    <section
      className="section"
      id="couple-intro"
      ref={containerRef}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}
    >
      <div ref={labelRef} className="enter-from-bottom">
        <p className="section-label tracking-widest">নবদম্পতি</p>
      </div>
      <div className="flex items-end gap-10 md:gap-16 relative">
        <div ref={groomWrapRef}>
          <Groom className="w-[200px] md:w-[260px] h-auto" animate />
        </div>
        <div ref={brideWrapRef}>
          <Bride className="w-[200px] md:w-[260px] h-auto" animate />
        </div>
      </div>
    </section>
  );
}
