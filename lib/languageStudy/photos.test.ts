import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { LANGUAGE_CODES, SKILLS } from "./types";
import {
  LANGUAGE_CARD_PHOTOS,
  SKILL_CARD_PHOTOS,
  SPEAKING_CARD_PHOTO,
  languageStudyPhotos,
  type LanguageStudyPhoto,
} from "./photos";

const imageRoot = path.join(process.cwd(), "public");

test("every language and skill card has a local photo", () => {
  for (const skill of SKILLS) {
    assert.ok(SKILL_CARD_PHOTOS[skill], skill);
  }

  for (const language of LANGUAGE_CODES) {
    assert.ok(LANGUAGE_CARD_PHOTOS[language], language);
  }

  assert.equal(SPEAKING_CARD_PHOTO.id, "speaking");
});

test("card photos are local WebP files with alt text, a source, and a size budget", () => {
  const photos = languageStudyPhotos();
  const ids = photos.map((photo) => photo.id);

  assert.equal(new Set(ids).size, ids.length);

  for (const photo of photos) {
    assert.match(photo.src, /^\/images\/language-study\/[a-z0-9-]+\.webp$/);
    assert.equal(photo.src, `/images/language-study/${photo.id}.webp`);
    assert.ok(photo.alt.trim().length > 12, photo.id);
    assert.ok(photo.creatorName.trim().length > 1, photo.id);
    assert.ok(photo.creatorUrl.startsWith("http"), photo.id);
    assert.match(photo.sourceUrl, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.match(photo.licenseUrl, /^https:\/\/creativecommons\.org\//);
    assert.ok(photo.width >= 1200 && photo.height >= 600, photo.id);

    const file = path.join(imageRoot, photo.src);
    assert.equal(existsSync(file), true, photo.src);
    const bytes = statSync(file).size;
    assert.ok(bytes < 250 * 1024, `${photo.id} is ${bytes} bytes`);
    assertRequiredCredit(photo);
  }
});

function assertRequiredCredit(photo: LanguageStudyPhoto) {
  if (!photo.attributionRequired) {
    return;
  }

  assert.equal(photo.licenseName.length > 0, true, photo.id);
  assert.ok(photo.changes, `${photo.id} should note that the file was resized`);
  assert.match(photo.workTitle, /\S/);
}
