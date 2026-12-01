import assert from "node:assert/strict";
import test from "node:test";
import { isFullIsoDate } from "../data/blog/posts";
import { programs } from "../data/programs";
import { universities, type University } from "../data/universities";
import { universityUpdatedAt } from "../data/universityUpdatedAt";
import { getIndexableUniversitySlugs, isIndexableProgram } from "./contentQuality";

// The original university data files landed on this date, so new batches
// that are not regenerated keep it and look old in the sitemap.
const STALE_LASTMOD = "2026-07-08";

/**
 * Same resolution as app/sitemap.ts: a university's explicit `updatedAt`
 * wins, otherwise the generated map is used. Only a full YYYY-MM-DD date
 * is accepted as lastmod for the university page and all of its programs.
 */
function sitemapLastModified(university: University): string | undefined {
  const date = university.updatedAt ?? universityUpdatedAt[university.slug];
  return date && isFullIsoDate(date) ? date : undefined;
}

function missingDateMessage(slug: string, date: string | undefined): string {
  const found = date ? ` (found ${date})` : " (missing or invalid date)";
  return (
    `${slug} has no sitemap lastmod newer than ${STALE_LASTMOD}${found}. ` +
    "Run `npm run seo:updated-at` and commit data/universityUpdatedAt.ts, " +
    "or set an explicit updatedAt on the university (YYYY-MM-DD)."
  );
}

test("indexable university and program sitemap dates are newer than 2026-07-08", () => {
  const slugs = new Set(getIndexableUniversitySlugs());
  for (const program of programs) {
    if (isIndexableProgram(program)) {
      slugs.add(program.universitySlug);
    }
  }

  const bySlug = new Map(
    Object.values(universities)
      .flat()
      .map((university) => [university.slug, university] as const)
  );

  const stale: string[] = [];
  for (const slug of [...slugs].sort()) {
    const university = bySlug.get(slug);
    const date = university ? sitemapLastModified(university) : undefined;
    if (!date || date <= STALE_LASTMOD) {
      stale.push(missingDateMessage(slug, date));
    }
  }

  assert.equal(stale.length, 0, stale.join("\n"));
});
