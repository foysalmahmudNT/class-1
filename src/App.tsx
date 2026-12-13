import { useState, useEffect, useRef } from "react";
import EnvelopeSection from "./components/sections/EnvelopeSection";
import OpeningTransitionSection from "./components/sections/OpeningTransitionSection";
import CoupleIntroSection from "./components/sections/CoupleIntroSection";
import HeadingSection from "./components/sections/HeadingSection";
import NamesSection from "./components/sections/NamesSection";
import HeartAnimationSection from "./components/sections/HeartAnimationSection";
import InvitationCardSection from "./components/sections/InvitationCardSection";
import CoupleScenesSection from "./components/sections/CoupleScenesSection";
import CountdownSection from "./components/sections/CountdownSection";
import LocationSection from "./components/sections/LocationSection";
import EventSection from "./components/sections/EventSection";
import PostboxSection from "./components/sections/PostboxSection";
import RSVPSection from "./components/sections/RSVPSection";
import BicycleSection from "./components/sections/BicycleSection";

/**
 * App — Bengali wedding invitation single page.
 *
 * Layout: portrait-oriented invitation card centered vertically.
 * - Mobile: full-width, sections fill the viewport.
 * - Desktop: a fixed-width centered portrait column (max ~430px) so the
 *   invitation composition is preserved rather than stretched.
 *
 * All animations are GSAP + ScrollTrigger, triggered on scroll — nothing
 * runs all at once on load.
 */
export default function App() {
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Optional ambient music placeholder. No audio file is bundled (per instructions
  // to avoid random internet assets). Toggle demonstrates a working sound control.
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }
    if (soundOn) {
      audioRef.current.play().catch(() => {
        // Autoplay blocked by browser until user interacts — expected.
      });
    } else {
      audioRef.current.pause();
    }
    return () => {
      audioRef.current?.pause();
    };
  }, [soundOn]);

  return (
    <div className="min-h-screen bg-parchment text-ink font-sans selection:bg-burgundy selection:text-white">
      {/* Top bar: language/sound controls (nimontron-style header) */}
      <header className="w-full px-4 md:px-6 py-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-full border border-[#efe5d2] bg-white/70 flex items-center justify-center text-burgundy text-[11px] font-bold hover:bg-burgundy hover:text-white transition-colors">
            বাংলা
          </button>
          <button className="w-8 h-8 rounded-full border border-[#efe5d2] bg-white/70 flex items-center justify-center text-ink text-[11px] font-bold hover:bg-burgundy hover:text-white transition-colors">
            EN
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold border transition-colors ${
              soundOn
                ? "bg-burgundy text-white border-burgundy"
                : "bg-white/70 border-[#efe5d2] text-ink/70"
            }`}
            onClick={() => setSoundOn((s) => !s)}
            title={soundOn ? "সংগীত বন্ধ করুন" : "সংগীত চালু করুন"}
          >
            {soundOn ? "🔊" : "🔇"}
          </button>
        </div>
      </header>

      <main ref={scrollRef} className="flex flex-col items-center">
        {/* Portrait invitation container — centered on desktop */}
        <div
          className="w-full max-w-[430px] px-4 md:px-0"
          style={{
            // On desktop, center the portrait card; on mobile it spans full width.
            minHeight: "100dvh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* 1. Opening wedding invitation / envelope card */}
          <EnvelopeSection />
          {/* 2. Decorative opening transition */}
          <OpeningTransitionSection />
          {/* 3. Animated bride and groom illustrations */}
          <CoupleIntroSection />
          {/* 4. Main wedding announcement heading (Bengali) */}
          <HeadingSection />
          {/* 5. Couple names and wedding information */}
          <NamesSection />
          {/* 6. Romantic heart-drawing animation */}
          <HeartAnimationSection />
          {/* 7. Tall elegant invitation card */}
          <InvitationCardSection />
          {/* 8. Additional illustrated couple scenes */}
          <CoupleScenesSection />
          {/* 9. Countdown */}
          <CountdownSection />
          {/* 10. Wedding location */}
          <LocationSection />
          {/* 11. Wedding announcement + CTA */}
          <EventSection />
          {/* 12. Postal letter / red postbox */}
          <PostboxSection />
          {/* 13. RSVP form */}
          <RSVPSection />
          {/* 14. (feedback inside RSVP) */}
          {/* 15. Final bicycle scene + closing message */}
          <BicycleSection />

          <div className="h-24 md:h-32"></div>
        </div>
      </main>
    </div>
  );
}
