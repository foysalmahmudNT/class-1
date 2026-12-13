import { useCountdown } from "../../hooks/useCountdown";
import { WEDDING } from "../../data/weddingData";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useRef } from "react";

export default function CountdownSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { days, hours, minutes, seconds, finished } = useCountdown();

  useScrollReveal(containerRef, { from: "bottom", duration: 0.9 });

  return (
    <section className="section" id="countdown" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center", background: "linear-gradient(180deg, #fbf7ee 0%, #efe5d2 100%)" }}>
      <p className="section-label tracking-widest">{WEDDING.countdownLabel}</p>
      <h2 className="bengali-serif text-[26px] md:text-[34px] text-burgundy font-bold italic mb-2">বেলা পিব্বায়</h2>
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 px-4">
        {[
          { value: days, label: WEDDING.countdown.days },
          { value: hours, label: WEDDING.countdown.hours },
          { value: minutes, label: WEDDING.countdown.minutes },
          { value: seconds, label: WEDDING.countdown.seconds },
        ].map((item) => (
          <div key={item.label} className="text-center">
            <div className="bengali-serif text-[34px] md:text-[48px] text-burgundy font-bold leading-none">{finished ? "00" : item.value}</div>
            <div className="bengali-sans text-[12px] md:text-[14px] text-ink/60 font-semibold uppercase tracking-wider">{item.label}</div>
          </div>
        ))}
      </div>
      <div className="w-[260px] h-[1px] bg-burgundy/20 my-4"></div>
      {finished ? (
        <p className="bengali-serif text-[18px] text-burgundy font-semibold italic">বিয়ে অনুষ্ঠান আজ!</p>
      ) : null}
    </section>
  );
}
