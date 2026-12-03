import type { Program } from "../../programs";

// University of Amsterdam (UvA), Amsterdam, the Netherlands: 7 English-taught bachelor's programmes and 8 English-taught
// master's programmes/tracks, chosen for their popularity with international students (psychology, economics,
// business, econometrics, communication science, PPLE, European studies, AI, data science, finance, international
// business, persuasive communication, international relations and public international law).
// Sources (viewed 3 December 2026):
// - Programme pages on uva.nl (https://www.uva.nl/en/bachelors/bachelorsprogrammes/... and
//   https://www.uva.nl/en/masters/masters-programmes/...): facts & figures (degree, credits, start, campus), study
//   programme, careers/after-graduation, application & admission and tuition-fee subpages, linked per programme below
// - UvA Enrolment Provisions 2027-2028 (English translation), Chapter 3 (statutory fees) and Appendix 1 (institutional
//   fees per faculty for non-EEA students):
//   https://cdn.sanity.io/files/0ope76lk/production/5e0520b166198585d8674ff5c69c0c74bf2115ed.pdf
//   (linked from https://www.uva.nl/en/education/fees-and-funding/tuition-fees)
// - Applying for a Bachelor's programme (UvA-wide bachelor deadlines, English test scores 2027-2028, €100 fee):
//   https://www.uva.nl/en/education/admissions/applying-for-a-bachelors-programme
// - PPLE College (fees 2027-2028, entry requirements, English scores, application guide): https://pple.uva.nl/how-to-apply
// - Faculty of Science master's English requirements:
//   https://www.uva.nl/en/masters/masters-programmes/artificial-intelligence/application-and-admission/english-language-requirements
// - Graduate School of Social Sciences English requirements:
//   https://www.uva.nl/en/organisation/faculty-of-social-and-behavioural-sciences/education/masters-social-sciences/english-language-proficiency
// Fees are UvA's institutional rates for 2027/2028 (the year these September 2027 applications are for), payable by
// students without an EU/EEA, Swiss or Surinamese nationality. They are set per faculty (and for some programmes per
// school), so they differ between programmes. The statutory fee for EU/EEA students in 2027/2028 is €2,771 a year
// according to the Enrolment Provisions; UvA's tuition-fee web page still listed €2,694 when checked, so the
// provisions document (adopted 25 August 2026) is used here.

const UNIVERSITY = {
  universitySlug: "university-of-amsterdam",
  universityName: "University of Amsterdam",
  country: "Netherlands",
  language: "English",
  programType: "Full-time",
} as const;

const ROETERSEILAND = "Roeterseiland campus, Amsterdam";
const SCIENCE_PARK = "Science Park, Amsterdam";

const FEE_SOURCE = "Source: UvA Enrolment Provisions 2027-2028";

const STATUTORY =
  "EU/EEA, Swiss and Surinamese nationals who meet the Dutch legal conditions pay the statutory fee instead: €2,771 for full-time study in 2027/2028";

const COSTS =
  "Housing, insurance, books, a laptop and living costs come on top, and Amsterdam's housing market is tight (UvA has only a limited number of rooms for international students, so start your search early)";

const BACHELOR_APP_FEE =
  "Applicants with a non-Dutch diploma pay a non-refundable €100 application fee once per academic year, even if they apply to more than one UvA bachelor's";

const MASTER_APP_FEE =
  "Applicants with a non-Dutch bachelor's degree pay a non-refundable €100 application fee once per academic year (no fee if you hold a Dutch bachelor's)";

function bachelorFee(amount: string, faculty: string) {
  return `Institutional tuition fee (non-EU/EEA students) for 2027/2028: ${amount} a year, the rate for bachelor's programmes at UvA's ${faculty}. ${STATUTORY}. The fee is set per academic year, so later years may be higher. ${BACHELOR_APP_FEE}. ${COSTS}. ${FEE_SOURCE}`;
}

function masterFee(amount: string, rateNote: string, extra = "") {
  return `Institutional tuition fee (non-EU/EEA students) for 2027/2028: ${amount} a year, ${rateNote}. ${STATUTORY}. ${MASTER_APP_FEE}.${extra ? ` ${extra}.` : ""} ${COSTS}. ${FEE_SOURCE}`;
}

// ---------- Bachelor's (shared) ----------

const BACHELOR_INTAKE =
  "September 2027 (the academic year starts on 1 September; first-year introduction events run in the second half of August, and your tuition fee must reach UvA by 31 August)";

const BACHELOR_DIPLOMA =
  "Academic entry: a secondary school diploma that UvA rates as equivalent to the Dutch pre-university (VWO) diploma. UvA's online diploma finder lists the conditions for each country and diploma type, and UvA notes that the Dutch starting level is often one or two years above school-leaving level outside Western Europe, so check your diploma early. Diplomas not in the finder are assessed individually";

const BACHELOR_ENGLISH =
  "English language (UvA bachelor's requirement for 2027/2028): IELTS Academic 6.5 overall with at least 6.0 in every section; TOEFL iBT 92 overall with at least 22 per section (0-120 scale) or 4.5 overall on the 1-6 scale (Reading 4.5, Listening 5.0, Speaking 4.0, Writing 4.5); Cambridge C1 Advanced 175 (170 per section) or C2 Proficiency 180 (170 per section); PTE Academic 71 (65 per section) or LanguageCert Academic 70 (65 per section). Tests must be under two years old at the 1 September start, and online or home versions such as IELTS Online, IELTS Indicator, TOEFL Home Edition and MyBest scores are not accepted. You are exempt with fully English-taught secondary education in Australia, Canada (outside Quebec), Ireland, New Zealand, the UK or the USA, an IB Diploma with English as an exam subject, a European Baccalaureate with English as first or second language (final mark 6 or higher), or a French BFI/OIB diploma (British/American section)";

const BACHELOR_DOCS =
  "Application file (uploaded in UvA's portal SIS after you register in Studielink): diplomas and transcripts (or your latest grades plus a school statement of expected results), an English test certificate if required, and a CV";

const FEB_MATHS =
  "Mathematics: your school diploma must include mathematics as a final-exam subject with a passing grade, at the level the diploma finder sets for your country. If you fall short, UvA accepts certain mathematics certificates (for example from CCVX, James Boswell Bèta, the Korteweg-de Vries Institute or the OMPT-F online test with at least 60%)";

const FEB_NF_DEADLINE =
  "15 January 2027 for the English track, for EU/EEA and non-EU/EEA applicants alike (also the scholarship deadline). Register in Studielink, submit your full application in SIS within 14 days, and sign up for an online selection-test date by the same 15 January deadline. Ranking numbers are released on 15 April 2027, after which you have 14 days to accept an offer";

const FEB_BSA =
  "Progress rule: UvA's binding study advice (BSA) for this programme requires at least 48 of the 60 first-year ECTS";

const OPEN_BACHELOR_DEADLINE =
  "1 May 2027 is the final deadline for all applicants. UvA strongly advises applying by 1 April 2027 if you need a visa or UvA Housing (applications after 1 April may be too late to arrange immigration and housing), and non-EU/EEA applicants must have their English test result in by 1 April 2027 (EU/EEA by 1 May 2027). Register in Studielink at least a week before the deadline";

// ---------- Master's (shared) ----------

const MASTER_INTAKE = "September 2027 (the academic year starts on 1 September)";

const FEB_MASTER_DEADLINE =
  "For applicants with an international (non-Dutch) degree: non-EU/EEA applicants by 15 January 2027 if applying for a scholarship, otherwise by 1 April 2027 (the deadline for anyone who needs a visa and/or UvA Housing); EU/EEA applicants by 1 April 2027 if they want UvA Housing, otherwise by 1 May 2027. Register in Studielink and submit your full application in SIS before your deadline. Once admitted, the tuition fee is due by 31 August 2027";

const FEB_MASTER_ENGLISH =
  "English language: IELTS Academic 6.5 overall with at least 6.5 in Speaking and Writing and 6.0 in Reading and Listening; TOEFL iBT 92 overall with at least 22 per section (0-120 scale) or 4.5 on the 1-6 scale (Reading 4.5, Listening 5.0, Speaking 4.0, Writing 4.5); Cambridge C1 Advanced 175 (170 per skill) or C2 Proficiency 180 (170 per skill); LanguageCert Academic 70 (65 per section); PTE Academic 71 (65 per section). Only in-centre tests count, and for September 2027 the test must be taken on or after 1 September 2025. Exempt: previous education in the Netherlands, Australia, Canada (except Quebec), Ireland, New Zealand, South Africa, the UK or the USA";

const FEB_MASTER_DOCS =
  "Application file in SIS: bachelor's diploma (graduation by 31 August 2027) or current transcript, a self-made summary of relevant courses (topics, credits, assessment and reading list), English test, GMAT/GRE result, a GPA calculation, a motivation letter of at most one A4 page and a CV";

const SCIENCE_MASTER_ENGLISH =
  "English language (Faculty of Science rate for this programme): IELTS Academic 7.0 overall with at least 6.5 in every section; TOEFL iBT 100 overall with at least Listening 22, Reading 24, Writing 24 and Speaking 25 (0-120 scale) or 5.0 overall with 5.0 in every section (1-6 scale); Cambridge C2 Proficiency (any passing score) or C1 Advanced 185 with at least 180 per section. Only in-centre tests count, and scores may be at most two years old when you apply. Exempt: a bachelor's from a Dutch university, or a complete degree programme from a recognised institution in the UK, Ireland, Malta, the USA, Canada (not French-taught), South Africa, Singapore, Australia or New Zealand. Your English result is due by the application deadline";

const SCIENCE_MASTER_DOCS =
  "Application file in SIS: an English motivation letter (max. 500 words), an English CV including secondary school, bachelor's transcript and diploma (or graduation statement plus a list of final-year courses), a summary of your bachelor's thesis or project, the email addresses of two referees (their letters must arrive within two weeks of applying), and proof of English";

const SCIENCE_GPA =
  "Minimum grade average: 6.5 on the Dutch scale (3.0 on a US 4-point scale, or a British upper second-class degree), weighted by course load. Only formal university credits count; online courses and work experience do not replace the required course credits";

const GSSS_ENGLISH =
  "English language (Graduate School of Social Sciences): IELTS Academic 7.0 overall with at least 6.5 in every section; TOEFL iBT 100 overall with at least Reading 24, Listening 22, Writing 24 and Speaking 25 (0-120 scale) or 5 overall with 5 in every section (1-6 scale); Cambridge C1 Advanced or C2 Proficiency 185 (180 per section); LanguageCert Academic SELT 75 (70 per section); PTE Academic 76 (71 per section). The test may be at most two years old and must be in your file when you apply. Automatically exempt: nationals of the USA, Australia, the UK, English-speaking Canada, Ireland or New Zealand, graduates of an English-taught bachelor's from those countries, and holders of a Dutch research-university bachelor's";

export const universityOfAmsterdamPrograms: Program[] = [
  // ---------- Bachelor's ----------
  {
    ...UNIVERSITY,
    name: "BSc Psychology",
    slug: "university-of-amsterdam-bsc-psychology",
    level: "Bachelor",
    field: "Psychology",
    duration: "3 years full-time (180 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: bachelorFee("€16,670", "Faculty of Social and Behavioural Sciences"),
    description:
      "UvA's psychology bachelor's gives you a tour of the whole discipline before you narrow down. Year one covers neuropsychology, social, developmental, work and organisational and clinical psychology alongside research methods, statistics and academic writing, and ends with a first-year thesis. In year two you learn to turn a psychological question into a study, analyse the data and report on it, practise communication skills, and then pick a major such as Work and Organisational Psychology, Psychological Methods, Brain and Cognition, Social Psychology, Clinical Psychology or Clinical Developmental Psychology. Year three centres on your bachelor's thesis, followed by a second major, a minor or an exchange semester. Lectures, study materials and exams are in English for everyone; the English and Dutch tracks differ only in the language of tutorials. First-year students have a mentor who is also their practical-group tutor, with extra support continuing into year two, exams come roughly every four weeks, and UvA expects about 42 hours of study a week. Basic maths matters because statistics runs through all three years.",
    officialProgramUrl: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/psychology",
    degree: "Bachelor of Science (BSc) in Psychology",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Organisational adviser or consultant",
      "Researcher at a university, research institute or company",
      "Trainer or coach",
      "HR, marketing or education roles (many psychology jobs require a master's)",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "15 January 2027 for all applicants (numerus fixus programme; Studielink opened on 1 October 2026). Register in Studielink and complete your application file and €100 fee in SIS, then take part in the selection. Ranking numbers appear in Studielink on 15 April 2027, and offers must be accepted within 14 days. English test results are due by 1 April 2027 and mathematics certificates (if needed) by 1 April 2027",
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      "Mathematics: maths must be part of your final school exams with a passing grade, at least at the level of Dutch VWO Mathematics A. Missing it? UvA accepts a Mathematics A, B or C certificate from the Korteweg-de Vries Institute (UvA) or James Boswell Institute, or the online OMPT-A test with a score of at least 70%",
      "Numerus fixus: 270 places in the English track for 2027/2028. All applicants, Dutch and international, take the same selection tests on psychology content, analytical thinking and study skills, and your result sets your ranking number. You may register for at most two numerus fixus programmes in Studielink",
      BACHELOR_ENGLISH,
      BACHELOR_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Economics and Business Economics",
    slug: "university-of-amsterdam-bsc-economics-and-business-economics",
    level: "Bachelor",
    field: "Economics",
    duration: "3 years full-time (180 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: bachelorFee("€15,730", "Faculty of Economics and Business"),
    description:
      "This broad bachelor's explains the choices that individuals, firms and governments make and what those choices mean for society, from why some countries grow rich to how policy and business strategy can make an economy fairer and greener. Year one introduces mathematics, microeconomics, financial accounting and the principles of economics and business, so you can see both sides before choosing. In year two you deepen statistics and econometrics, study money, banking and international finance, and then pick a major: Economics (game theory, micro- and macroeconomics, mathematics) or Business Economics (corporate law, strategy, accounting and finance). The first semester of year three is yours to fill with an internship, an exchange, a minor or electives, and the year ends with a supervised thesis. Most courses run in eight-week blocks of six teaching weeks and two exam weeks. The English track has a numerus fixus with selection; a Dutch-language track without selection also exists.",
    officialProgramUrl:
      "https://www.uva.nl/en/bachelors/bachelorsprogrammes/economics--business-economics",
    degree: "Bachelor of Science (BSc) in Economics and Business Economics",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Financial analyst, controller or investment specialist",
      "Business or data analyst",
      "Strategy or management consultant",
      "Economic adviser or policy officer",
      "Researcher or PhD candidate",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline: FEB_NF_DEADLINE,
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      FEB_MATHS,
      "Numerus fixus: 550 places in the English track. Everyone takes an online selection test (2027 dates: Saturday 20 February or Wednesday 3 March, at set times in CET), with study materials released in Canvas about a week before",
      BACHELOR_ENGLISH,
      FEB_BSA,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Business Administration",
    slug: "university-of-amsterdam-bsc-business-administration",
    level: "Bachelor",
    field: "Business Administration",
    duration: "3 years full-time (180 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: bachelorFee("€15,730", "Faculty of Economics and Business"),
    description:
      "UvA's Business Administration bachelor's is about running organisations: strategy, marketing, finance, management, international business and digital business, with corporate social responsibility and the use of AI woven through the courses. Year one lays the foundations, including quantitative data analysis. In year two you go deeper into business functions and take courses such as International Business, Information and Data Management and Business Law and Ethics, then finish the year with your first real-life business case. The first semester of year three can be an internship, an exchange at a partner university (for example in Barcelona, Singapore, New York or Melbourne), a minor or electives chosen from 40 specialised business and economics courses. In the second semester you choose a specialisation such as Accounting and Control; Entrepreneurship, Innovation and Creativity; or The Future of Management and AI, and write your thesis. The English track is selective; a Dutch track without selection is also offered.",
    officialProgramUrl:
      "https://www.uva.nl/en/bachelors/bachelorsprogrammes/business-administration",
    degree: "Bachelor of Science (BSc) in Business Administration",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Marketer, product manager or account manager",
      "Management consultant",
      "HR adviser or strategist",
      "Accountant, controller or financial adviser",
      "Entrepreneur",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline: FEB_NF_DEADLINE,
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      FEB_MATHS,
      "Numerus fixus: 500 places in the English track. Everyone takes an online selection test (2027 dates: Wednesday 17 February or Saturday 27 February, at set times in CET)",
      BACHELOR_ENGLISH,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Econometrics and Data Science",
    slug: "university-of-amsterdam-bsc-econometrics-and-data-science",
    level: "Bachelor",
    field: "Econometrics",
    duration: "3 years full-time (180 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: bachelorFee("€15,730", "Faculty of Economics and Business"),
    description:
      "In Econometrics and Data Science you learn to build and programme mathematical and statistical models, run them on real data and explain what the results mean for a business or a government. Typical questions include how companies can raise profits sustainably, how large the human contribution to global warming is, or what a higher tobacco tax does to smoking. The programme is heavy on mathematics, statistics and programming, and it suits students who enjoy maths and want to apply it to economic problems. Unlike the economics and business bachelor's, it has no numerus fixus, so admission depends on meeting the entry requirements rather than a ranking.",
    officialProgramUrl:
      "https://www.uva.nl/en/bachelors/bachelorsprogrammes/econometrics-and-data-science",
    degree: "Bachelor of Science (BSc) in Econometrics and Data Science",
    areaOfInterest: "Data & Computer Science",
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "Non-EU/EEA applicants with a non-Dutch diploma: 1 March 2027 if applying for a scholarship, otherwise 1 April 2027 (also the deadline if you need a visa or want UvA Housing). EU/EEA applicants with a non-Dutch diploma: 1 April 2027 if you want UvA Housing, otherwise 1 May 2027. Submit your full application in SIS within 14 days of registering in Studielink; decisions usually follow within 4 to 6 weeks of a complete file. After admission you take part in UvA Matching, an online introduction to the programme",
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      FEB_MATHS,
      BACHELOR_ENGLISH,
      FEB_BSA,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Communication Science (Global Communication Science)",
    slug: "university-of-amsterdam-bsc-global-communication-science",
    level: "Bachelor",
    field: "Communication Science",
    duration: "3 years full-time (180 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: bachelorFee("€16,670", "Faculty of Social and Behavioural Sciences"),
    description:
      "Global Communication Science is the English-taught version of UvA's Communication Science bachelor's, a field in which UvA has been ranked first in the world by QS (Communication & Media Studies) for nine years running. It looks at how media and platforms shape what people see and believe in different countries and cultures, and how international organisations plan their communication. Year one combines theory with research training in statistics, content analysis, surveys and experiments, plus theme courses on Media Innovations & Society and Crises & Resilience and a skills bootcamp. Year two deepens qualitative and quantitative methods, adds themes such as Marketing & Entertainment and Health & Sustainability, and includes an advisory report and an internship at an internationally oriented organisation in the Netherlands or abroad. In year three you take electives, a minor or an exchange and carry out your own research project. You study alongside students from many different countries.",
    officialProgramUrl:
      "https://www.uva.nl/en/bachelors/bachelorsprogrammes/communication-science",
    degree: "Bachelor of Science (BSc) in Communication Science",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Communications manager or consultant",
      "Digital marketing and media strategist",
      "Journalist or press officer",
      "Communication specialist at an NGO or government body",
      "Market or communication researcher",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "1 May 2027 final deadline for applicants with international prior education, with 1 April 2027 as the advisory deadline (strongly recommended if you need a visa or UvA Housing). In Studielink, choose 'Global Communication Science', not 'Communication Science'. Non-EU/EEA applicants must submit their English test result by 1 April 2027",
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      BACHELOR_ENGLISH,
      "UvA Matching: after conditional admission, international applicants must complete the Online Programme Fit (about 28 hours of online lectures, assignments and a test, with personal advice afterwards). The 2027 sessions run 2 to 10 March, 6 to 14 April and 18 to 26 May; you cannot complete enrolment without it",
      BACHELOR_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Politics, Psychology, Law and Economics (PPLE)",
    slug: "university-of-amsterdam-bsc-politics-psychology-law-and-economics",
    level: "Bachelor",
    field: "Interdisciplinary Social Sciences",
    duration: "3 years full-time (180 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote:
      "Institutional tuition fee (non-EU/EEA students) for 2027/2028: €19,200 a year. PPLE is a government-designated small-scale, intensive programme, so Dutch and other EU/EEA students pay a higher 'differentiated' fee of €5,819 a year rather than the standard statutory rate. Fees are indexed every year. Applicants with a non-Dutch diploma pay a non-refundable €100 application fee. The Bright Minds Fund scholarship (reducing the fee to the statutory rate) is only for Dutch students who qualify for DUO's supplementary grant. Housing, insurance, books and living costs come on top. Source: UvA Enrolment Provisions 2027-2028 and PPLE College's fees page",
    description:
      "PPLE is a small, selective English-taught college inside UvA that studies society through four lenses at once: politics, psychology, law and economics. The first year is made up of interdisciplinary core courses such as Law, Justice and Morality; Politics, Power and Governance; Psychology and Society; and Economics for a Changing World, plus research-methods courses ('Doing Research') and end-of-semester integrative seminars on themes like human rights and global justice. At the end of year one you choose a major in politics, psychology, law or economics and business. In years two and three about half your work is in that major and half stays interdisciplinary, and you finish with an extensive bachelor's thesis; many students add a semester abroad. Tutorial groups are small, teaching is personal, and a 'What You Don't Learn in School' workshop series builds personal skills. PPLE sits on the Roeterseiland campus in central Amsterdam in its own new building.",
    officialProgramUrl:
      "https://www.uva.nl/en/bachelors/bachelorsprogrammes/politics-psychology-law-and-economics",
    degree: "Bachelor of Science (BSc) in Politics, Psychology, Law and Economics",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Economic or legal policy adviser (for example at a central bank or regulator)",
      "Consultant at an international consulting firm",
      "Team lead in government or the public sector",
      "Researcher at a university or international organisation",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "1 February 2027, 23:59 CET, for all applicants: register in Studielink (at least a week earlier) and upload all required documents in SIS by then. Applicants invited to round two (mid-March) submit a study plan and financial plan by 26 March 2027 (17:00 CET) and sit an online proctored entrance exam on Saturday 27 March 2027; a short voice-only interview follows. Conditional offers must be accepted within two weeks, and entry requirements must be met by 20 July 2027. Non-EU/EEA applicants who need a visa must show they meet the English requirement before 1 May 2027",
    admissionRequirements: [
      "Diploma: a school diploma equivalent to the Dutch VWO, with mathematics (and English for non-native speakers) in the final exams. PPLE publishes a list of accepted diplomas and the GPA it expects for each diploma type; higher GPAs get preference",
      "Mathematics: met through your diploma or an accepted mathematics proficiency test, with results from May 2025 or later for the September 2027 intake",
      "English language (PPLE's own, higher requirement): IELTS Academic 7.0 overall with no more than one section at 6.5 and the rest at 7.0 or higher; TOEFL iBT 100 overall with at least Reading 24, Listening 22, Writing 24 and Speaking 25 (0-120 scale) or 5 with 5 in each section (1-6 scale); Cambridge C1 Advanced or C2 Proficiency 185 (180 per section); PTE Academic 76 (71 per section); LanguageCert Academic 75 (70 per section). Tests must be under two years old at the start; your diploma can also meet the requirement if it was obtained less than two years before the start",
      "Selection in three rounds: the application file, then a study plan, financial plan and online entrance exam, then a 20-minute interview with a PPLE lecturer",
    ],
  },
  {
    ...UNIVERSITY,
    name: "BA European Studies",
    slug: "university-of-amsterdam-ba-european-studies",
    level: "Bachelor",
    field: "European Studies",
    duration: "3 years full-time (180 ECTS)",
    campus: "University Quarter (city centre), Amsterdam",
    tuitionNote: bachelorFee("€17,600", "Faculty of Humanities"),
    description:
      "European Studies covers the politics, economics and law of the European Union together with Europe's history, literature and culture, and asks how the continent's borders, languages, institutions and identities keep shifting. The first year is a broad introduction, with courses such as Constructing Europe: History, Culture and Politics and European Integration and Democracy, academic writing and research skills. You also start a modern language other than English and reach proficiency by graduation; options include Arabic, Catalan, Czech, Dutch, French, German, Hebrew, Italian, Modern Greek, Polish, Russian, Scandinavian languages, Spanish and Turkish. From year two you specialise in one of six majors: European Culture, European History, East European Studies, European Law, European Politics or European Economics. You also take Philosophy of the Humanities, and you can add a second major, a minor, electives, a semester abroad or an internship before writing your bachelor's thesis. The programme is taught in the historic University Quarter in the city centre.",
    officialProgramUrl: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/european-studies",
    degree: "Bachelor of Arts (BA) in European Studies",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Staff member at an EU or international institution",
      "Policy adviser or researcher",
      "Ministry or municipality official",
      "Lobbyist or NGO staff member",
      "Journalist or publishing and media professional",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline: `${OPEN_BACHELOR_DEADLINE}. In Studielink, pick the European Studies programme with the British flag (the Dutch-flag option is the Dutch-taught version)`,
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      BACHELOR_ENGLISH,
      "After conditional admission you confirm your place, take part in UvA Matching and send certified copies of your documents by post",
      BACHELOR_DOCS,
    ],
  },

  // ---------- Master's ----------
  {
    ...UNIVERSITY,
    name: "MSc Artificial Intelligence",
    slug: "university-of-amsterdam-msc-artificial-intelligence",
    level: "Master",
    field: "Artificial Intelligence",
    duration: "2 years full-time (120 ECTS)",
    campus: SCIENCE_PARK,
    tuitionNote: masterFee("€26,000", "the rate for two-year master's programmes at UvA's Faculty of Science (charged for each of the two years; later years may be indexed)", "The Faculty of Science runs its own tuition-fee scholarships, which have earlier application deadlines"),
    description:
      "UvA's two-year AI master's is a technical, research-focused programme taught by researchers working at the edge of the field. Year one is built around seven compulsory core courses (42 EC): Machine Learning, Deep Learning, Computer Vision, Natural Language Processing, Information Retrieval, Reinforcement Learning, and Fairness, Accountability, Confidentiality and Transparency in AI. You then choose restricted-choice and free electives (42 EC in total: 30 EC restricted-choice and 12 EC free) to specialise in one research area or combine several. Year two ends with a 36 EC master's thesis, done with a UvA research group or on an industry problem at a company; an annual thesis fair links students with companies. The programme is full-time on campus only, there is no pre-master's route, and the intake is capped at 200 students, so it is very competitive.",
    officialProgramUrl: "https://www.uva.nl/en/masters/masters-programmes/artificial-intelligence",
    degree: "Master of Science (MSc) in Artificial Intelligence",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Machine learning or software engineer",
      "Data scientist",
      "Computer vision specialist",
      "AI project manager",
      "PhD researcher",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "Non-EU/EEA applicants: 31 January (23:59 CET); EU/EEA applicants: 30 April (23:59 CEST). Applications open on 1 October; UvA's page does not print the year, but these dates apply to the September 2027 intake. Current students at a Dutch institution follow the EU/EEA deadline. UvA scholarship applicants face earlier deadlines. Eligible applicants are ranked in a selection round in the second half of May",
    admissionRequirements: [
      "Academic background: a bachelor's in Artificial Intelligence or Computer Science, or a comparable degree that includes at least 12 EC of computer science, 12 EC of programming, and 6 EC each of calculus, linear algebra, and probability and statistics, plus a motivation that fits the programme",
      `${SCIENCE_GPA}. Your bachelor's must have been completed within three years of its nominal length`,
      "Capacity and ranking: at most 200 students are admitted. Eligible applicants are rated on GPA, completed AI projects, programming skills, knowledge of logic and mathematics, bachelor's thesis topic, motivation and master's-level AI courses, and the top 200 get a place",
      SCIENCE_MASTER_ENGLISH,
      SCIENCE_MASTER_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Information Studies: Data Science",
    slug: "university-of-amsterdam-msc-information-studies-data-science",
    level: "Master",
    field: "Data Science",
    duration: "1 year full-time (60 ECTS)",
    campus: SCIENCE_PARK,
    tuitionNote: masterFee("€34,200", "the rate for one-year master's programmes at UvA's Faculty of Science", "The Faculty of Science runs its own tuition-fee scholarships, which have earlier application deadlines"),
    description:
      "The Data Science track of UvA's Information Studies master's, developed with Amsterdam Data Science, trains all-round data scientists who can take a project from the first question to a working result. In the first semester you take Fundamentals of Data Science, Statistics, Simulation and Optimisation, and Applied Machine Learning, along with at least one elective, while a semester-long Data Systems Project has you research stakeholders and users and build and validate a prototype with Human-Computer Interaction students. The second semester adds a Big Data core course and another elective (options include data-driven business and entrepreneurship and information visualisation) before an individual master's thesis on a data problem from industry, government or the non-profit sector. The degree is the NVAO-accredited MSc Information Studies, and admission is capped across its tracks.",
    officialProgramUrl: "https://www.uva.nl/en/masters/masters-programmes/data-science",
    degree: "Master of Science (MSc) in Information Studies",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Data scientist",
      "Data or machine learning specialist in business, government or non-profits",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "30 April (23:59 CEST) for applicants with international prior education, EU/EEA and non-EU/EEA alike (non-EU/EEA nationals with a Dutch degree: 31 January). UvA's page does not print the year; this is the September 2027 round. UvA strongly advises applying well before 30 April if it needs to help with a residence permit, and UvA scholarship applicants face earlier deadlines. Register in Studielink and apply through the Faculty of Science",
    admissionRequirements: [
      "Academic background: a bachelor's in any field with an affinity for data and technology (for example AI, business, communication, computer science, information science, media studies or psychology), including university-level academic skills (6 EC: thesis, literature research, academic writing, research skills), programming (12 EC), databases, data structures and algorithms (6 EC), statistics (6 EC) and mathematical maturity such as linear algebra or calculus (6 EC). Only formal higher-education credits count",
      SCIENCE_GPA,
      "Capacity and ranking: at most 150 students a year are admitted to the Information Studies master's (Data Science and Information Systems tracks together), ranked on GPA, academic skills, programming or HCI experience, data and information modelling skills, data science projects and relevant work or community experience. Others go on a waiting list.",
      SCIENCE_MASTER_ENGLISH,
      SCIENCE_MASTER_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Business Administration: International Business",
    slug: "university-of-amsterdam-msc-business-administration-international-business",
    level: "Master",
    field: "International Business",
    duration: "1 year full-time (60 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: masterFee("€24,500", "the rate for one-year master's programmes of the Amsterdam Business School", "UvA Economics and Business offers some scholarships to selected applicants"),
    description:
      "International Business is a track of UvA's MSc Business Administration at the Amsterdam Business School, whose Business Administration master's is ranked 55th in the QS Business Master's ranking. It looks at the strategic and structural choices multinational companies make as they enter and compete in foreign markets amid political tension, economic uncertainty and climate change. You take five general courses (including Ethics and the Future of Business, Managerial Skills and two business seminars with corporate speakers in Amsterdam's Royal Theatre Carré) and three track courses: Theories of International Business, International Business Context and International Strategy. You also pick at least three professional-skills workshops (for example Programming with Python, Data Analysis and Visualisation, or Public Speaking and Presenting) and take research-methods training, and Business Lab electives have you solve a real problem for a corporate partner. You finish with a thesis. A February start is also possible, though the February 2027 deadlines have passed.",
    officialProgramUrl:
      "https://www.uva.nl/en/masters/masters-programmes/business-administration-international-business",
    degree: "Master of Science (MSc) in Business Administration",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Consultant or analyst",
      "Auditor or financial adviser",
      "International sales manager",
      "Operations and supply chain manager",
    ],
    intake: `${MASTER_INTAKE}; a February intake also exists (for February 2028, check UvA's page)`,
    applicationDeadline: FEB_MASTER_DEADLINE,
    admissionRequirements: [
      "Academic background: a bachelor's or master's in (international) business administration or another economics or business field, including 15 EC of academic research courses (at least 10 EC quantitative, intermediate/advanced level) and at least 15 EC of intermediate/advanced business courses in at least two of strategy, international management, organisation, marketing, leadership, entrepreneurship or organisational psychology. A thesis cannot replace these courses",
      "Selection on GPA (an average of at least 7.0 on the Dutch scale is expected), GMAT/GRE score and motivation letter",
      "GMAT Focus Edition at least 535 (preferably 565) or classic GMAT 560 (preferably 600); a GRE with at least 152 (preferably 155) in Quantitative Reasoning may be accepted instead. Online/at-home versions are allowed, and some partner universities' graduates are exempt",
      "You must name two tracks when applying, because popular tracks can fill up; UvA confirms which track you are placed in",
      FEB_MASTER_ENGLISH,
      FEB_MASTER_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Finance",
    slug: "university-of-amsterdam-msc-finance",
    level: "Master",
    field: "Finance",
    duration: "1 year full-time (60 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: masterFee("€25,300", "UvA's specific rate for the one-year MSc Finance (Amsterdam Business School)", "UvA Economics and Business offers some scholarships to selected applicants"),
    description:
      "The Amsterdam Business School's MSc Finance builds a deep understanding of valuation, the modelling of security prices, investment strategy, decision-making under uncertainty and how financial markets work. Alongside shared courses, every student completes one track, each built around a distinct career path: Asset Management, Banking and Regulation, Corporate Finance, Quantitative Finance (programming pricing models and trading strategies), Real Estate Finance, or a combination track in Finance and Real Estate Finance. Track electives are taught in small groups, and teaching mixes lectures, tutorials, guest lectures, real cases and research projects. The programme runs from September to July, and the school holds AMBA, AACSB and EQUIS accreditation.",
    officialProgramUrl: "https://www.uva.nl/en/masters/masters-programmes/finance",
    degree: "Master of Science (MSc) in Finance",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Asset or portfolio manager",
      "Banking or financial regulation specialist",
      "Corporate finance analyst",
      "Quantitative analyst",
      "Real estate finance professional",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: FEB_MASTER_DEADLINE,
    admissionRequirements: [
      "Academic background: a bachelor's or master's in business economics, economics or business administration with a specialisation in finance or real estate finance, including at least 15 EC of finance coursework and intermediate courses in investments (portfolio theory, CAPM, factor models), corporate finance (capital structure, payout policy) and econometrics (multivariate regression, omitted variable bias, logit/probit), plus some derivatives or risk management. Upload a description of each of these courses; a thesis cannot replace them",
      "GPA: an average of 7.0 or higher (Dutch scale) is expected in your finance core courses and in econometrics; lower averages can still apply and are assessed",
      "GMAT Focus Edition at least 585 (preferably 595) or classic GMAT 620 (preferably 640); a GRE with at least 155 (preferably 158) in Quantitative Reasoning may be accepted instead. A recommendation letter is also required for Finance",
      FEB_MASTER_ENGLISH,
      FEB_MASTER_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Economics",
    slug: "university-of-amsterdam-msc-economics",
    level: "Master",
    field: "Economics",
    duration: "1 year full-time (60 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: masterFee("€22,000", "the rate for one-year master's programmes of the Amsterdam School of Economics", "UvA Economics and Business offers some scholarships to selected applicants"),
    description:
      "The Amsterdam School of Economics' one-year master's expects you to think like an economist rather than just learn how economists think. Every student combines general courses with one of six specialist tracks: Behavioural Economics and Game Theory; Development Economics (growth in low- and middle-income countries); Environmental Economics (climate and sustainability policy); International Finance and Trade; Monetary Policy and Banking (central banks and banking regulation); and Public Policy (health care, education and labour markets). You can switch track after you start. Students without enough econometrics or micro- and macroeconomics can catch up through UvA's one-year pre-master's programme first (check its own eligibility rules).",
    officialProgramUrl: "https://www.uva.nl/en/masters/masters-programmes/economics",
    degree: "Master of Science (MSc) in Economics",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Economist at a central bank, regulator or government",
      "Policy adviser",
      "Analyst at an international development organisation or NGO",
      "Economist at a multinational, trade body or financial institution",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: FEB_MASTER_DEADLINE,
    admissionRequirements: [
      "Academic background: a bachelor's or master's in economics, econometrics or another field with economics as a major, with intermediate-level knowledge of microeconomics, macroeconomics, and mathematics and statistics. A quantitative degree (mathematics, statistics, physics) also qualifies if it includes intermediate micro- and macroeconomics",
      "Selection on GPA (no fixed minimum), GRE and a one-page motivation letter",
      "GRE General Test: at least 155 (preferably 158) in Quantitative Reasoning, with all sections completed (GRE at home allowed). A GMAT may be accepted instead: GMAT Focus 585 with 79 in Quantitative Reasoning (preferably 595 with 82), or classic GMAT 620 with Quant 45 (preferably 640 with 48). Some partner universities' graduates are exempt",
      FEB_MASTER_ENGLISH,
      FEB_MASTER_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Communication Science: Persuasive Communication",
    slug: "university-of-amsterdam-msc-persuasive-communication",
    level: "Master",
    field: "Communication Science",
    duration: "1 year full-time (60 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: masterFee("€23,455", "the rate for master's programmes at UvA's Faculty of Social and Behavioural Sciences", "UvA's Amsterdam Merit Scholarship and other scholarships listed by the Graduate School of Communication may help"),
    description:
      "Persuasive Communication is a track of UvA's MSc Communication Science, taught at the Graduate School of Communication; UvA has been ranked first in the world for Communication & Media Studies by QS for nine years. It focuses on how persuasion works in marketing and health communication and on designing messages that actually change attitudes and behaviour. The first semester opens with two compulsory specialisation seminars, Marketing Communication and Health Communication, alongside thesis preparation groups and a methods course tailored to your thesis (content analysis, experiments, surveys or qualitative research). In the second semester you choose two electives, such as Brand Communication, Persuasive Design in a Digital Era, Media Strategies or Digital Analytics, and complete an empirical master's thesis; past topics include influencer-marketing disclosures, mental-health apps for young people and health misinformation on social media. The track also starts in February.",
    officialProgramUrl:
      "https://www.uva.nl/en/masters/masters-programmes/persuasive-communication",
    degree: "Master of Science (MSc) in Communication Science",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Advertising or health campaign developer",
      "Marketing communication or media strategist",
      "Brand or social media manager",
      "Market researcher",
      "Public information or policy officer in media or health care",
    ],
    intake: `${MASTER_INTAKE}; a February intake also exists (February 2028 applications open 1 June 2027)`,
    applicationDeadline:
      "1 March 2027 (23:59 CET) in UvA's application system for the September 2027 intake, for all applicants with a non-Dutch degree (Studielink advisory deadline 22 February 2027). Applications opened on 1 October 2026. Non-EU/EEA applicants with a non-Dutch degree must graduate and show proof by 1 August 2027 (EU/EEA: by 1 September 2027)",
    admissionRequirements: [
      "Academic background: at least 26 EC of theory-oriented communication science grounded in the social and behavioural sciences; at least 26 EC of methods and statistics (of which at least 20 EC quantitative, including at least 12 EC on general linear models covering both ANOVA and regression); at least 12 EC of empirical research projects with inferential statistics and an individual report; and less than 30 EC of internships or practical skills courses. Cultural, language or information studies courses do not count towards the theory requirement. Applicants short on some areas may be offered a pre-master's",
      "GRE: required if your bachelor's is from a country outside the EU/EEA. There is no minimum score, but home tests are not accepted and the test may be up to five years old (institution code 3651)",
      "English language (Graduate School of Communication): IELTS Academic 7.0 with at least 6.5 per section; TOEFL iBT 100 with at least Reading 24, Listening 22, Speaking 25 and Writing 24 (0-120 scale) or 5.0 with 5.0 per section (1-6 scale); Cambridge C1 Advanced 185 (180 per section); LanguageCert Academic 75 (70 per section). Required for applicants with a non-Dutch degree who are not considered native English speakers",
      "Only complete applications submitted by the deadline are reviewed: Studielink enrolment, the UvA application form, all documents and (with a non-Dutch degree) the €100 application fee",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Political Science: International Relations",
    slug: "university-of-amsterdam-msc-political-science-international-relations",
    level: "Master",
    field: "International Relations",
    duration: "1 year full-time (60 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: masterFee("€23,455", "the rate for master's programmes at UvA's Faculty of Social and Behavioural Sciences"),
    description:
      "International Relations is a track of UvA's MSc Political Science that studies how power, conflict and cooperation shape world politics, looking beyond states to international organisations, transnational movements, corporations and advocacy groups. In the first semester you take the core specialisation course in International Relations, the Portfolio Political Science course and two electives whose topics change each year, and you start on research design. In the second semester you join a research project on an international topic, supported by a thesis seminar on theory, literature and methods, and write a thesis of 10,000 to 16,000 words based on your own primary or secondary research. UvA estimates the workload at about 40 hours a week, and the wide choice of electives and graduation projects lets you build the year around your interests.",
    officialProgramUrl:
      "https://www.uva.nl/en/masters/masters-programmes/international-relations",
    degree: "Master of Science (MSc) in Political Science",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Government ministry or parliamentary staff member",
      "Project officer at an NGO or development organisation",
      "Analyst or researcher (including ESG and data teams)",
      "Communications officer",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "Non-EEA nationals: register in Studielink by Friday 5 February 2027 (17:00 CET) and submit the application in SIS by Monday 15 February 2027 (17:00 CET), with decisions between 26 April and 3 May 2027. EEA nationals without a Dutch research-university bachelor's: Studielink by 5 March 2027 and SIS by 15 March 2027 (17:00 CET), with decisions from 7 to 31 May 2027. The same dates apply with or without a scholarship application",
    admissionRequirements: [
      "Academic background: a bachelor's in political science or a closely related discipline (such as other social sciences, history, law or economics) at the level of three years of Dutch university study, including at least 30 EC of political science and at least 20 EC of social-science research methods. International degrees are evaluated with advice from professional diploma evaluators; a pre-master's route exists",
      GSSS_ENGLISH,
      "Application through Studielink and SIS, with a €100 application fee for applicants with a non-Dutch degree. You can apply to at most four UvA programmes",
    ],
  },
  {
    ...UNIVERSITY,
    name: "LLM International and European Law: Public International Law",
    slug: "university-of-amsterdam-llm-public-international-law",
    level: "Master",
    field: "Law",
    duration: "1 year full-time (60 ECTS)",
    campus: ROETERSEILAND,
    tuitionNote: masterFee("€25,900", "the rate for one-year master's programmes at Amsterdam Law School", "Amsterdam Law School scholarships require both the LLM and scholarship applications by 15 January 2027"),
    description:
      "Public International Law is a selective track of Amsterdam Law School's LLM in International and European Law, treating international law as a tool for problems no single country can solve, such as climate change, terrorism and mass migration. The track has four compulsory courses (24 EC): Principles and Foundations of International Law, Processes and Procedures of International Law, International Law and Contemporary Challenges, and International Responsibility. You also take Practising International Law, which you may swap for an Amsterdam Law Practice course (6 EC), choose three electives (18 EC) and write a 12 EC thesis. Teaching combines lectures with small-group seminars where you debate complex legal problems, led by researchers and practitioners with experience at international institutions and tribunals. More than 60% of students have an international background, and a part-time option exists.",
    officialProgramUrl:
      "https://www.uva.nl/en/masters/masters-programmes/public-international-law",
    degree: "Master of Laws (LLM) in International and European Law",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Lawyer at a law firm or multinational",
      "Ministry of foreign affairs or justice official",
      "Legal officer at the UN, WTO or EU",
      "Staff at an international court or tribunal",
      "NGO legal adviser (for example human rights or environment)",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "Early-bird deadline (also the scholarship deadline): SIS application by 15 January 2027 (Studielink advised by 13 January). Applicants who need a visa (non-EU/EEA): SIS by 1 March 2027, 23:59 CET (Studielink advised by 26 February). Regular deadline (EU/EEA applicants): SIS by 1 April 2027, 23:59 CEST (Studielink advised by 30 March). Applications arriving after the deadline are not considered",
    admissionRequirements: [
      "Academic background: a bachelor's or master's in law from a research university; or a UvA PPLE degree (law major, or at least 45 EC of law); or a liberal arts and sciences, European studies or international relations degree with at least 45 EC of law; or another research-university bachelor's with at least 60 EC of law. Diplomas are evaluated in line with Nuffic guidelines",
      "Selection: a committee looks for motivation, affinity or experience with international law, strong writing and analytical skills and the ability to argue clearly",
      "English language (Amsterdam Law School): IELTS Academic 7.0 with at least 6.5 per section; TOEFL iBT 100 with at least Reading 24, Writing 24, Listening 22 and Speaking 25 (0-120 scale) or 5 with 5 per section (0-6 scale), in one sitting; Cambridge C1 Advanced or C2 Proficiency 185 (180 per section); LanguageCert Academic 75 (70 per section); PTE Academic 76 (71 per section). Results must be at most two years old when you submit in SIS. Exempt: prior education entirely in English in Australia, Canada (outside Quebec), Ireland, New Zealand, the UK or the USA, an English-language IB or European Baccalaureate, or a fully English-taught bachelor's or master's",
      "In Studielink, choose 'International and European Law' and then this track; you may add one regular track (such as European Union Law) as a second choice in SIS",
    ],
  },
];
