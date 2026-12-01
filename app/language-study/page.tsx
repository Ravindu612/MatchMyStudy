import StudyPhotoCard, {
  languageStudyCardSizes,
} from "@/components/languageStudy/StudyPhotoCard";
import JsonLd from "@/components/JsonLd";
import {
  languageStudyHubCards,
  provisionalAllowanceText,
  type HubCard,
} from "@/lib/languageStudy/access";
import { readLanguageStudyConfig } from "@/lib/languageStudy/config";
import {
  SKILL_CARD_PHOTOS,
  SPEAKING_CARD_PHOTO,
  type LanguageStudyPhoto,
} from "@/lib/languageStudy/photos";
import { LANGUAGE_STUDY_HREF, parseSkill } from "@/lib/languageStudy/paths";
import { UNOFFICIAL_NOTICE } from "@/lib/languageStudy/rubric";
import { hubPageJsonLd } from "@/lib/hub-jsonld";
import { pageMeta } from "@/lib/seo-meta";
import Link from "next/link";

export const metadata = pageMeta(
  LANGUAGE_STUDY_HREF,
  "Language Study | MatchMyStudy",
  "Practice reading, writing, and listening in English or Finnish, or open speaking practice with italki tutors. Scores here are unofficial."
);

export default function LanguageStudyPage() {
  const cards = languageStudyHubCards();
  const config = readLanguageStudyConfig(process.env);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <JsonLd
        data={hubPageJsonLd({
          type: "CollectionPage",
          name: "Language Study",
          path: LANGUAGE_STUDY_HREF,
          description: "Reading, writing, listening, and speaking practice.",
          items: cards.map((card) => ({ name: card.title, url: card.href })),
        })}
      />
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-16 text-white sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">
            English and Finnish
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
            Language Study
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-blue-100">
            Practice reading, writing, and listening inside MatchMyStudy, or keep speaking practice
            with tutors on italki. English and Finnish are available. Other languages are not
            offered yet.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Choose a skill</h2>
        <p className="mt-2 max-w-2xl leading-7 text-slate-600">
          Open a skill, pick English or Finnish, then start a task.
        </p>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {cards.map((card) => (
            <li key={card.title} className="flex h-full flex-col">
              <StudyPhotoCard
                href={card.href}
                external={card.external}
                rel={card.rel}
                title={card.title}
                description={card.description}
                actionLabel={card.external ? "Opens in a new tab" : "Choose a language"}
                photo={photoForHubCard(card)}
                sizes={languageStudyCardSizes}
                headingLevel="h3"
              />
              {card.external ? (
                <p className="mt-2 px-1 text-sm leading-6 text-slate-600">
                  Opens italki in a new tab.{" "}
                  <Link
                    href="/affiliate-disclosure"
                    className="font-semibold text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    Affiliate disclosure
                  </Link>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <aside className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">How the free allowance works</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">{provisionalAllowanceText(config)}</p>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">
            Every free task can be submitted without an account. The result is saved in this browser,
            or in the account when you are signed in and the database is ready. Paid packs and full
            practice tests show a coming soon note until checkout is connected.
          </p>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">{UNOFFICIAL_NOTICE}</p>
        </aside>
      </div>
    </div>
  );
}

function photoForHubCard(card: HubCard): LanguageStudyPhoto {
  if (card.external) {
    return SPEAKING_CARD_PHOTO;
  }

  const skill = parseSkill(card.href.slice(`${LANGUAGE_STUDY_HREF}/`.length));

  return skill ? SKILL_CARD_PHOTOS[skill] : SPEAKING_CARD_PHOTO;
}
