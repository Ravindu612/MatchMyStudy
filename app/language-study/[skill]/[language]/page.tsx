import Frame from "@/components/languageStudy/Frame";
import Paywall from "@/components/languageStudy/Paywall";
import PhotoCredit from "@/components/languageStudy/PhotoCredit";
import {
  StudyPhotoBanner,
  languageStudyHeroSizes,
} from "@/components/languageStudy/StudyPhotoCard";
import {
  languageCrumbs,
  languageIntro,
  practiceTaskAccess,
  provisionalAllowanceText,
  summarizeMock,
  taskHref,
  type TaskAccessState,
} from "@/lib/languageStudy/access";
import { checkoutNotConnectedMessage, isCheckoutReady, productOffer, readLanguageStudyConfig, TAX_NOTE } from "@/lib/languageStudy/config";
import { loadStudyContext } from "@/lib/languageStudy/context";
import { mocksFor, practiceTasksFor } from "@/lib/languageStudy/content";
import { freeSubmissionsUsed } from "@/lib/languageStudy/ledger";
import { LANGUAGE_CARD_PHOTOS } from "@/lib/languageStudy/photos";
import {
  LANGUAGE_NAMES,
  SKILL_NAMES,
  languagePath,
  mockPath,
  parseLanguage,
  parseSkill,
} from "@/lib/languageStudy/paths";
import { loginPathFor } from "@/lib/signupRole";
import { pageMeta } from "@/lib/seo-meta";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

const cardClass =
  "group block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:p-6";

const quietCardClass = "block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ skill: string; language: string }>;
}) {
  const { skill: rawSkill, language: rawLanguage } = await params;
  const skill = parseSkill(rawSkill);
  const language = parseLanguage(rawLanguage);

  if (!skill || !language) {
    return {};
  }

  return pageMeta(
    languagePath(skill, language),
    `${SKILL_NAMES[skill]} in ${LANGUAGE_NAMES[language]} | MatchMyStudy`,
    languageIntro(skill, language)
  );
}

export default async function LanguagePracticePage({
  params,
  searchParams,
}: {
  params: Promise<{ skill: string; language: string }>;
  searchParams: Promise<{ purchase?: string }>;
}) {
  const { skill: rawSkill, language: rawLanguage } = await params;
  const query = await searchParams;
  const skill = parseSkill(rawSkill);
  const language = parseLanguage(rawLanguage);

  if (!skill || !language) {
    notFound();
  }

  const config = readLanguageStudyConfig(process.env);
  const context = await loadStudyContext();
  const tasks = practiceTasksFor(skill, language);
  const mocks = mocksFor(skill, language);
  const freeUsed = context.userId
    ? freeSubmissionsUsed(context.state, context.userId, skill, language)
    : 0;
  const here = languagePath(skill, language);
  const photo = LANGUAGE_CARD_PHOTOS[language];

  return (
    <Frame crumbs={languageCrumbs(skill, language)} width="wide">
      <StudyPhotoBanner photo={photo} sizes={languageStudyHeroSizes} preload>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-100">
          Unofficial practice
        </p>
        <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {SKILL_NAMES[skill]} in {LANGUAGE_NAMES[language]}
        </h1>
      </StudyPhotoBanner>
      <PhotoCredit photo={photo} className="mt-2" />
      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">{languageIntro(skill, language)}</p>
      <p className="mt-4 max-w-3xl leading-7 text-slate-700">{provisionalAllowanceText(config)}</p>
      {isCheckoutReady(config) ? (
        <section className="mt-6 max-w-3xl rounded-3xl border border-slate-200 bg-white p-5 leading-7 text-slate-700 shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-slate-900">What a purchase includes</h2>
          <p className="mt-3">{productOffer("task_batch")}</p>
          <p className="mt-3">{productOffer("mock_test")}</p>
          <p className="mt-3">{TAX_NOTE}</p>
          <p className="mt-3">
            The purchase button opens Stripe Checkout. A cancelled or failed checkout does not add
            tasks.
          </p>
        </section>
      ) : null}
      {context.userId && context.storageReady ? (
        <p className="mt-4 font-semibold text-slate-900">
          Saved free submissions: {freeUsed} of {config.freeTasksPerSkillPerLanguage}.
        </p>
      ) : null}
      {context.userId && !context.storageReady ? (
        <p className="mt-4 max-w-3xl rounded-2xl bg-amber-50 p-4 leading-7 text-amber-950" role="status">
          You are signed in, but counted practice is not available until the language study
          database migration is applied. Nothing is stored, and the free allowance is not active.
          You can still open the labeled preview task.
        </p>
      ) : null}
      {!context.userId ? (
        <p className="mt-4 max-w-3xl rounded-2xl bg-slate-100 p-4 leading-7 text-slate-800">
          Free tasks work without an account and are saved in this browser.{" "}
          <Link
            href={loginPathFor(here)}
            className="font-semibold text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Sign in
          </Link>{" "}
          to save results to your account.
        </p>
      ) : null}
      {query.purchase === "pending" ? (
        <p className="mt-4 max-w-3xl rounded-2xl bg-slate-100 p-4 leading-7 text-slate-800" role="status">
          If the card page took a payment, it is recorded only after Stripe confirms it. Refresh
          this page in a moment. Cancelling checkout does not unlock a task.
        </p>
      ) : null}
      {query.purchase === "cancelled" ? (
        <p className="mt-4 max-w-3xl rounded-2xl bg-slate-100 p-4 leading-7 text-slate-800" role="status">
          Checkout was cancelled. Nothing was charged and nothing was unlocked.
        </p>
      ) : null}

      <h2 className="mt-12 text-2xl font-bold tracking-tight text-slate-900">Practice tasks</h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {tasks.map((task) => {
          const state = practiceTaskAccess({
            task,
            userId: context.userId,
            storageReady: context.storageReady,
            state: context.state,
            freeCap: config.freeTasksPerSkillPerLanguage,
          });
          const href = taskHref(task, state);
          const badge = statusBadge(state);
          const body = (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-xl font-semibold tracking-tight text-slate-900">{task.title}</h3>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${badge.className}`}>
                  {badge.label}
                </span>
              </div>
              <p className="mt-2 leading-7 text-slate-600">{stateLabel(state)}</p>
              {href ? (
                <span className="mt-4 inline-flex min-h-11 items-center font-semibold text-blue-700">
                  {state === "completed" ? "Review result" : "Open task"}
                </span>
              ) : state === "sign_in" ? (
                <span className="mt-4 inline-flex min-h-11 items-center font-semibold text-blue-700">
                  Sign in to open
                </span>
              ) : null}
            </>
          );

          if (href) {
            return (
              <li key={task.id}>
                <Link href={href} className={cardClass}>
                  {body}
                </Link>
              </li>
            );
          }

          if (state === "sign_in") {
            return (
              <li key={task.id}>
                <Link href={loginPathFor(here)} className={cardClass}>
                  {body}
                </Link>
              </li>
            );
          }

          return (
            <li key={task.id} className={quietCardClass}>
              {body}
            </li>
          );
        })}
      </ul>

      <h2 className="mt-12 text-2xl font-bold tracking-tight text-slate-900">Full practice tests</h2>
      <p className="mt-2 max-w-3xl leading-7 text-slate-600">
        These are separate from the free tasks. Each one uses a full-section clock. The result is
        not an official score.
      </p>
      <ul className="mt-4 grid gap-4 lg:grid-cols-2">
        {mocks.map((mock) => {
          const summary = summarizeMock(mock);

          return (
            <li key={mock.id}>
              <Link href={mockPath(skill, language, mock.variant)} className={`${cardClass} h-full`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold tracking-tight text-slate-900">{summary.title}</h3>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                      summary.status === "unavailable"
                        ? "bg-slate-100 text-slate-700"
                        : "bg-blue-50 text-blue-800"
                    }`}
                  >
                    {summary.status === "unavailable" ? "Unavailable" : "Full practice"}
                  </span>
                </div>
                {summary.status === "unavailable" ? (
                  <p className="mt-2 leading-7 text-slate-700">{summary.reason}</p>
                ) : (
                  <p className="mt-2 leading-7 text-slate-600">
                    {summary.questionCount} items, {summary.minutes} minutes. Unofficial practice, not
                    a certified score.
                  </p>
                )}
                <span className="mt-4 inline-flex min-h-11 items-center font-semibold text-blue-700">
                  View test details
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {context.userId && context.storageReady && freeUsed >= config.freeTasksPerSkillPerLanguage ? (
        <div className="mt-12 max-w-3xl">
          <Paywall
            title={isCheckoutReady(config) ? "Free practice allowance reached" : "Coming soon"}
            message={
              isCheckoutReady(config)
                ? `The free allowance of ${config.freeTasksPerSkillPerLanguage} submitted tasks for this skill and language has been used. A pack of 10 extra tasks is USD 1.99.`
                : checkoutNotConnectedMessage("task_batch")
            }
            product="task_batch"
            skill={skill}
            language={language}
            actionLabel="Buy 10 tasks for USD 1.99"
            showPurchase={isCheckoutReady(config)}
          />
        </div>
      ) : null}
    </Frame>
  );
}

function statusBadge(state: TaskAccessState): { label: string; className: string } {
  switch (state) {
    case "preview":
    case "practice":
      return { label: "Free", className: "bg-emerald-50 text-emerald-800" };
    case "completed":
      return { label: "Submitted", className: "bg-blue-50 text-blue-800" };
    case "needs_open":
      return { label: "Credit ready", className: "bg-amber-50 text-amber-950" };
    case "locked":
      return { label: "Locked", className: "bg-slate-100 text-slate-700" };
    case "sign_in":
      return { label: "Sign in", className: "bg-slate-100 text-slate-700" };
    default:
      return { label: "Unavailable", className: "bg-amber-50 text-amber-950" };
  }
}

function stateLabel(state: string): string {
  switch (state) {
    case "preview":
    case "practice":
      return "Open. A signed-in result is saved to your account. Otherwise it is saved in this browser.";
    case "completed":
      return "Submitted. Your saved result is available.";
    case "needs_open":
      return "A paid credit can open this task. The passage stays hidden until then.";
    case "locked":
      return "Locked. The free allowance does not include this task.";
    case "sign_in":
      return "Sign in to open this paid task. Free tasks on this page do not need an account.";
    default:
      return "Counted practice is waiting for the database migration.";
  }
}
