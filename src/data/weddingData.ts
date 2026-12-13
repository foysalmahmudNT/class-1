/**
 * Bengali wedding invitation content.
 *
 * NOTE: The exact Bengali wording and date/time below are representative
 * authentic wedding-invitation copy reconstructed in the nimontron style.
 * If your reference video uses different wording, names, date or time,
 * update the strings here (and `WEDDING_DATE` for the countdown) to match.
 */

export const WEDDING_DATE = "2027-01-10T19:00:00+06:00"; // 10 Jan 2027, 7:00 PM (BDT +06:00)
export const WEDDING_DATE_READABLE = "১০ জানুয়ারি, ২০২৭";
export const WEDDING_TIME_READABLE = "সন্ধ্যা ৭টা";

export const WEDDING = {
  couple: {
    bride: "রহিমা",
    groom: "রহিম",
    together: "রহিম ও রহিমা",
  },
  // Top caption on the opening envelope
  envelopeCaption: "খোলুন আমন্ত্রণপত্র",
  // Names on the envelope
  envelopeNames: "রহিম ও রহিমা",
  // Text under the wax seal on the envelope
  sealLine: "মিলন ও মমতা",

  // Main announcement heading
  announcementHeadline: "আপনাকে সাদরে আমন্ত্রিত করছি",
  announcementSubhead: "রহিম ও রহিমার বিবাহ অনুষ্ঠান",
  announcementMeta: {
    date: WEDDING_DATE_READABLE,
    time: WEDDING_TIME_READABLE,
    venue: "বঞ্জু ভ-barat হলে, গুলশান-২, ঢাকা",
  },

  // Tall elegant invitation card body (Bengali)
  invitationBody: [
    "প্রিয় অতিথি,",
    "আপনার সান্নিধ্যের সপক্ষে আমরা উল্লাসিত।",
    "রহিম ও রহিমার বিবাহ অনুষ্ঠানে আপনাকে সাদরে আমন্ত্রণ জানাই।",
    "",
    "তারিখঃ ১০ জানুয়ারি, ২০২৭",
    "সময়ঃ সন্ধ্যা ৭টা",
    "স্থলঃ বঞ্জু ভ-barat হলে, গুলশান-২, ঢাকা",
    "",
    "আসুন, এই স্মরণীয় দিনটিকে আমাদের সাথে উদযাপন করুন।",
    "শুভকামনাসহ,",
    "রহিম ও রহিমার পরিবার",
  ],

  // Countdown labels (Bengali)
  countdown: {
    days: "দিন",
    hours: "ঘণ্টা",
    minutes: "মিনিট",
    seconds: "সেকেন্ড",
  },
  countdownLabel: "বিয়ে পর্যন্ত বাকি সময়",

  // Location section
  locationHeadline: "অনুষ্ঠানের স্থান",
  locationSubhead: "এসেই অংশ নিন আমাদের সংবর্ধনায়",
  venueName: "বঞ্জু ভ-barat হল",
  venueAddress: "গুলশান-২, ঢাকা-১২১২, বাংলাদেশ",
  mapCta: "গুগল ম্যাপে দেখুন",

  // RSVP section
  rsvpHeadline: "আরএসভিপি",
  rsvpSubhead: "আপনি আসছেন কি জানিয়ে দিন",
  nameLabel: "নাম",
  namePlaceholder: "আপনার নাম লিখুন",
  attendanceLabel: "আসছেন কি?",
  attendanceYes: "হ্যাঁ, আসছি",
  attendanceNo: "না, আসছি না",
  submitBtn: "পাঠান",
  submitting: "পাঠাচ্ছি...",
  thankYou: "ধন্যবাদ!",
  thankYouSub: "আপনার উত্তর পেয়েছি। আপনার সাথে শুভেচ্ছা পাবো।",

  // Event / announcement CTA
  eventHeadline: "বিয়ের অনুষ্ঠান",
  eventSubhead: "অনুরাগপূর্ণ সান্নিধ্য চাইলাম",
  eventCta: "অনুষ্ঠানের বিবরণ",

  // Postbox
  postboxHeadline: "শুভেচ্ছা পাঠান",
  postboxSubhead: "লাল ডাকপetzten আপনার শুভকামনা জমা দিন",

  // Closing
  closingHeadline: "শুভকামনা",
  closingSubhead: "একটি নতুন যাত্রার শুরু",
  closingLine: "রহিম ও রহিমার সাথে আপনার শুভেচ্ছা নিয়ে যাত্রা শুরু করছি।",
};
