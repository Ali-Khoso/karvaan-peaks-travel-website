import type { PhotoKey } from "./photos";

export interface Stop { name: string; alt: number }
export interface Day { days: string; title: string; text: string }
export interface Trip {
  slug: string;
  name: string;
  region: string;
  line: string;
  intro: string;
  days: number;
  level: "Easy" | "Moderate" | "Hard";
  levelNote: string;
  /** 1 = January */
  months: number[];
  group: number;
  /** Sample price in PKR per person, from Islamabad */
  price: number;
  photo: PhotoKey;
  second: PhotoKey;
  /** Altitudes are approximate, in metres */
  stops: Stop[];
  plan: Day[];
  included: string[];
  notIncluded: string[];
  know: string;
}

const INCLUDED = ["Transport from Islamabad and back", "Rooms or tents on a twin-share basis", "Breakfast and dinner every day", "A local guide for the whole trip"];
const NOT_INCLUDED = ["Lunches on road days", "Travel insurance", "Tips and personal shopping"];

export const trips: Trip[] = [
  {
    slug: "hunza-khunjerab",
    name: "Hunza and the Khunjerab road",
    region: "Hunza and Gojal",
    line: "Forts, orchards and the highway to the Chinese border.",
    intro: "Three nights in Karimabad, three beside the Passu Cones, and one long day up to the Khunjerab Pass. You sleep in the valley and visit the height, which is the kind way to do it.",
    days: 9, level: "Easy", levelNote: "Short walks. Long road days at each end.",
    months: [4, 5, 6, 7, 8, 9, 10], group: 12, price: 145000,
    photo: "hunza", second: "attabad",
    stops: [{ name: "Islamabad", alt: 540 }, { name: "Chilas", alt: 1265 }, { name: "Karimabad", alt: 2500 }, { name: "Passu", alt: 2400 }, { name: "Khunjerab", alt: 4693 }],
    plan: [
      { days: "Days 1 to 2", title: "The road north", text: "Leave Islamabad early, break the drive overnight near Chilas, and reach Karimabad on the second evening." },
      { days: "Days 3 to 4", title: "Karimabad on foot", text: "Baltit Fort in the morning, Altit and its garden in the afternoon. The next day is for orchard paths and a slow sunset over Rakaposhi." },
      { days: "Day 5", title: "Attabad to Passu", text: "Cross by the tunnels beside Attabad Lake, stop for a boat if you want one, and sleep in Passu." },
      { days: "Day 6", title: "Khunjerab Pass", text: "Drive to 4,693 m, walk a little, and come straight back down to Passu." },
      { days: "Day 7", title: "Passu and Borith", text: "A half-day walk by Borith Lake with the glacier in view, then an easy evening." },
      { days: "Days 8 to 9", title: "Back to Islamabad", text: "The same road in the other light, with a night on the way." },
    ],
    included: INCLUDED, notIncluded: NOT_INCLUDED,
    know: "The pass normally closes to traffic in winter, and late snow can shut it in April. If it is closed we spend the day in upper Gojal.",
  },
  {
    slug: "fairy-meadows",
    name: "Fairy Meadows",
    region: "Nanga Parbat",
    line: "A pine meadow facing the north side of Nanga Parbat.",
    intro: "A jeep track, then a forest path, then the whole Raikot face in front of your tent. Two full days at the meadow leave room for the walk to Beyal Camp and the viewpoint above it.",
    days: 6, level: "Moderate", levelNote: "Two to three hours uphill to the meadow, then day walks.",
    months: [6, 7, 8, 9], group: 10, price: 98000,
    photo: "fairy", second: "camp",
    stops: [{ name: "Chilas", alt: 1265 }, { name: "Raikot Bridge", alt: 1300 }, { name: "Fairy Meadows", alt: 3300 }, { name: "Beyal Camp", alt: 3500 }, { name: "Viewpoint", alt: 3667 }],
    plan: [
      { days: "Day 1", title: "Islamabad to Chilas", text: "A full road day beside the Indus." },
      { days: "Day 2", title: "Jeep, then walk", text: "Change to a local jeep at Raikot Bridge. From the end of the track it is a steady climb through pine forest to the meadow." },
      { days: "Day 3", title: "Beyal Camp", text: "Walk about two hours to Beyal, then up to the viewpoint for the glacier and the face." },
      { days: "Day 4", title: "A day with no plan", text: "Rest, or set out early with the guide towards base camp if the trail is clear." },
      { days: "Day 5", title: "Down to the river", text: "Walk out, take the jeep back to the bridge and sleep in Chilas." },
      { days: "Day 6", title: "Back to Islamabad", text: "The last road day." },
    ],
    included: [...INCLUDED, "Local jeep to and from the trailhead"], notIncluded: [...NOT_INCLUDED, "Porters for personal bags"],
    know: "The jeep track is narrow and exposed. Only local drivers use it, and it can close after heavy rain.",
  },
  {
    slug: "skardu-deosai",
    name: "Skardu and the Deosai Plains",
    region: "Baltistan",
    line: "Cold desert, a fort town and a plateau above 4,000 metres.",
    intro: "Skardu has sand dunes with snow behind them. Shigar has a restored fort and apricot trees. Above both is Deosai, open only for the short summer, where the lake at Sheosar sits at about 4,250 m.",
    days: 8, level: "Easy", levelNote: "Little walking, but one cold night at altitude.",
    months: [7, 8, 9], group: 12, price: 168000,
    photo: "deosai", second: "skardu",
    stops: [{ name: "Skardu", alt: 2230 }, { name: "Shigar", alt: 2260 }, { name: "Satpara", alt: 2640 }, { name: "Deosai camp", alt: 4000 }, { name: "Sheosar Lake", alt: 4250 }],
    plan: [
      { days: "Day 1", title: "To Skardu", text: "Fly from Islamabad when the weather allows. If the flight is cancelled we go by road and shorten the stay in Shigar." },
      { days: "Days 2 to 3", title: "Skardu and Shigar", text: "The dunes, the bazaar and the old fort at Shigar, with two easy days for your body to adjust." },
      { days: "Day 4", title: "Up to Deosai", text: "Past Satpara Lake and onto the plateau. Camp by the water, and bring every layer you own." },
      { days: "Day 5", title: "Sheosar Lake", text: "Cross the plains to the lake. Himalayan brown bears live here, so we watch from the vehicle and keep our distance." },
      { days: "Days 6 to 7", title: "Back down to Skardu", text: "A warm bed, a slow morning, and a walk up to Kharpocho Fort." },
      { days: "Day 8", title: "Return to Islamabad", text: "By air if the sky is clear." },
    ],
    included: [...INCLUDED, "Tents and sleeping mats on Deosai"], notIncluded: [...NOT_INCLUDED, "Islamabad to Skardu flights"],
    know: "Snow covers the plateau from about November to May. We plan this trip for July to September only.",
  },
  {
    slug: "rakaposhi-base-camp",
    name: "Rakaposhi Base Camp",
    region: "Nagar",
    line: "A short trek to a high meadow beside the Minapin Glacier.",
    intro: "This is the one for a first trek. You walk from the last village through shepherds' pasture to a ridge, and the glacier appears all at once on the other side.",
    days: 8, level: "Moderate", levelNote: "Three walking days, four to five hours each.",
    months: [6, 7, 8, 9], group: 10, price: 118000,
    photo: "rakaposhi", second: "camp",
    stops: [{ name: "Gilgit", alt: 1500 }, { name: "Minapin", alt: 2000 }, { name: "Hapakun", alt: 2800 }, { name: "Taghafari", alt: 3500 }],
    plan: [
      { days: "Days 1 to 2", title: "Islamabad to Minapin", text: "Two road days with a night near Chilas. Sleep in the village among the orchards." },
      { days: "Day 3", title: "Walk to Hapakun", text: "Four to five hours, following a stream through juniper and pasture." },
      { days: "Day 4", title: "Over the ridge to Taghafari", text: "Three to four steeper hours. Camp in the meadow with Rakaposhi and Diran above." },
      { days: "Day 5", title: "A day at base camp", text: "Walk the edge of the glacier with the guide, or stay in camp and look at it." },
      { days: "Day 6", title: "Down to Minapin", text: "One long descent and a proper dinner." },
      { days: "Days 7 to 8", title: "Back to Islamabad", text: "Two road days with a night on the way." },
    ],
    included: [...INCLUDED, "Tents, cook and shared porters on the trek"], notIncluded: NOT_INCLUDED,
    know: "Snow can stay on the ridge into June. We carry a spare day's food in case we need to wait.",
  },
  {
    slug: "phander-chitral",
    name: "The Shandur road to Chitral",
    region: "Ghizer and Chitral",
    line: "West over the Shandur Pass, from green rivers to the Kalash valleys.",
    intro: "Most people drive north from Gilgit. This trip turns west. The road follows the river to Phander, climbs over the Shandur Pass and comes down into Chitral.",
    days: 9, level: "Moderate", levelNote: "Easy walks, rough roads and long drives.",
    months: [6, 7, 8, 9], group: 8, price: 158000,
    photo: "phander", second: "road",
    stops: [{ name: "Gilgit", alt: 1500 }, { name: "Phander", alt: 2900 }, { name: "Shandur", alt: 3720 }, { name: "Mastuj", alt: 2360 }, { name: "Chitral", alt: 1490 }],
    plan: [
      { days: "Days 1 to 2", title: "Islamabad to Gilgit", text: "The Karakoram Highway, with a night near Chilas." },
      { days: "Day 3", title: "Up the river to Phander", text: "About six hours by road, with stops wherever the water changes colour." },
      { days: "Day 4", title: "Phander", text: "A full day by the lake. Walk, fish or do neither." },
      { days: "Day 5", title: "Over the Shandur Pass", text: "Lunch near the polo ground, then down to Mastuj." },
      { days: "Day 6", title: "Mastuj to Chitral", text: "A slow road through walnut and apricot villages." },
      { days: "Days 7 to 8", title: "The Kalash valleys", text: "Two nights in Bumburet with a family guesthouse. Your guide will explain when a camera is welcome and when it is not." },
      { days: "Day 9", title: "Back to Islamabad", text: "An early start and a long day through the Lowari Tunnel." },
    ],
    included: INCLUDED, notIncluded: NOT_INCLUDED,
    know: "Snow usually closes the Shandur road from about November to May.",
  },
  {
    slug: "k2-base-camp",
    name: "K2 Base Camp",
    region: "Baltoro Glacier",
    line: "Up the Baltoro to Concordia and the foot of the second-highest mountain.",
    intro: "Three weeks, most of it on foot and much of it on ice. Concordia is where the great glaciers meet, and K2 stands at the end of one of them. Come for this only if you have trekked at altitude before.",
    days: 21, level: "Hard", levelNote: "Two weeks of walking, up to about 5,050 m.",
    months: [6, 7, 8], group: 8, price: 485000,
    photo: "k2", second: "baltoro",
    stops: [{ name: "Skardu", alt: 2230 }, { name: "Askole", alt: 3000 }, { name: "Paiju", alt: 3420 }, { name: "Urdukas", alt: 3900 }, { name: "Goro II", alt: 4295 }, { name: "Concordia", alt: 4600 }, { name: "K2 Base Camp", alt: 5050 }],
    plan: [
      { days: "Days 1 to 3", title: "Islamabad and Skardu", text: "Briefing, gear check and the flight or drive to Skardu." },
      { days: "Day 4", title: "Jeep to Askole", text: "The last village on the road." },
      { days: "Days 5 to 7", title: "Askole to Paiju", text: "Two walking days beside the Braldu, then a rest day under the trees." },
      { days: "Days 8 to 11", title: "Onto the Baltoro", text: "Khoburtse, Urdukas and Goro II, with the Trango Towers across the ice and a short day to adjust." },
      { days: "Days 12 to 14", title: "Concordia and K2 Base Camp", text: "Three nights at Concordia. One day goes to base camp and back, and one is kept for weather." },
      { days: "Days 15 to 18", title: "Walk out", text: "Back down the glacier to Askole in four days." },
      { days: "Days 19 to 21", title: "Skardu to Islamabad", text: "A jeep, a hot shower, and a spare day in case flights are cancelled." },
    ],
    included: [...INCLUDED, "Full camp crew, meals and porters on the trek", "Trek permits"], notIncluded: ["Islamabad to Skardu flights", "Travel and evacuation insurance (required)", "Tips and personal gear"],
    know: "We ask for a doctor's note and proof of evacuation cover before we confirm a place.",
  },
];

export const getTrip = (slug: string) => trips.find((t) => t.slug === slug);
export const topAlt = (t: Trip) => Math.max(...t.stops.map((s) => s.alt));
export const metres = (n: number) => `${n.toLocaleString("en-US")} m`;
export const rupees = (n: number) => `PKR ${n.toLocaleString("en-US")}`;
