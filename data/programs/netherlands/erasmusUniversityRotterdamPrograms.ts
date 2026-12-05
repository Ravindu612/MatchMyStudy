import type { Program } from "../../programs";

// Erasmus University Rotterdam (EUR), Rotterdam, the Netherlands: 7 English-taught bachelor's programmes and 8
// English-taught master's programmes/specialisations, chosen for their popularity with international students
// (business administration, economics, econometrics, communication and media, psychology, public administration,
// liberal arts, strategy, marketing, finance, health economics, data science, EU and international law, media
// studies and development studies).
// Sources (viewed 5 December 2026):
// - Programme pages on eur.nl (https://www.eur.nl/en/bachelor/... and https://www.eur.nl/en/master/...) and their
//   facts-figures, programme-overview, admission, application and after-graduation subpages, linked per programme
//   below
// - EUR institutional and statutory tuition fees 2027-2028 (page titled "Tuition fee 2027-2028", although its URL
//   still ends in 2025-2026):
//   https://www.eur.nl/en/education/practical-matters/registration/tuition-fee/tuition-fee-2025-2026
//   (linked from https://www.eur.nl/en/tuition-fees); 2026-2027 rates:
//   https://www.eur.nl/en/education/practical-matters/registration/tuition-fee/tuition-fee-2026-2027
// - EUR bachelor application fee: https://www.eur.nl/en/education/practical-matters/registration/application-fee
// - RSM IBA admission, deadlines and English tests:
//   https://www.rsm.nl/education/bachelor/bsc-international-business-administration-iba/admission-application/ and
//   https://www.rsm.nl/education/bachelor/bsc-international-business-administration-iba/iba-english-requirements-and-tests/
// - RSM master deadlines 2027-2028: https://www.rsm.nl/education/deadlines/
// - RSM MSc English and GMAT/GRE minimums (RSM Admissions Support articles):
//   https://admissions-support.rsm.nl/support/solutions/articles/80000887604-which-standardized-english-tests-does-rsm-accept-and-what-are-the-minimum-score-requirements-msc-
//   https://admissions-support.rsm.nl/support/solutions/articles/80000887283-my-gmat-score-is-lower-than-the-minimum-requirement-set-by-rsm-can-i-still-apply-
//   https://admissions-support.rsm.nl/support/solutions/articles/80000887179-i-have-a-gre-score-do-i-have-to-take-a-gmat-
// - Erasmus School of Economics MSc Economics and Business (international diploma) admission requirements and
//   application procedure:
//   https://www.eur.nl/en/ese/education/master/admission-requirements/students-international-diploma/economics-and-business
//   https://www.eur.nl/en/ese/education/master/application/students-international-diploma/application-procedure-economics-and
// - Erasmus University College admission requirements and 2027-2028 costs:
//   https://www.eur.nl/en/euc/application-admissions/admission-requirements and
//   https://www.eur.nl/en/euc/application-admissions/costs
// - ISS fees and costs (MA Development Studies, 2027-2028 financial overview):
//   https://www.iss.nl/en/education/fees-and-costs
// Fees are EUR's institutional rates for 2027/2028 (the year these September 2027 applications are for), payable by
// students without an EU/EEA, Swiss or Surinamese nationality (or who already hold a Dutch degree at the same level).
// They are set per school: bachelor's at ESE, ESSB, ESHCC, ESL, ESHPM and ESPhil €14,700, RSM bachelor's €15,200,
// Erasmus University College €17,800; master's at ESE, ESSB, ESHPM, ESPhil, ESHCC and ESL €22,800, RSM master's
// €28,000. The EU/EEA statutory fee for 2027/2028 is €2,771 (€6,000 at EUC). The ISS MA in Development Studies is a
// privately funded programme with one fee for everyone (€21,000 for 2027/2028).
// Note: some programme fact sheets on eur.nl still show 2026/2027 fees (e.g. IBCoM €13,500); the central 2027-2028
// fee table is used here.

const UNIVERSITY = {
  universitySlug: "erasmus-university-rotterdam",
  universityName: "Erasmus University Rotterdam",
  country: "Netherlands",
  language: "English",
  programType: "Full-time",
} as const;

const WOUDESTEIN = "Campus Woudestein, Rotterdam";

const FEE_SOURCE = "Source: EUR tuition fees 2027-2028 (eur.nl)";

const STATUTORY =
  "EU/EEA, Swiss and Surinamese nationals who meet the Dutch legal conditions (and have no earlier Dutch degree at the same level) pay the statutory fee instead: €2,771 for 2027/2028";

const COSTS =
  "Housing, health insurance, books, a laptop and living costs come on top";

const BACHELOR_APP_FEE =
  "Applicants with a non-Dutch diploma pay a non-refundable €100 EUR application fee";

function bachelorFee(amount: string, rateNote: string, extra = "") {
  return `Institutional tuition fee (non-EU/EEA students) for 2027/2028: ${amount} a year, ${rateNote}. ${STATUTORY}. The fee is set per academic year, so later years may be higher.${extra ? ` ${extra}.` : ""} ${COSTS}. ${FEE_SOURCE}`;
}

function masterFee(amount: string, rateNote: string, extra = "") {
  return `Institutional tuition fee (non-EU/EEA students) for 2027/2028: ${amount} for the one-year programme, ${rateNote}. ${STATUTORY}.${extra ? ` ${extra}.` : ""} ${COSTS}. ${FEE_SOURCE}`;
}

// ---------- Bachelor's (shared) ----------

const BACHELOR_INTAKE = "September 2027 (the academic year runs from 1 September to 31 August)";

const ESE_BACHELOR_ENGLISH =
  "English language (Erasmus School of Economics, unless your diploma is listed as exempt): TOEFL iBT 4.5 overall (new 1-6 scale); IELTS Academic 6.0; Cambridge B2 First or C1 Advanced 170, C2 Proficiency 180; LanguageCert 65; PTE Academic 61. No specific sub-scores are required. The certificate may be at most two years old, must meet the minimum before the application deadline, and non-EU/EEA students who need a visa must take a test-centre version (IELTS Indicator, One Skill Retake, TOEFL Home Edition and MyBest Scores are not accepted)";

const ESE_BACHELOR_DIPLOMA =
  "Academic entry: a secondary school diploma of general (not vocational) subjects at the level of the Dutch pre-university (VWO) diploma, with mathematics studied up to and including the final year. ESE assesses your actual diploma (not a homologation), does not accept SAT/ACT or foundation years, and lists grade requirements per country on the admission page";

const ESSB_DOCS =
  "Application through Studielink and the EUR Admissions Portal (with the €100 fee for non-Dutch diplomas): ID, diploma or diploma statement and grade lists, and an English test report if you are not exempt. Documents in languages other than English, Dutch, French, German, Italian or Spanish need certified translations";

// ---------- Master's (shared) ----------

const MASTER_INTAKE = "September 2027 (the academic year starts on 1 September)";

const ESE_MASTER_DEADLINE =
  "Non-EU/EEA applicants: 1 April 2027; EU/EEA applicants: 1 May 2027 (applications for the September 2027 intake opened on 1 November 2026). Register for the MSc Economics and Business in Studielink, then choose this specialisation and submit your documents in the EUR Admissions Portal. Decisions come within six weeks of a complete application, and admitted non-EU/EEA students must complete the immigration procedure, including paying the tuition fee, by 10 July 2027";

const ESE_MASTER_DIPLOMA =
  "Academic background: a bachelor's in economics, econometrics or business (administration) equivalent in level and content to ESE's BSc Economics and Business Economics, with a balanced foundation in micro- and macroeconomics, business economics, mathematics and statistics (business courses alone cannot make up for missing economics, and vice versa). Level is assessed using Nuffic guidance; you may apply before graduating but must finish by the start of the year. If you fall short, ESE may offer a pre-master instead";

const ESE_MASTER_ENGLISH =
  "English language (ESE master's): TOEFL iBT 5.0 overall with at least 4.5 per section (new scale) or 91 with at least 22 per section (old scale); IELTS Academic 6.5 with at least 6.5 per section; Cambridge C1 Advanced 176 (176 per section) or C2 Proficiency 180 (176 per section); LanguageCert Academic 70 (65 per section); PTE Academic 70 (65 per section). Tests must be under two years old and meet the minimum before the deadline; non-EU/EEA students needing a visa must use a test-centre version. Exempt only if you completed your bachelor's in person in Australia, Canada (not Quebec), Ireland, New Zealand, South Africa, the UK or the USA, or had 2.5 years of English-medium secondary school there; an English-taught bachelor or IB elsewhere is not enough";

const ESE_MASTER_DOCS =
  "Documents in the EUR Admissions Portal: bachelor's diploma or a certified declaration of expected graduation, signed and stamped transcript, a list of ongoing courses (if not yet graduated), proof of English and a CV. Motivation letters and recommendation letters are not considered. A €100 non-refundable application fee applies if applicable";

const RSM_MASTER_DIPLOMA =
  "Academic background: a bachelor's (or equivalent undergraduate degree) at the level of a Dutch research-university bachelor, including enough relevant courses in the master's field (RSM MSc programmes have no introductory courses, and work experience or certificates such as the CFA cannot replace missing courses). You may apply before graduating, but all degree requirements must be met before the programme starts";

const RSM_MASTER_GMAT =
  "GMAT (applicants with a non-Dutch bachelor's): a sufficient GMAT plus an above-average GPA is required. RSM's minimum is 565 on the current GMAT Focus Edition (600 on the old version); the GRE is accepted instead with at least 316 overall and 160 in Quantitative Reasoning. Applicants with a Dutch WO degree need a GPA of at least 7.0 instead";

const RSM_MASTER_ENGLISH =
  "English language (C1 level, RSM MSc): IELTS Academic 7.0 with at least 6.5 per section; TOEFL iBT 95 with at least 22 (5) in Reading and Listening, 23 (5) in Speaking and 24 (5) in Writing; Cambridge (First, Advanced, Proficiency, Business Vantage or Higher) at C1 level with at least 180 in every part; PTE Academic 75 (66 per part); LanguageCert Academic 75 (70 per part). RSM accepts official online versions for admission, but online tests are not valid for Dutch visa purposes, so non-EU/EEA students should test at a centre";

const RSM_MASTER_APPLICATION =
  "Apply by registering in Studielink and submitting RSM's Online Application Form (OLAF); Studielink alone is not an application. If you apply before the programme fills up, you have until 31 January 2027 to submit GMAT/GRE and English results";

export const erasmusUniversityRotterdamPrograms: Program[] = [
  // ---------- Bachelor's ----------
  {
    ...UNIVERSITY,
    name: "BSc International Business Administration (IBA)",
    slug: "erasmus-university-rotterdam-bsc-international-business-administration",
    level: "Bachelor",
    field: "Business Administration",
    duration: "3 years full-time (180 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: bachelorFee(
      "€15,200",
      "the rate for bachelor's programmes at Rotterdam School of Management (RSM)",
      "EUR notes that IBA applicants pay a separate non-refundable RSM application fee in addition to any EUR fee"
    ),
    description:
      "RSM's International Business Administration bachelor's is built for students who want an international management career and covers every major business function, from marketing, finance and accounting to information management, human resources and supply chains. The first two years follow a fixed curriculum in five blocks a year. A first-year highlight is the Strategic Business Plan, where your team works with a real company over three blocks, visits it, studies its market and hands in strategic advice; in year two a technology management course pairs RSM groups with TU Delft students. In the first half of year three you choose an exchange at an RSM partner school, an international internship, a minor or a project; the second half adds research-method master classes, a core course on doing international business the Dutch way, an elective track (for example stakeholders in global business, AI for a connected world, or accounting and finance) and your bachelor project. IBA is a numerus fixus programme with 650 places.",
    officialProgramUrl: "https://www.eur.nl/en/bachelor/bachelor-international-business-administration",
    degree: "Bachelor of Science (BSc) in International Business Administration",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Management roles in multinational companies",
      "Business, marketing or finance graduate trainee",
      "Consulting or data and digital business roles",
      "Further study: most IBA graduates continue into a one-year RSM MSc or a master's elsewhere",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "Register in Studielink by 15 January 2027 (23:59 CET) and submit RSM's Online Application Form (OLAF) by 31 January 2027 (23:59 CET); the same dates apply to EU/EEA and non-EU/EEA applicants. English and maths test results must be uploaded by 15 March 2027, and ranking results are released on 15 April 2027",
    admissionRequirements: [
      "Academic entry: a secondary school diploma that gives access to university in your country and that RSM rates as equivalent to the Dutch VWO diploma; RSM lists grade, English and maths requirements per diploma type on its admissions page",
      "Numerus fixus: 650 places. Applicants are ranked on grades (75% of the selection points; current school students are judged on their penultimate-year grades) and answers to motivation questions in OLAF (25%). You may apply to at most two numerus fixus programmes in the Netherlands",
      "Mathematics: depending on your diploma, you may need to pass a mathematics proficiency exam (results due by 15 March 2027); weak maths grades lower your ranking",
      "English language (if your diploma is not exempt): IELTS Academic 6.5 with at least 6.0 per section; TOEFL iBT 80 overall with at least 18 (4.5) in Reading and Listening, 20 (4.5) in Speaking and 21 (4.5) in Writing; Cambridge B2 First, C1 Advanced, C2 Proficiency or C1 Business Higher 170 overall and per section; PTE Academic 70 (65 per part); LanguageCert Academic 70 (65 per part). Duolingo is not accepted. Exempt with at least two years of full-time English-medium secondary school in the USA, UK, Canada (not Quebec), Ireland, Australia, New Zealand or South Africa, an English-taught IB, A Levels or American high school diploma, or (I)GCSE First Language English grade B/5",
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc International Bachelor Economics and Business Economics (IBEB)",
    slug: "erasmus-university-rotterdam-bsc-economics-and-business-economics",
    level: "Bachelor",
    field: "Economics",
    duration: "3 years full-time (180 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: bachelorFee(
      "€14,700",
      "the rate for bachelor's programmes at Erasmus School of Economics (ESE)",
      "IBEB applicants with a non-Dutch diploma pay a non-refundable €100 handling fee"
    ),
    description:
      "Erasmus School of Economics' international bachelor's looks at economics and business through a global lens. Year one runs in four blocks of two courses plus skills training, covering micro- and macroeconomics, accounting, finance, data analysis, mathematics and statistics; lectures are paired with tutorials of up to 30 students led with help from student mentors, and the year closes with a milestone project on a real economic problem. Year two deepens these subjects and adds international economics, finance, marketing, welfare economics, the history and philosophy of economics, econometric methods and organisational and public economics, again ending with an integrative project. In year three you choose a major and fill the rest with electives, a minor, an internship or an exchange at a partner university, and finish with a thesis. The English programme is a numerus fixus with 500 places for 2027-2028.",
    officialProgramUrl:
      "https://www.eur.nl/en/bachelor/international-bachelor-economics-and-business-economics",
    degree: "Bachelor of Science (BSc) in Economics and Business Economics",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Banking, corporate finance, private equity or asset management roles",
      "Accountant or tax consultant",
      "Economic researcher or analyst",
      "Trade and roles at multinational companies",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "15 January 2027, 23:59 CET, for all applicants (numerus fixus). Register in Studielink and submit your full application, documents and €100 handling fee in the EUR Admission Portal by that deadline; English and maths certificates must also be in by 15 January. Applicants who meet the requirements take part in an online curriculum-based activity, and ranking numbers are released on 15 April 2027 (offers must be accepted within two weeks)",
    admissionRequirements: [
      ESE_BACHELOR_DIPLOMA,
      "Selection: 500 places for 2027-2028. Applicants with the best grades who pass ESE's online curriculum-based activity receive ranking numbers 1-250; the remaining numbers are assigned by weighted lottery",
      "Mathematics: a background comparable to VWO Mathematics A or B with a solid grade. If your diploma falls short (for most non-Dutch diplomas a maths deficiency exam is mandatory), submit by 15 January an OMPT-A (at least 70%) or OMPT-B (at least 60%), or a VWO state exam, Boswell-Bèta or CCVX certificate (Wiskunde A at least 7.0 or Wiskunde B at least 6.0). Only your first OMPT attempt counts",
      ESE_BACHELOR_ENGLISH,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc International Bachelor Communication and Media (IBCoM)",
    slug: "erasmus-university-rotterdam-bsc-communication-and-media",
    level: "Bachelor",
    field: "Communication and Media Studies",
    duration: "3 years full-time (180 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: bachelorFee(
      "€14,700",
      "the rate for bachelor's programmes at the Erasmus School of History, Culture and Communication (ESHCC). The IBCoM fact sheet still showed the 2026/2027 rate (€13,500) when checked",
      BACHELOR_APP_FEE
    ),
    description:
      "IBCoM studies communication and media comparatively and internationally, asking how technology, AI, social media and popular culture shape everyday life, business and politics. The first year is the same for everyone: introductions to media and communication theory, social-scientific research and statistics in SPSS, intercultural communication, the history of communication technologies, media systems, corporate communication and emerging digital platforms. In year two you take international and global communication, hands-on research-methods courses and practical workshops in communication management and digital content, and choose two of six focus areas: Communication and Politics; Communication, Culture and Society; Communication and Business; Media and Entertainment; International and Global Communication; or New Media Technologies. Electives can come from other Erasmus fields such as business, economics or history, and the fourth term of year two is a required internship. Year three leaves room for a minor or exchange and ends with a thesis. Attendance in workgroups is mandatory, and the first-year binding study advice requires all 60 ECTS.",
    officialProgramUrl: "https://www.eur.nl/en/bachelor/international-bachelor-communication-and-media",
    degree: "Bachelor of Science (BSc) in Communication and Media",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "PR manager, press officer or communication adviser",
      "Media analyst or media producer",
      "Marketer or brand manager",
      "Journalist or editor",
      "Policy maker or academic researcher",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "15 March 2027, 23:59 CET, for EU/EEA and non-EU/EEA applicants (Studielink opened on 1 October 2026; submit the full application in the EUR Application Portal by the deadline). Proof of English is due by 1 May 2027 for non-EU/EEA students (1 August 2027 for EU/EEA), and decisions are sent by 15 April 2027 at the latest",
    admissionRequirements: [
      "Academic entry: a Dutch VWO diploma, a Dutch HBO propedeuse, or a secondary school diploma that EUR rates as equivalent to VWO",
      "Selection: an admissions committee weighs your motivation letter (maximum two pages, on IBCoM's own template) and how you would contribute to an international classroom",
      "English language (if not exempt; test-centre tests only): IELTS Academic 7.0; TOEFL iBT 5.0 on the new scale (94 on the old scale); Cambridge C1 Advanced or C2 Proficiency 180; LanguageCert 75; PTE Academic 75. Scores may be at most two years old. Exempt with, for example, an IB with English A (SL/HL 4+) or English B HL 4+, a European Baccalaureate with English as first or second language, or at least 2.5 years of secondary school in Australia, Canada (not Quebec), Ireland, New Zealand, South Africa, the UK or the USA",
      "Documents: the motivation letter, your diploma and final grades (or a diploma statement, latest grades and penultimate-year grades), translations if not in Dutch, English, German, French, Italian or Spanish, and proof of English; €100 fee for non-Dutch diplomas",
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc International Bachelor in Psychology (IBP)",
    slug: "erasmus-university-rotterdam-bsc-psychology",
    level: "Bachelor",
    field: "Psychology",
    duration: "3 years full-time (180 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: bachelorFee(
      "€14,700",
      "the rate for bachelor's programmes at the Erasmus School of Social and Behavioural Sciences (ESSB)",
      BACHELOR_APP_FEE
    ),
    description:
      "Erasmus's English-taught psychology bachelor's is built around problem-based learning: a few lectures per course, but most of the work happens in small tutorial groups where you look up information yourself and discuss it with classmates (about eleven contact hours a week). Year one surveys the core of the field, including social, personality, biological and developmental psychology and mental health, with practicals in psychodiagnostics, communication skills and academic writing, plus methods and statistics; it ends with a historical and cross-cultural look at the discipline. Year two moves into cognitive psychology, learning, the world of work, psychometrics and further statistics, and in its last quarter you pick a specialisation: Work and Organisational Psychology, Educational Psychology, Brain and Cognition, or Clinical Psychology (emotional and affective disorders). Year three starts with a minor or exchange, continues with electives linked to Erasmus master's tracks, and returns to your specialisation for the thesis. Statistics runs through the programme, so maths matters.",
    officialProgramUrl: "https://www.eur.nl/en/bachelor/international-bachelor-psychology",
    degree: "Bachelor of Science (BSc) in Psychology",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Work and organisational psychology roles (with a master's)",
      "Educational psychology and talent-development roles (with a master's)",
      "Research and PhD routes, for example in brain and cognition",
      "Mental health care (becoming a clinical psychologist in the Netherlands needs a master's plus postdoctoral training)",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "15 January 2027, 23:59 CET, for all applicants, including all required documents and English test results (numerus fixus). Selection Assessment details are emailed on 2 February 2027, ranking numbers appear from 15 April 2027, and offers must be accepted within two weeks; places can still be offered until 15 August 2027",
    admissionRequirements: [
      "Academic entry: a Dutch VWO diploma, an HBO propedeuse or a foreign equivalent (you can apply with a diploma statement if you have not yet graduated)",
      "Numerus fixus: 600 places shared between the Dutch-taught Psychologie track (480) and the English-taught International Bachelor in Psychology (120), each with its own ranking list. The Selection Assessment combines an online knowledge test on study material sent on 2 February and questions on motivation and study approach, and your ranking also uses your grade point average. You can take part in the selection at most three times",
      "English language (if not exempt; IELTS Online and TOEFL Home Edition not accepted): TOEFL iBT 5 overall with at least 4.5 per section (old format 95, sub-scores 20); IELTS 7.0 with at least 6.0 per section; Cambridge C1 Advanced 180 or C2 Proficiency 200; LanguageCert 70 (65 per section); PTE Academic 70 (65 per section). Results must be uploaded with the application",
      ESSB_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc International Bachelor Econometrics and Operations Research",
    slug: "erasmus-university-rotterdam-bsc-econometrics-and-operations-research",
    level: "Bachelor",
    field: "Econometrics",
    duration: "3 years full-time (180 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: bachelorFee(
      "€14,700",
      "the rate for bachelor's programmes at Erasmus School of Economics (ESE)",
      BACHELOR_APP_FEE
    ),
    description:
      "Rotterdam is where modern econometrics took shape, at the Econometric Institute co-founded by Nobel laureate Jan Tinbergen, and this international bachelor's teaches you to answer real-world questions with mathematics, statistics, data and programming. Each year has four blocks of two or three courses. Year one builds the foundation in mathematics, statistics, economics and programming, introduces operations research and optimisation, and ends with a milestone project; teaching mixes lectures with tutorials of about 30 students. Year two deepens mathematics, statistics, econometrics and optimisation, with more independent work and another project on open-ended problems. The first half of year three is open for a minor, electives, an exchange or an internship; in the second half you take one of four majors (Analytics and Operations Research in Logistics, Data Science for Econometrics, Econometrics, or Quantitative Finance) with a seminar and your bachelor thesis. The programme is not a numerus fixus but every applicant goes through rolling selection.",
    officialProgramUrl:
      "https://www.eur.nl/en/bachelor/international-bachelor-econometrics-and-operations-research",
    degree: "Bachelor of Science (BSc) in Econometrics and Operations Research",
    areaOfInterest: "Mathematics & Physical Sciences",
    careerOutcomes: [
      "Quantitative analyst at an investment bank, insurer or asset manager",
      "Economist at a central bank or government agency",
      "Marketing research or consultancy roles",
      "Logistics and operations research specialist (for example timetabling and planning algorithms)",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "Non-EU/EEA applicants: 1 April 2027 (the earlier date allows time for a Dutch residence permit); EU/EEA applicants: 1 May 2027. Applications opened on 1 November 2026. Register in Studielink and submit your documents and €100 fee in the EUR Admission Portal; the Selection Committee reviews applications on a rolling basis and replies within six weeks",
    admissionRequirements: [
      ESE_BACHELOR_DIPLOMA,
      "Mathematics: a background comparable to VWO Mathematics B. If your school maths is not at that level, submit an entrance exam: OMPT-D (other OMPT types are not accepted), or a VWO state exam, Boswell-Bèta or CCVX certificate in Wiskunde B. Re-sits are not accepted, only the first attempt counts",
      "Selection: a committee reviews your secondary school performance (including any maths entrance exam) and other criteria; meeting the minimum requirements does not guarantee a place",
      ESE_BACHELOR_ENGLISH,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Management of International Social Challenges (MISOC)",
    slug: "erasmus-university-rotterdam-bsc-management-of-international-social-challenges",
    level: "Bachelor",
    field: "Public Administration",
    duration: "3 years full-time (180 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: bachelorFee(
      "€14,700",
      "the rate for bachelor's programmes at the Erasmus School of Social and Behavioural Sciences (ESSB)",
      BACHELOR_APP_FEE
    ),
    description:
      "MISOC is an English-taught public administration bachelor's about how public and international organisations analyse and manage social challenges that cross borders. Year one introduces policy, management and organisation, governance and research design alongside core disciplines, with courses such as Sociology, Global Challenges, Organisation and Management, International Law and Political Science. Year two moves to advanced public policy, management and research methods plus background courses on international social challenges. In year three you choose a minor in a neighbouring field, an exchange at one of 76 partner universities (limited places) or an internship in the Netherlands or abroad, take specialised courses in global governance, management and public policy, and write a bachelor's thesis. Expect about 12 contact hours a week plus preparation. Students regularly take part in ConSiMium, a Model European Council. Maths is not an entry requirement, although the programme includes statistics.",
    officialProgramUrl: "https://www.eur.nl/en/bachelor/management-international-social-challenges",
    degree: "Bachelor of Science (BSc) in Public Administration",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Policy officer in local, national or international public organisations",
      "Roles in international and non-governmental organisations dealing with social challenges",
      "Researcher or analyst",
      "Further study: master's programmes in public policy, international relations or development",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "1 April 2027, 23:59 CET, for EU/EEA and non-EU/EEA applicants (applications opened in October 2026; applying early is advised). English test results must be submitted with the application by 1 April and cannot be added later. Places freed by declined offers may be offered between April and the end of June 2027",
    admissionRequirements: [
      "Academic entry: a Dutch VWO diploma or a foreign equivalent (you can apply with a diploma statement if not yet graduated)",
      "Selection: there are more applicants than places, and an Admission Board assesses every application against the applicant pool on the basis of your documents; an online questionnaire is part of the study choice check",
      "English language (if not exempt; IELTS Online and TOEFL Home Edition not accepted): TOEFL iBT 4.5 overall with at least 4.5 per section (old format 90, sub-scores 20); IELTS 6.5 with at least 6.0 per section; Cambridge C1 Advanced 180 or C2 Proficiency 200; LanguageCert 70 (65 per section); PTE Academic 70 (65 per section). Exempt with at least 2.5 years of English-medium secondary school in the USA, UK, Canada (not Quebec), Ireland, Australia, New Zealand or South Africa",
      ESSB_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Liberal Arts and Sciences (Erasmus University College)",
    slug: "erasmus-university-rotterdam-bsc-liberal-arts-and-sciences",
    level: "Bachelor",
    field: "Liberal Arts and Sciences",
    duration: "3 years full-time (180 ECTS)",
    campus: "Erasmus University College, central Rotterdam",
    tuitionNote:
      "Tuition fee for 2027/2028: €17,800 a year for non-EU/EEA students (Erasmus University College rate). EU/EEA, Swiss and Surinamese nationals who qualify pay EUC's increased statutory fee of €6,000. EUC's 2027-2028 cost overview also estimates first-year housing at about €885 a month (EUC arranges housing close to the college for first-years who apply and accept by the first deadline, and housing is mandatory unless you get a waiver), insurance about €660 a year, daily expenses about €5,400 a year, books about €250 in year one and about €1,000 a year later, and a €100 application fee for non-Dutch diplomas. Fees are set per year, so later years may be higher. Source: EUR tuition fees 2027-2028 and EUC costs page (eur.nl)",
    description:
      "Erasmus University College is EUR's small, selective liberal arts and sciences college in the centre of Rotterdam, taking about 218 first-year students a year. Year one combines eight Academic Core courses (academic skills, methodology and research design across fields), three electives to test your interests, a year-long Personal Development Track with mentoring, and a Basestone project that prepares you for the thesis; at the end of the year you declare a major. In years two and three you go deep in a major from one of four departments (Economics and Business, Humanities, Life Sciences, or Social and Behavioural Sciences) or an interdepartmental major, while keeping room for a minor and electives, and you finish with a bachelor thesis. First-year students live together in EUC housing near the college.",
    officialProgramUrl: "https://www.eur.nl/en/bachelor/liberal-arts-and-sciences",
    degree: "Bachelor of Science (BSc) in Liberal Arts and Sciences",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Business consultant or project manager",
      "Data analyst or economist",
      "Policy adviser",
      "Researcher, or (after further study) lawyer, psychologist or medical doctor",
      "Entrepreneur",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "Regular deadline 15 January 2027 (decision by 15 February 2027); final deadline 1 May 2027 (decision by 31 May 2027). Applications opened on 1 October 2026, and after the regular deadline EUC evaluates applications as they arrive, so earlier is better. Any extra test results (maths, English, SAT/ACT) must be included when you apply",
    admissionRequirements: [
      "Academic entry: you must meet both EUR's minimum requirements and EUC's own grade, mathematics and English requirements for your diploma (listed per diploma type, for example an American high school diploma with GPA 3.0 and four APs scoring 3+, or three A Levels at ABB)",
      "Selection: grades plus a motivation letter, followed by an online interview for applicants who pass the written stage; EUC looks for curiosity and motivation, not only numbers",
      "Mathematics: if your diploma does not meet EUC's maths requirement, an OMPT-A score of at least 70% (under two years old) is accepted",
      "English language (if not exempt; test-centre tests only, no Duolingo): TOEFL iBT 5 with at least 4.5 per section (old scale 100, sub-scores 20); IELTS Academic 7.0 with at least 6.0 per section; Cambridge C1 Advanced or C2 Proficiency 185; PTE Academic 75 (65 per section); LanguageCert 75 (65 per section). Scores must be under two years old",
    ],
  },

  // ---------- Master's ----------
  {
    ...UNIVERSITY,
    name: "MSc Strategic Management",
    slug: "erasmus-university-rotterdam-msc-strategic-management",
    level: "Master",
    field: "Business Administration",
    duration: "1 year full-time (60 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: masterFee("€28,000", "the rate for master's programmes at Rotterdam School of Management (RSM)"),
    description:
      "RSM's MSc in Strategic Management trains you to analyse and shape the direction of companies. The autumn core covers competitive and corporate strategy, research methods and the RSM Strategy Case Project, a consulting assignment where teams apply the analytical tools used by leading strategy consultancies. In spring you pick three electives from thematic tracks such as consulting (strategic management consulting, quantitative foundations, client engagement), corporate and global strategy (global strategy, strategic decision-making, M&As, corporate venturing, corporate political strategy) and entrepreneurial strategy, and you can mix tracks. Teaching combines lectures with team-based cases, presentations and skills training, often with guest speakers who are programme alumni, and you graduate with an individual thesis in strategic management. The programme has a maximum number of applications, and RSM notes that it often fills quickly.",
    officialProgramUrl: "https://www.eur.nl/en/master/strategic-management",
    degree: "Master of Science (MSc) in Strategic Management",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Strategy or management consultant",
      "Strategy and business development roles at multinational enterprises",
      "Roles in start-ups and entrepreneurial ventures",
      "Government, regulatory or non-profit organisations",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "Applications opened on 1 October 2026 and close on 15 May 2027, or earlier as soon as the programme reaches its maximum number of applications, for EU/EEA and non-EU/EEA applicants alike. Admission is rolling, so apply early",
    admissionRequirements: [RSM_MASTER_DIPLOMA, RSM_MASTER_GMAT, RSM_MASTER_ENGLISH, RSM_MASTER_APPLICATION],
  },
  {
    ...UNIVERSITY,
    name: "MSc Marketing Management",
    slug: "erasmus-university-rotterdam-msc-marketing-management",
    level: "Master",
    field: "Marketing",
    duration: "1 year full-time (60 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: masterFee("€28,000", "the rate for master's programmes at Rotterdam School of Management (RSM)"),
    description:
      "RSM's MSc in Marketing Management is a practical, research-driven programme on how marketing strategy and tactics drive business performance. The core covers consumer behaviour, consumer marketing research and marketing strategy, with thesis-development courses and a thesis clinic leading to an individual thesis on a topic of your choice. You then follow one of two elective tracks: Brand and Product Management (advertising and communication, international product management, choice architecture, neuromarketing, brand development, customer experience and consumer psychology with emerging technologies) or Digital Marketing and Analytics (marketing analytics, pricing, customer centricity, platform marketing, digital marketing strategy and the study of errors in human judgement). Besides lectures you work in small teams on business cases, presentations and skills training, with visiting lecturers and practitioners. The programme has a maximum number of applications.",
    officialProgramUrl: "https://www.eur.nl/en/master/marketing-management",
    degree: "Master of Science (MSc) in Marketing Management",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Brand or product manager",
      "Market researcher",
      "Account manager, media planner or advertising strategist",
      "Category manager",
      "Marketing consultant",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "Applications opened on 1 October 2026 and close on 15 May 2027, or earlier if the programme reaches its maximum number of applications, for EU/EEA and non-EU/EEA applicants alike",
    admissionRequirements: [RSM_MASTER_DIPLOMA, RSM_MASTER_GMAT, RSM_MASTER_ENGLISH, RSM_MASTER_APPLICATION],
  },
  {
    ...UNIVERSITY,
    name: "MSc Economics and Business: Financial Economics",
    slug: "erasmus-university-rotterdam-msc-financial-economics",
    level: "Master",
    field: "Finance",
    duration: "1 year full-time (60 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: masterFee("€22,800", "the rate for master's programmes at Erasmus School of Economics (ESE)"),
    description:
      "Financial Economics is a specialisation of ESE's MSc in Economics and Business, split roughly equally between corporate finance, investments and financial innovation. The year runs in five eight-week blocks. In the first two blocks you choose six electives from a list that includes advanced corporate finance and strategy, asset pricing, money, credit and banking, advanced investments, corporate governance, blockchain and cryptocurrencies, financial risk management, behavioural finance, fixed income and portfolio management, empirical methods and sustainable finance. Blocks three and four are two intensive seminars where you present literature, analyse cases and debate, and the final block is an individually supervised thesis; a workshop on sustainable finance and business ethics is also part of the year. Cases mirror professional practice, for example valuing a company and building an acquisition and bidding strategy with input from private equity investors and investment bankers. You graduate with an MSc in Economics and Business.",
    officialProgramUrl: "https://www.eur.nl/en/master/financial-economics",
    degree: "Master of Science (MSc) in Economics and Business (Financial Economics specialisation)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Banking roles (investment, corporate or commercial banking)",
      "Asset management or private equity analyst",
      "Finance roles at multinationals or insurers",
      "Central bank or treasury economist",
      "Digital or financial consultancy",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: ESE_MASTER_DEADLINE,
    admissionRequirements: [ESE_MASTER_DIPLOMA, ESE_MASTER_ENGLISH, ESE_MASTER_DOCS],
  },
  {
    ...UNIVERSITY,
    name: "MSc Economics and Business: Data Science and Marketing Analytics",
    slug: "erasmus-university-rotterdam-msc-data-science-and-marketing-analytics",
    level: "Master",
    field: "Data Science",
    duration: "1 year full-time (60 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: masterFee("€22,800", "the rate for master's programmes at Erasmus School of Economics (ESE)"),
    description:
      "This ESE specialisation is half computer science, machine learning and AI and half marketing and business, aimed at using data to solve real commercial problems. No advanced programming background is assumed: block one has three 4-ECTS core courses in computer and data science that lay the groundwork. Blocks two and three are intensive, full-time seminars where you learn current machine-learning and AI methods and apply them to business cases, such as building personalised product recommendations, identifying where a customer is in the buying process, and delivering the right information at the right moment. Block four adds a final course and an elective, and blocks four and five are given to an independent master thesis supervised by a faculty member. You graduate with an MSc in Economics and Business.",
    officialProgramUrl: "https://www.eur.nl/en/master/data-science-and-marketing-analytics",
    degree: "Master of Science (MSc) in Economics and Business (Data Science and Marketing Analytics specialisation)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Data scientist",
      "Data or marketing analyst",
      "Consultant (analytics and strategy)",
      "Analytics roles in retail, finance and technology companies",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: ESE_MASTER_DEADLINE,
    admissionRequirements: [ESE_MASTER_DIPLOMA, ESE_MASTER_ENGLISH, ESE_MASTER_DOCS],
  },
  {
    ...UNIVERSITY,
    name: "MSc Economics and Business: Health Economics",
    slug: "erasmus-university-rotterdam-msc-health-economics",
    level: "Master",
    field: "Health Economics",
    duration: "1 year full-time (60 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: masterFee("€22,800", "the rate for master's programmes at Erasmus School of Economics (ESE)"),
    description:
      "Health Economics is an ESE specialisation of the MSc in Economics and Business, taught with the Erasmus School of Health Policy and Management, that uses economic tools to analyse, evaluate and improve health care systems. Over six blocks you take 34 ECTS of core courses (applied microeconometrics, the economics and financing of health care systems, the economics of health and health care, health technology assessment, public health economics and a health economics seminar), two electives worth 10 ECTS chosen from topics such as advanced health economic modelling, competition in health care markets, choice modelling, global health economics, behavioural decision theory, pharmaceutical pricing and market access, and health and economic development, and a 16-ECTS individual thesis written from block four onwards. Applicants without a strong economics and business background may be better suited to EUR's Health Economics, Policy and Law master's at ESHPM. You graduate with an MSc in Economics and Business.",
    officialProgramUrl: "https://www.eur.nl/en/master/health-economics",
    degree: "Master of Science (MSc) in Economics and Business (Health Economics specialisation)",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "Health economics consultant",
      "Market access or pricing roles in the pharmaceutical industry",
      "Policy adviser at a ministry, health authority or international organisation (for example WHO or World Bank)",
      "Analyst at a health insurer or hospital",
      "Researcher or PhD candidate",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: ESE_MASTER_DEADLINE,
    admissionRequirements: [ESE_MASTER_DIPLOMA, ESE_MASTER_ENGLISH, ESE_MASTER_DOCS],
  },
  {
    ...UNIVERSITY,
    name: "LLM International and European Union Law",
    slug: "erasmus-university-rotterdam-llm-international-and-european-union-law",
    level: "Master",
    field: "Law",
    duration: "1 year full-time (60 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: masterFee("€22,800", "the rate for master's programmes at Erasmus School of Law (ESL)"),
    description:
      "Erasmus School of Law's one-year LLM examines how economic integration within the European Union and internationally turns into law, and what that means for the rule of law, democracy and human rights. You specialise in one of two tracks. European Union Law prepares you for public or private-sector work on EU economic law, with electives such as EU competition law, the law of the euro and financial market integration, and legal protection in the EU. International Law looks at public power exercised by international and transnational institutions, with courses in human rights, international criminal law and procedure, international economic law, and international law and global governance; it suits careers in international organisations, ministries, human rights work or international law firms dealing with trade law. The aim is that you can give well-founded legal advice on international and EU law to public and private clients.",
    officialProgramUrl: "https://www.eur.nl/en/master/international-and-european-union-law",
    degree: "Master of Laws (LLM), International and European Union Law",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Legal or policy adviser at a national ministry",
      "Civil servant at European or international institutions",
      "Diplomat",
      "European or international consulting and lobbying",
      "Lawyer at an international law firm",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "Non-EU/EEA applicants who need a visa must be unconditionally admitted by 1 July 2027, 12:00 (CEST), meaning all documents (certified degree, English proof and so on) have been received and approved by then; EU/EEA applicants by 1 August 2027, 12:00 (CEST). Applicants who want a scholarship should start their application before 1 April 2027. Late applications are reviewed only with the programme director's approval",
    admissionRequirements: [
      "Academic background: a bachelor's degree in law from a recognised university; applicants with other bachelor's degrees can be considered if they passed a sufficient number of law courses",
      "English language: IELTS 6.5 with at least 6.0 per section; TOEFL iBT 4.5 with at least 4.5 per part; or Cambridge C1 Advanced (grade C or higher) or C2 Proficiency. Applicants whose earlier degree was taught in English may submit proof instead of a test (ESL may still ask for a score); non-EU students who completed their education in Australia, Canada (not Quebec), Ireland, New Zealand, the UK or the USA are exempt",
      "Documents: certified copies of your law diploma and transcript (online and in hard copy, or sent digitally by your university's registrar), proof of English, a CV and an original signed letter of recommendation, with certified English translations where needed. Apply through Studielink and the EUR Admission Portal",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MA Media Studies: Media & Creative Industries",
    slug: "erasmus-university-rotterdam-ma-media-and-creative-industries",
    level: "Master",
    field: "Media Studies",
    duration: "1 year full-time (60 ECTS)",
    campus: WOUDESTEIN,
    tuitionNote: masterFee("€22,800", "the rate for master's programmes at the Erasmus School of History, Culture and Communication (ESHCC)"),
    description:
      "Media & Creative Industries is a specialisation of ESHCC's master in Media Studies for bachelor graduates with an international outlook and an entrepreneurial mindset. You learn to trace, analyse and respond to key developments and challenges in the media and creative industries, working on practical assignments based on real companies, debates that show different perspectives, and guest lectures from professionals. Courses include Management of Media and Creative Industries, Globalization and Media Industries, Audience Engagement and media research methods, plus small research workshops and elective seminars on themes such as innovating the music business or disruptions in the film industry (places are limited and allocated first come, first served). The year ends with a master thesis; past topics include fan participation in cancel culture, female characters in teen dramas, Instagram and well-being during crises, and the resilience of the live music industry.",
    officialProgramUrl: "https://www.eur.nl/en/master/media-creative-industries",
    degree: "Master of Arts (MA) in Media Studies",
    areaOfInterest: "Literature, Language, & Culture",
    careerOutcomes: [
      "Management or marketing roles in media production and the creative industries",
      "Communication, PR or advertising professional",
      "Media or market researcher",
      "Consultant",
      "Founder of a creative business",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "Non-EU/EEA applicants: 15 April 2027; EU/EEA applicants: 15 May 2027 (applications opened on 1 October 2026 in Studielink and must be submitted in the EUR Application Portal by the deadline). Admission is rolling, with decisions by 1 July 2027 at the latest; non-EU/EEA students must submit proof of English by 1 May 2027",
    admissionRequirements: [
      "Academic background: a research-university bachelor's in the social sciences or humanities, with basic knowledge of media and communication and of social-scientific research methods",
      "Selection criteria: motivation, CV, average grade and international background",
      "English language (if not exempt; test-centre tests only): IELTS Academic 7.0 with at least 6.5 per section; TOEFL iBT 5.0 with at least 4.5 per section (old scale 100, sub-scores 23); Cambridge C1 Advanced or C2 Proficiency 185; LanguageCert 75 (70 per section); PTE Academic 75 (66 per section). Scores may be at most two years old. Exempt with an entirely English-taught bachelor's from Australia, Canada, Ireland, New Zealand, South Africa, the UK or the USA, or as a native speaker from those countries with 2.5 years of English-medium secondary school there",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MA in Development Studies (ISS)",
    slug: "erasmus-university-rotterdam-ma-development-studies",
    level: "Master",
    field: "Development Studies",
    duration: "12 months full-time (60 ECTS)",
    campus: "International Institute of Social Studies (ISS), The Hague",
    tuitionNote:
      "Tuition fee for 2027/2028: €21,000 for the whole programme, the same for EU/EEA and non-EU/EEA students, because the MA is a privately funded (post-initial) programme without government funding. ISS's 2027-2028 financial overview adds about €254 in immigration fees (non-EU residents), about €715 for mandatory health insurance and €13,800 in living costs for 12 months (€1,150 a month, the amount Dutch law requires you to show), for a total of about €35,769. Fees must be paid before the programme starts. An Early Bird Discount is available for applications by 1 May 2027, and ISS offers scholarships including the ISS Global Impact Scholarship. Source: ISS fees and costs page (iss.nl)",
    description:
      "The International Institute of Social Studies (ISS) is part of Erasmus University Rotterdam but teaches all its classes at its own institute in The Hague. Its one-year, 60-ECTS programme combines 40 ECTS of coursework with a 20-ECTS thesis in four ten-week blocks, each with eight teaching weeks, an exam week and a week for extracurricular activities. Block one has three general courses: Histories and Theories of Development, Grand Challenges and Societal Transformations, and Doing Development Research. In blocks two and three you choose electives and research-methodology courses, and you can follow one of five pathways, such as Development Economics, by taking two designated courses and writing a thesis on the same theme; the pathway then appears on your degree certificate. You remain free to mix electives across themes instead.",
    officialProgramUrl: "https://www.eur.nl/en/master/development-studies",
    degree: "Master of Arts (MA) in Development Studies",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Public-sector policy or planning officer",
      "Programme officer at an NGO or humanitarian organisation",
      "Roles in international development organisations",
      "Researcher or PhD candidate",
    ],
    intake: "September 2027",
    applicationDeadline:
      "1 July 2027 for EU/EEA and non-EU/EEA applicants (registration in Studielink opened in early October 2026; finish the application in the EUR Admission Portal). Apply by 1 May 2027 for the Early Bird Discount, which can be combined with the ISS Global Impact Scholarship; external scholarship deadlines are often much earlier",
    admissionRequirements: [
      "Academic background: a bachelor's in the social sciences or equivalent from a recognised university, of at least three years, with at least a lower second (2.2), B or equivalent and preferably an upper second (2.1) or B+. Applicants from India need a degree from a NAAC A-rated university (otherwise an MA), and applicants from Bangladesh, Bhutan, Nepal and Pakistan need an MA degree",
      "Work experience: relevant professional experience is generally expected and counts in your favour, but recent graduates with a relevant background are also considered",
      "English language (not required for native speakers from Australia, Canada, Ireland, New Zealand, the UK or the USA): IELTS Academic 6.5 overall, or TOEFL iBT 92 (taken before 21 January 2026) or 4.5 (taken after), or TOEFL paper-based 580; tests at most two years old. You can be conditionally admitted before your test result arrives, but a satisfactory score is needed before the programme starts",
      "Documents: transcripts with grading explanation and certified copies of degrees (with certified translations), English proof, two reference letters (at least one academic), a motivation statement of about 800 words and a CV",
    ],
  },
];
