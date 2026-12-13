import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useStaggerReveal } from "../../hooks/useScrollReveal";
import Bride from "../illustrations/Bride";
import Groom from "../illustrations/Groom";

export default function CoupleScenesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const refs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];

  useEffect(() => {
    // Slight independent gentle movement per couple figure
    refs.forEach((r, i) => {
      gsap.to(r.current, {
        y: () => (i % 2 === 0 ? -12 : 12),
        duration: () => 4 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.6,
      });
    });
  }, []);

  useStaggerReveal(refs, { from: "bottom", duration: 0.7, stagger: 0.2 });

  const scenes = [
    { label: "হলুদ", img: <Groom className="w-[170px] h-auto" animate /> },
    { label: "বিয়ের অনুষ্ঠান", img: <Bride className="w-[170px] h-auto" animate /> },
    { label: "বউভাট", img: <Groom className="w-[170px] h-auto" animate /> },
  ];

  return (
    <section className="section" id="couple-scenes" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center" }}>
      <p className="section-label tracking-widest">প্রবেশদ্বার</p>
      <div className="flex flex-col md:flex-row gap-8 md:gap-14 items-center justify-center">
        {scenes.map((scene, i) => (
          <div key={i} ref={refs[i]} className="flex flex-col items-center gap-3 enter-from-bottom" style={{ opacity: 0 }}>
            <div className="w-[10px] h-[10px] rounded-full bg-burgundy mb-2"></div>
            <div className="relative">{scene.img}</div>
            <p className="bengali-serif text-[16px] md:text-[20px] text-burgundy font-semibold">{scene.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
