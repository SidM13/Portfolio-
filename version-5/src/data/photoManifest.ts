/**
 * PHOTO MANIFEST — campus and workplace photographs used as card backgrounds
 * (Formal Education, Continuing Education, Professional Experience).
 *
 * These are photos of places, never of Siddharth (CLAUDE.md §7a).
 * Every Wikimedia Commons photo is credited in the footer, as its licence requires.
 * WebP derivatives (≤1280px, q78); masters are the JPGs in the Version 4 repo SidM13/version4.
 */
import nyit from "@/assets/photos/campus/nyit.webp";
import northeastern from "@/assets/photos/campus/northeastern.webp";
import northcap from "@/assets/photos/campus/northcap.webp";
import stanford from "@/assets/photos/campus/stanford.webp";
import berkeley from "@/assets/photos/campus/berkeley.webp";
import sjsu from "@/assets/photos/campus/sjsu.webp";
import nex3 from "@/assets/photos/workplaces/nex3.webp";
import exl from "@/assets/photos/workplaces/exl.webp";
import ongc from "@/assets/photos/workplaces/ongc.webp";
import toshiba from "@/assets/photos/workplaces/toshiba.webp";
import aitmc from "@/assets/photos/workplaces/aitmc.webp";

export interface PlacePhoto {
  id: string;
  src: string;
  /** What the photo shows (used for the credit line). */
  subject: string;
  /** CSS object-position for the crop. */
  position?: string;
  source: string;
  author?: string;
  license?: string;
  licenseUrl?: string;
  localPath: string;
}

const COMMONS = "Wikimedia Commons";

export const placePhotos: PlacePhoto[] = [
  // Universities
  { id: "nyit", src: nyit, subject: "New York Institute of Technology, New York City campus", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:New_York_Institute_of_Technology_(NYIT)_(51395921893).jpg`, author: "ajay_suresh", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", localPath: "src/assets/photos/campus/nyit.webp" },
  { id: "northeastern", src: northeastern, subject: "Northeastern University, Boston", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:Northeastern_University.jpg`, author: "Edward Orde", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", localPath: "src/assets/photos/campus/northeastern.webp" },
  { id: "northcap", src: northcap, subject: "The NorthCap University", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:The_NorthCap_University_Building.jpg`, author: "Gauravk.sfo", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", localPath: "src/assets/photos/campus/northcap.webp" },
  { id: "stanford", src: stanford, subject: "Stanford University Main Quad", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:Stanford_University_Main_Quad_May_2011_001.jpg`, author: "King of Hearts", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", localPath: "src/assets/photos/campus/stanford.webp" },
  { id: "berkeley", src: berkeley, subject: "UC Berkeley campus", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:UCBerkeleyCampus.jpg`, author: "brainchildvn on Flickr", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", localPath: "src/assets/photos/campus/berkeley.webp" },
  { id: "sjsu", src: sjsu, subject: "San José State University", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:San_Jos%C3%A9_State_University_-_DSC03937.JPG`, author: "Daderot", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", localPath: "src/assets/photos/campus/sjsu.webp" },
  // Workplaces
  { id: "nex3", src: nex3, subject: "North Vancouver waterfront (SeaBus from Lonsdale Quay)", position: "center 20%", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:2017-06-19_North_Vancouver_(36473290532).jpg`, author: "Darren Kirby", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", localPath: "src/assets/photos/workplaces/nex3.webp" },
  { id: "exl", src: exl, subject: "EXL, 320 Park Avenue, New York", position: "center 75%", source: "Supplied by Siddharth (2026-12-14); copyright holder not recorded", localPath: "src/assets/photos/workplaces/exl.webp" },
  { id: "ongc", src: ongc, subject: "ONGC, Deendayal Urja Bhawan, Vasant Kunj, Delhi", source: "Supplied by Siddharth (2026-12-14); copyright holder not recorded", localPath: "src/assets/photos/workplaces/ongc.webp" },
  { id: "toshiba", src: toshiba, subject: "Cyber City, Gurgaon", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:Cyber_City_View.jpg`, author: "Tarun4u", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", localPath: "src/assets/photos/workplaces/toshiba.webp" },
  { id: "aitmc", src: aitmc, subject: "DLF Cyber City with Rapid Metro, Gurgaon", source: `${COMMONS}: https://commons.wikimedia.org/wiki/File:DLF_Cyber_City_with_Rapid_Metro,_Gurgaon.jpg`, author: "Slyronit", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", localPath: "src/assets/photos/workplaces/aitmc.webp" },
];

export const photosById: Record<string, PlacePhoto> = Object.fromEntries(placePhotos.map((p) => [p.id, p]));

/** Photo for an education/experience orgId (the Northeastern employer reuses the campus photo). */
export const photoFor = (orgId: string): PlacePhoto | undefined =>
  photosById[orgId === "northeastern-employer" ? "northeastern" : orgId];
