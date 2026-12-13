import { useRef, useState, type FormEvent } from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { WEDDING } from "../../data/weddingData";

export default function RSVPSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const msgRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<"yes" | "no" | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useScrollReveal(containerRef, { from: "bottom", duration: 0.9 });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("দয়া করে আপনার নাম লিখুন।");
      return;
    }
    if (!attendance) {
      setError("দয়া করে একটি অপション বেছে নিন।");
      return;
    }
    setSubmitted(true);
    // Frontend-only demo — no backend configured. In production, POST to your RSVP endpoint here.
    console.log("RSVP submitted:", { name, attendance, at: new Date().toISOString() });
  };

  return (
    <section className="section" id="rsvp" ref={containerRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, textAlign: "center" }}>
      <div className="enter-from-bottom" style={{ opacity: 0 }}>
        <p className="section-label tracking-widest">আরএসভিপি</p>
        <h2 className="bengali-serif text-[28px] md:text-[36px] text-burgundy font-bold italic mb-2">{WEDDING.rsvpHeadline}</h2>
        <p className="bengali-sans text-[15px] md:text-[17px] text-ink/75">{WEDDING.rsvpSubhead}</p>
      </div>

      {submitted ? (
        <div ref={msgRef} className="enter-from-bottom p-8 md:p-12 rounded-[24px] bg-burgundy text-white text-center shadow-[0_20px_40px_rgba(122,31,43,0.3)]" style={{ opacity: 0 }}>
          <div className="text-[44px] mb-3">💌</div>
          <h3 className="bengali-serif text-[26px] md:text-[32px] font-bold mb-2">{WEDDING.thankYou}</h3>
          <p className="bengali-sans text-[14px] md:text-[16px] text-white/90">{WEDDING.thankYouSub}</p>
          <p className="mt-4 text-[13px] text-white/70">{name} — {attendance === "yes" ? WEDDING.attendanceYes : WEDDING.attendanceNo}</p>
        </div>
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} className="w-full max-w-[300px] px-4 flex flex-col gap-4">
          <div className="flex flex-col items-start gap-2">
            <label className="bengali-sans text-[13px] md:text-[14px] text-ink font-semibold">{WEDDING.nameLabel}</label>
            <input
              className="w-full px-4 py-3 rounded-full border-2 border-[#efe5d2] bg-white/80 text-ink focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/30 transition-all text-sm md:text-base"
              placeholder={WEDDING.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="flex flex-col items-start gap-2">
            <label className="bengali-sans text-[13px] md:text-[14px] text-ink font-semibold">{WEDDING.attendanceLabel}</label>
            <div className="flex gap-3 items-center">
              <label className="flex items-center gap-2 cursor-pointer select-none group">
                <input
                  type="radio"
                  name="attendance"
                  value="yes"
                  checked={attendance === "yes"}
                  onChange={() => setAttendance("yes")}
                  className="accent-burgundy w-4 h-4"
                />
                <span className="bengali-sans text-sm md:text-base text-ink/80 group-hover:text-burgundy transition-colors">{WEDDING.attendanceYes}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer select-none group">
                <input
                  type="radio"
                  name="attendance"
                  value="no"
                  checked={attendance === "no"}
                  onChange={() => setAttendance("no")}
                  className="accent-burgundy w-4 h-4"
                />
                <span className="bengali-sans text-sm md:text-base text-ink/80 group-hover:text-burgundy transition-colors">{WEDDING.attendanceNo}</span>
              </label>
            </div>
          </div>
          {error && (
            <p className="text-[12px] md:text-[13px] text-red-700 font-medium">{error}</p>
          )}
          <button
            type="submit"
            className="btn-primary w-full py-4 text-sm md:text-base"
          >
            {submitted ? WEDDING.submitting : WEDDING.submitBtn}
          </button>
          <p className="text-[11px] md:text-[12px] text-ink/40 font-sans mt-2">
            {/* eslint-disable-next-line no-console */}
            ফ্রন্টএন্ড ডেমো — ডাটাবেসে সংরক্ষিত হচ্ছে না। ব্যাকএন্ড সংযুক্ত করে ব্যবহার করুন।
          </p>
        </form>
      )}
    </section>
  );
}
