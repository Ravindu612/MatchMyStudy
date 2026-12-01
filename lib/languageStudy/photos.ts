/**
 * Card photos for Language Study.
 *
 * Files live in `public/images/language-study/` as resized WebP derivatives.
 * Each entry records the Wikimedia Commons file we verified, the creator,
 * and the license. `attributionRequired` is true only when the license
 * requires credit on the page (CC BY). CC0 still keeps a source record so
 * the credit line and the tests can find it.
 *
 * Adding a language: add its code in `types.ts`, then add a matching entry
 * in `LANGUAGE_CARD_PHOTOS` and a WebP at
 * `public/images/language-study/{id}.webp`. The skill page renders whatever
 * `LANGUAGE_CODES` lists, so a missing photo is a type error.
 *
 * Adding a skill: add the skill, then add `SKILL_CARD_PHOTOS[skill]`.
 * Speaking stays on italki and uses `SPEAKING_CARD_PHOTO` only.
 */
import type { LanguageCode, Skill } from "./types";

export type LanguageStudyPhoto = {
  id: string;
  /** Public path served from /public. */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position so a 16:10 crop keeps the subject. */
  objectPosition: string;
  workTitle: string;
  creatorName: string;
  creatorUrl: string;
  sourceUrl: string;
  sourceLabel: string;
  licenseName: string;
  licenseUrl: string;
  attributionRequired: boolean;
  /** Shown with required attribution because the file was resized. */
  changes: string | null;
};

const CC0 = {
  licenseName: "CC0 1.0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  attributionRequired: false,
  changes: null,
  sourceLabel: "Wikimedia Commons",
} as const;

function photo(
  id: string,
  fields: Omit<LanguageStudyPhoto, "id" | "src">
): LanguageStudyPhoto {
  return {
    id,
    src: `/images/language-study/${id}.webp`,
    ...fields,
  };
}

export const SKILL_CARD_PHOTOS: Record<Skill, LanguageStudyPhoto> = {
  reading: photo("reading", {
    alt: "Hands holding an open book beside a cup of coffee",
    width: 1400,
    height: 934,
    objectPosition: "center",
    workTitle: "Reading in Bangkok",
    creatorName: "rawpixel.com",
    creatorUrl: "https://unsplash.com/photos/q7GJsXhDzng",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Reading_in_Bangkok_(Unsplash).jpg",
    ...CC0,
  }),
  writing: photo("writing", {
    alt: "Hands writing with a pen in an open journal on a wooden table",
    width: 1400,
    height: 933,
    objectPosition: "center",
    workTitle: "Writing in a journal",
    creatorName: "Cathryn Lavery",
    creatorUrl: "https://unsplash.com/photos/fMD_Cru6OTk",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Writing_in_a_journal_(Unsplash).jpg",
    ...CC0,
  }),
  listening: photo("listening", {
    alt: "Over-ear headphones resting beside a smartphone",
    width: 1400,
    height: 933,
    objectPosition: "center",
    workTitle: "Headphones and smartphone",
    creatorName: "wu yi",
    creatorUrl: "https://unsplash.com/photos/QHrjh49sjRA",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Headphones_and_smartphone_(Unsplash).jpg",
    ...CC0,
  }),
};

export const SPEAKING_CARD_PHOTO: LanguageStudyPhoto = photo("speaking", {
  alt: "Four young people talking together outdoors",
  width: 1400,
  height: 933,
  objectPosition: "center",
  workTitle: "Young people in conversation",
  creatorName: "Alexis Brown",
  creatorUrl: "https://unsplash.com/photos/-Xv7k95vOFA",
  sourceUrl:
    "https://commons.wikimedia.org/wiki/File:Young_people_in_conversation_(Unsplash).jpg",
  ...CC0,
});

export const LANGUAGE_CARD_PHOTOS: Record<LanguageCode, LanguageStudyPhoto> = {
  en: photo("english", {
    alt: "The Radcliffe Camera library at the University of Oxford under a blue sky",
    width: 1400,
    height: 1213,
    objectPosition: "center 38%",
    workTitle: "Radcliffe Camera, Oxford",
    creatorName: "Julian Herzog",
    creatorUrl: "http://julianherzog.com",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Radcliffe_Camera_Oxford_2018_03.jpg",
    sourceLabel: "Wikimedia Commons",
    licenseName: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    attributionRequired: true,
    changes: "resized",
  }),
  fi: photo("finnish", {
    alt: "People reading in the lounge of Oodi, Helsinki Central Library",
    width: 1400,
    height: 933,
    objectPosition: "center",
    workTitle: "Oodi reading",
    creatorName: "Manster323",
    creatorUrl: "https://commons.wikimedia.org/wiki/User:Manster323",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Oodi_reading.jpg",
    ...CC0,
  }),
};

export function languageStudyPhotos(): LanguageStudyPhoto[] {
  return [
    ...Object.values(SKILL_CARD_PHOTOS),
    SPEAKING_CARD_PHOTO,
    ...Object.values(LANGUAGE_CARD_PHOTOS),
  ];
}
