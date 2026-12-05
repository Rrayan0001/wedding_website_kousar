export type EventKind = "haldi" | "nikah" | "valima";

export type WeddingEvent = {
  kind: EventKind;
  title: string;
  side: "left" | "right";
  datetime: string;
  datetimeSuffix?: string;
  venueName: string;
  venueAddress: string[];
  mapUrl: string;
};

export const wedding = {
  bride: {
    firstName: "Kousar",
    fullName: "Kousar Fatima",
    degree: "M.Com",
    paternalGrand: "Paternal Grand D/o. Late Altaf A.R Anwar Ali Khan Saheb",
    maternalGrand: "Maternal Grand D/o. Late A. Abdul Khuddus Saheb, Srinivasapur",
  },
  groom: {
    firstName: "Aleem",
    fullName: "Aleem Khan",
    degree: "B.Com",
    father: "S/o. Janab Naveedulla Khan",
    fatherBusiness: "BRN Traders APMC Yard, Bangarpet",
    paternalGrand: "Paternal Grand S/o. Late Basheer Khan Saheb, Margal",
    maternalGrand: "Maternal Grand S/o. Late Noorulla Khan Saheb, Margal",
  },
  hosts: {
    names: "Mrs. & Mr. A. Zafarulla Khan @ Naushad",
    detail: "Retired Sericulture Inspector, Mahalakshmi Layout, Kolar.",
  },
  invitationRequest: [
    "Request the pleasure of your presence with family on the",
    "auspicious occasion of the Wedding Ceremony",
    "of our daughter",
  ],
  withLabel: "With",
  monogram: "KA",
  bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahTranslation: "In the name of Allah, the most beneficent and the most merciful",
  inShaAllah: "In Sha Allah",
  dateISO: "2026-12-24T19:30:00+05:30",
  cardDates: "24 . 12 . 2026 • 27 . 12 . 2026",
  mainDate: "Thursday, 24th December 2026",
  mainTimePlace: "7:30 PM • CMA Royal, Bengaluru",
  valimaDate: "Valima • Sunday, 27th December 2026",
  closingMessage:
    "With the grace of Almighty Allah and the blessings of our families, we await your gracious presence to share in our joy.",
  presentationNote: "Please avoid presentations",
  compliments: {
    label: "With best compliments from",
    names: ["MD Zabi ur Rahman Khan @ Zeeshan", "A S Saifulla (G A Travels)"],
    closing: "Relatives & Friends",
  },
  musicPath: "/assets/music.mp3",
  maxPetals: 20,
  introDustCount: 14,
  events: [
    {
      kind: "nikah",
      title: "NIKAH",
      side: "right",
      datetime: "Thursday, 24th December 2026",
      datetimeSuffix: "Nikah at 7:30 PM • Dinner after Nikah",
      venueName: "CMA Royal",
      venueAddress: [
        "#72/1, Thanisandra Main Road,",
        "Near Elements Mall, Bengaluru – 560 077",
      ],
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=CMA+Royal+Thanisandra+Main+Road+Bengaluru",
    },
    {
      kind: "valima",
      title: "VALIMA",
      side: "left",
      datetime: "Sunday, 27th December 2026",
      datetimeSuffix: "Dinner, 8:00 PM onwards",
      venueName: "Syed's Convention Hall",
      venueAddress: [
        "Beside Old Petrol Bunk, Kolar Main Road,",
        "Bangarpet – 563114",
      ],
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Syed%27s+Convention+Hall+Kolar+Main+Road+Bangarpet",
    },
  ] satisfies WeddingEvent[],
} as const;
