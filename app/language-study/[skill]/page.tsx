import Frame from "@/components/languageStudy/Frame";
import StudyPhotoCard, {
  languageStudyCardSizes,
} from "@/components/languageStudy/StudyPhotoCard";
import { skillCrumbs, skillIntro } from "@/lib/languageStudy/access";
import { LANGUAGE_CARD_PHOTOS } from "@/lib/languageStudy/photos";
import { LANGUAGE_CODES, type Skill } from "@/lib/languageStudy/types";
import { LANGUAGE_NAMES, languagePath, parseSkill, skillPath } from "@/lib/languageStudy/paths";
import { pageMeta } from "@/lib/seo-meta";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  const { skill: raw } = await params;
  const skill = parseSkill(raw);

  if (!skill) {
    return {};
  }

  const title = heading(skill);

  return pageMeta(
    skillPath(skill),
    `${title} | Language Study | MatchMyStudy`,
    `${skillIntro(skill)} English and Finnish only.`
  );
}

export default async function SkillPage({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  const { skill: raw } = await params;
  const skill = parseSkill(raw);

  if (!skill) {
    notFound();
  }

  return (
    <Frame crumbs={skillCrumbs(skill)} width="wide">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
        Language Study
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">{heading(skill)}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">{skillIntro(skill)}</p>
      <h2 className="mt-10 text-2xl font-bold tracking-tight text-slate-900">Choose a language</h2>
      <ul className="mt-6 grid gap-8 sm:grid-cols-2">
        {LANGUAGE_CODES.map((language) => (
          <li key={language} className="flex h-full flex-col">
            <StudyPhotoCard
              href={languagePath(skill, language)}
              title={LANGUAGE_NAMES[language]}
              description={`Free tasks in ${LANGUAGE_NAMES[language]} open without an account. A signed-in result is saved to the account when the database is ready.`}
              actionLabel={`Practice ${LANGUAGE_NAMES[language]}`}
              photo={LANGUAGE_CARD_PHOTOS[language]}
              sizes={languageStudyCardSizes}
              headingLevel="h3"
            />
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function heading(skill: Skill): string {
  if (skill === "reading") return "Practice Reading";
  if (skill === "writing") return "Practice Writing";
  return "Practice Listening";
}
