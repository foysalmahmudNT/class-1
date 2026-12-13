import { useRef, useEffect } from "react";
import gsap from "gsap";
import FloralOrnament from "../illustrations/FloralOrnament";

export default function OpeningTransitionSection() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    tl.fromTo(
      barRef.current,
      { scaleX: 0, origin: "left" },
      { scaleX: 1, duration: 0.8 }
    )
      .to(barRef.current, { scaleX: 0, origin: "right", duration: 0.8 }, "+=0.6");
  }, []);

  return (
    <section className="section" id="transition" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, overflow: "hidden" }}>
      <div className="relative w-full max-w-[340px] h-[6px]">
        <div ref={barRef} className="absolute inset-0 bg-burgundy rounded-full origin-left" style={{ transformOrigin: "left center" }} />
      </div>
      <div className="flex items-center gap-3">
        <FloralOrnament side="tl" className="w-[14px] h-[14px]" color="#c9a227" />
        <span className="text-burgundy font-sans font-semibold text-xs tracking-widest uppercase">অনুಧাবন</span>
        <FloralOrnament side="tr" className="w-[14px] h-[14px]" color="#c9a227" />
      </div>
    </section>
  );
}
