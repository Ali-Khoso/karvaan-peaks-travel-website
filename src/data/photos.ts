export interface PhotoInfo {
  src: string;
  alt: string;
  credit: string;
  licence: string;
  source: string;
  /** CSS object-position */
  focus?: string;
}

const pexels = (id: number) => `https://www.pexels.com/photo/${id}/`;
const PEXELS = "Pexels Licence";
const UNSPLASH = "Unsplash Licence";

// To change a photo, replace the file in public/images and update its line here.
const source = {
  hero: { src: "/images/hero.jpg", alt: "The jagged Passu Cones under a clear teal sky", credit: "Raj Kumar Lohana", licence: PEXELS, source: pexels(8835247) },
  hunza: { src: "/images/hunza.jpg", alt: "Autumn orchards and houses in the Hunza Valley", credit: "Asad Ali Bahadar", licence: PEXELS, source: pexels(35171324) },
  gilgit: { src: "/images/gilgit.jpg", alt: "The Gilgit River below bare brown mountains", credit: "Ammad Rasool", licence: PEXELS, source: pexels(10214815) },
  road: { src: "/images/road.jpg", alt: "A painted truck on the Karakoram Highway", credit: "Taha Abbas", licence: PEXELS, source: pexels(40128774), focus: "center 72%" },
  passu: { src: "/images/passu.jpg", alt: "Welcome to Pasu written in stones on a hillside, with the Passu Cones behind", credit: "Hamza Gulzar", licence: PEXELS, source: pexels(4072939) },
  khunjerab: { src: "/images/khunjerab.jpg", alt: "Snow and low white peaks at the Khunjerab Pass", credit: "Ero Sanza", licence: PEXELS, source: pexels(29890322) },
  attabad: { src: "/images/attabad.jpg", alt: "Wooden boats at the jetties on turquoise Attabad Lake", credit: "Wasif Mehmood", licence: PEXELS, source: pexels(15573399) },
  fairy: { src: "/images/fairy.jpg", alt: "Sunrise on the snow of Nanga Parbat", credit: "Maaz Kalia", licence: PEXELS, source: pexels(29401243) },
  camp: { src: "/images/camp.jpg", alt: "Tents below a glacier and a snow peak near Hopper in Nagar", credit: "The Hunzai Lad", licence: UNSPLASH, source: "https://unsplash.com/photos/snow-capped-mountain-peak-with-a-glacier-and-a-camping-site-K2Bz87ZjV0Y", focus: "center 85%" },
  deosai: { src: "/images/deosai.jpg", alt: "Green plains and wide clouds in the high country near Skardu", credit: "Neha Siraj Khan", licence: PEXELS, source: pexels(27948633) },
  skardu: { src: "/images/skardu.jpg", alt: "Sand dunes with snowy mountains behind them in Skardu", credit: "Wasif Mehmood", licence: PEXELS, source: pexels(19442073) },
  rakaposhi: { src: "/images/rakaposhi.jpg", alt: "Rakaposhi white above dark ridges and a green valley", credit: "Adnan Temurbarcha", licence: PEXELS, source: pexels(12346937), focus: "center 60%" },
  phander: { src: "/images/phander.jpg", alt: "Poplars reflected in the still water of Phander Lake", credit: "mhtoori", licence: PEXELS, source: pexels(681687) },
  k2: { src: "/images/k2.jpg", alt: "K2 under a blue sky", credit: "Daniel Born", licence: UNSPLASH, source: "https://unsplash.com/photos/snow-covered-mountain-under-blue-sky-during-daytime-gpvzeM0Kmgw" },
  baltoro: { src: "/images/baltoro.jpg", alt: "Two porters resting with their loads above the Baltoro Glacier", credit: "Daniel Born", licence: UNSPLASH, source: "https://unsplash.com/photos/man-in-green-jacket-and-black-backpack-standing-on-rocky-ground-looking-at-snow-covered-mountain-6XS0j1ledgg", focus: "60% 70%" },
  people: { src: "/images/people.jpg", alt: "A traveller with arms outstretched above the Hunza Valley", credit: "Asad Ali Bahadar", licence: PEXELS, source: pexels(35170643) },
} satisfies Record<string, PhotoInfo>;

export type PhotoKey = keyof typeof source;
export const photos: Record<PhotoKey, PhotoInfo> = source;
