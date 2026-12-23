/**
 * Site content for Robin JoLeady.
 *
 * Update tracks, photographs, show dates, and booking contact here.
 * Leave `shows` empty until real dates are confirmed.
 * Leave booking email and phone null until those details are confirmed.
 */

import { assetUrl } from "../lib/asset.ts";

export type NavItem = {
  id: string;
  label: string;
};

export const nav = [
  { id: "bio", label: "Bio & Awards" },
  { id: "music", label: "Music" },
  { id: "photos", label: "Photos" },
  { id: "shows", label: "Shows" },
  { id: "booking", label: "Booking" },
] as const satisfies readonly NavItem[];

export const artist = {
  name: "Robin JoLeady",
  first: "Robin",
  last: "JoLeady",
  subtitle: "Rocky Mountain Country Singer-Songwriter",
  kicker: "Multi-award winning",
  heroLine: "Dynamic country vocals inspired by life in the Rocky Mountains.",
  bio: "Multi-award winning singer-songwriter Robin JoLeady delivers dynamic country vocals inspired by life in the Rocky Mountains. Robin has opened for country greats including John Anderson, Sawyer Brown, and many more. She has also performed numerous times at Nissi\u2019s with Mark Cormican and the Starwood John Denver Tribute Band. While she\u2019s earned her own spotlight from the Rockies to the grandstands, it doesn\u2019t hurt that a flair for a great country melody runs in the family\u2014just ask her cousin, Vince Gill.",
};

export const highlights = [
  "Opened for John Anderson & Sawyer Brown",
  "Frequent performer at Nissi\u2019s with Mark Cormican & the Starwood John Denver Tribute Band",
  "Multi-award winning Rocky Mountain vocalist",
] as const;

export type Track = {
  id: string;
  title: string;
  src: string;
  /** Master duration in seconds, used before the file's metadata loads. */
  duration: number;
};

export const tracks: Track[] = [
  {
    id: "crazy",
    title: "Crazy",
    src: assetUrl("music/track-1.mp3"),
    duration: 177.502041,
  },
  {
    id: "walkin-after-midnight",
    title: "Walkin' After Midnight",
    src: assetUrl("music/track-2.mp3"),
    duration: 279.588571,
  },
];

export type Photo = {
  id: string;
  src: string;
  width: number;
  height: number;
  /** Description for assistive tech and the lightbox. */
  caption: string;
  objectPosition: string;
  /** Shown in the Photos gallery. Hero and bio photographs can stay out of that grid. */
  gallery: boolean;
};

export const photos: Photo[] = [
  {
    id: "doorway",
    src: assetUrl("photos/07-doorway-full-length.jpg"),
    width: 1800,
    height: 2700,
    caption:
      "Robin JoLeady in a rustic wooden doorway, with a cream hat, concho belt, turquoise pendant, and brown boots.",
    objectPosition: "center center",
    gallery: true,
  },
  {
    id: "courtyard",
    src: assetUrl("photos/01-adobe-courtyard-twilight.jpg"),
    width: 2400,
    height: 1600,
    caption:
      "Adobe courtyard at twilight, with a crescent moon, timber balcony, and longhorn skull.",
    objectPosition: "center 30%",
    gallery: false,
  },
  {
    id: "skull",
    src: assetUrl("photos/06-skull-adobe-wall.jpg"),
    width: 2400,
    height: 1600,
    caption: "A white cattle skull mounted on a sun-baked adobe wall.",
    objectPosition: "center 46%",
    gallery: false,
  },
  {
    id: "looking",
    src: assetUrl("photos/03-portrait-hat-looking-left.jpg"),
    width: 2000,
    height: 1334,
    caption:
      "Robin JoLeady looking aside in a cream cowboy hat and turquoise necklace, framed by a timber beam.",
    objectPosition: "40% 34%",
    gallery: true,
  },
  {
    id: "glance",
    src: assetUrl("photos/04-portrait-hat-glance.jpg"),
    width: 2000,
    height: 1334,
    caption:
      "Robin JoLeady glancing sideways in a cowboy hat and turquoise jewelry, framed by a timber beam.",
    objectPosition: "44% 34%",
    gallery: true,
  },
  {
    id: "smiling",
    src: assetUrl("photos/05-portrait-hat-smiling.jpg"),
    width: 2000,
    height: 1334,
    caption:
      "Robin JoLeady smiling in a cowboy hat and turquoise jewelry, framed by a timber beam.",
    objectPosition: "48% 32%",
    gallery: true,
  },
  {
    id: "awards",
    src: assetUrl("photos/02-robin-with-awards.jpg"),
    width: 2000,
    height: 1948,
    caption:
      "Robin JoLeady seated with Colorado and North America Country Music Association awards beneath a brick arch.",
    objectPosition: "center center",
    gallery: false,
  },
  {
    id: "ledge",
    src: assetUrl("photos/08-adobe-ledge-hat-down.jpg"),
    width: 2200,
    height: 1466,
    caption:
      "Robin JoLeady seated on an adobe ledge, holding her cowboy hat brim down, in turquoise and brown boots.",
    objectPosition: "76% 42%",
    gallery: true,
  },
];

const galleryOrder = ["doorway", "ledge", "looking", "glance", "smiling"];

export const galleryPhotos = galleryOrder.flatMap((id) => {
  const photo = photos.find((item) => item.id === id && item.gallery);
  return photo ? [photo] : [];
});

export type ShowDate = {
  /** What visitors should read, for example "June 12, 2026". */
  date: string;
  venue: string;
  location: string;
  details?: string;
};

/** Confirmed dates only. An empty list renders the announcement. */
export const shows: ShowDate[] = [];

export const showsAnnouncement = {
  title: "Upcoming Shows",
  lead: "New dates across Colorado and the Rocky Mountains will be announced here soon.",
  prompt: "Interested in bringing Robin to your venue or event?",
  action: "Reach out below.",
};

export const bookingOverview =
  "Concert halls, festivals, fairs and grandstands, private events, and tribute nights.";

export const offerings = [
  {
    title: "Concert halls",
    detail: "Seated rooms and listening stages.",
  },
  {
    title: "Festivals",
    detail: "Festival bills and outdoor stages.",
  },
  {
    title: "Fairs & grandstands",
    detail: "Fairgrounds, grandstands, and open-air dates.",
  },
  {
    title: "Private events",
    detail: "Private gatherings that call for a live country set.",
  },
  {
    title: "Tribute nights",
    detail: "Shared bills, including the John Denver nights at Nissi\u2019s.",
  },
] as const;

/** Set email and phone when booking contact details are confirmed. */
export const bookingContact: {
  email: string | null;
  phone: string | null;
} = {
  email: null,
  phone: null,
};

export const bookingNotice =
  "Direct booking contact details are being finalized and will be posted here shortly.";
