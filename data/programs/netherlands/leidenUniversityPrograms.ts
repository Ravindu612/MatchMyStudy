import type { Program } from "../../programs";

// Leiden University, Leiden and The Hague, the Netherlands: 7 English-taught bachelor's programmes and 8
// English-taught master's programmes/specialisations, chosen for their popularity with international students
// (international studies, psychology, security studies, Leiden University College liberal arts and sciences,
// international relations and organisations, data science and AI, archaeology, clinical psychology, computer
// science, biomedical sciences, public administration, crisis and security management, international relations,
// international criminal law and air and space law).
// Sources (viewed 6 December 2026):
// - Programme pages on universiteitleiden.nl (https://www.universiteitleiden.nl/en/education/study-programmes/bachelor/...
//   and .../master/...): facts & figures, study programme / programme structure, admission requirements, application
//   deadlines, matching or selection, required documents, application procedure, tuition fees and career prospects
//   subpages, linked per programme below
// - Bachelor's tuition fees 2027-2028 (institutional rates per faculty):
//   https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/tuition-fee
// - Master's tuition fees 2027-2028 (institutional rates per faculty and the fees for non-government-funded Advanced
//   LL.M. programmes): https://www.universiteitleiden.nl/en/education/admission-and-application/masters/tuition-fee
// - Master's application deadlines: https://www.universiteitleiden.nl/en/education/admission-and-application/masters/application-deadlines
// - English language proficiency for master's programmes, incl. the IELTS/TOEFL/PTE/LanguageCert/Cambridge
//   equivalency table for 2027-2028 (PDF, last updated July 2026):
//   https://www.universiteitleiden.nl/binaries/content/assets/studentenwerving/scm/admission-and-application/language-requirements/english_proficiency_masters_programmmes_eng.pdf
// - Leiden University College fees and finances 2027-2028:
//   https://www.universiteitleiden.nl/en/education/study-programmes/bachelor/liberal-arts-and-sciences-global-challenges-leiden-university-college/admission-and-application/fees-and-finances
// Fees are Leiden's institutional rates for 2027/2028 (the year these September 2027 applications are for), payable
// by students who are not nationals of an EEA country, Suriname or Switzerland and who do not qualify for Dutch
// student finance through their residence permit. Bachelor's: €14,700 (Archaeology, Humanities, Governance and
// Global Affairs, Law, Social and Behavioural Sciences), €19,200 (Science), Leiden University College €18,050 plus a
// €3,070 LUC institutional fee. Master's: €22,900 (Archaeology, Humanities, Governance and Global Affairs, Law,
// Social Sciences), €23,300 (Science and Biomedical Sciences). The Advanced LL.M. programmes are not government
// funded and charge everyone €22,900 full-time (€12,500 a year part-time or blended). The statutory fee for
// 2027/2028 is €2,771.

const UNIVERSITY = {
  universitySlug: "leiden-university",
  universityName: "Leiden University",
  country: "Netherlands",
  language: "English",
  programType: "Full-time",
} as const;

const LEIDEN = "Leiden";
const THE_HAGUE = "Campus The Hague, The Hague";

const BACHELOR_FEE_SOURCE = "Source: Leiden University bachelor's tuition fees 2027-2028 (universiteitleiden.nl)";
const MASTER_FEE_SOURCE = "Source: Leiden University master's tuition fees 2027-2028 (universiteitleiden.nl)";

const STATUTORY =
  "EU/EEA, Swiss and Surinamese nationals (and non-EU students whose Dutch residence permit gives access to DUO student finance) pay the statutory fee instead: €2,771 for 2027/2028";

const COSTS = "Housing, health insurance, books and living costs come on top";

const APP_FEE =
  "Applicants who must apply for admission pay a non-refundable €100 application fee, which covers up to three Leiden programmes or specialisations in the same academic year (applicants who studied at a Dutch university or were registered at Leiden before are exempt)";

function bachelorFee(amount: string, faculty: string) {
  return `Institutional tuition fee (non-EU/EEA students) for 2027/2028: ${amount} a year, Leiden's rate for bachelor's programmes at the ${faculty}. ${STATUTORY}. The fee is set per academic year, so later years may be higher. ${APP_FEE}. ${COSTS}. ${BACHELOR_FEE_SOURCE}`;
}

function masterFee(amount: string, faculty: string, extra = "") {
  return `Institutional tuition fee (non-EU/EEA students) for 2027/2028: ${amount} a year, Leiden's rate for master's programmes at the ${faculty}. ${STATUTORY}; EU/EEA nationals taking a second Dutch master's pay €17,800 (€17,900 at Science and Biomedical Sciences).${extra ? ` ${extra}.` : ""} ${APP_FEE}. Leiden also runs the Leiden University Excellence Scholarship (LExS) for non-EU/EEA master's students. ${COSTS}. ${MASTER_FEE_SOURCE}`;
}

function advancedLlmFee(extra: string) {
  return `Tuition fee for 2027/2028: €22,900 for the full-time year, the same for Dutch, EU and non-EU students, because Leiden Law School's Advanced LL.M. programmes are accredited but not government funded (so students cannot get Dutch DUO student finance). ${extra}. ${APP_FEE}. ${COSTS}. ${MASTER_FEE_SOURCE}`;
}

// ---------- Bachelor's (shared) ----------

const BACHELOR_INTAKE = "September 2027 (all Leiden bachelor's programmes start once a year, in September)";

const BACHELOR_DEADLINE =
  "Non-EU/EEA applicants who need a Dutch visa or residence permit: 1 April 2027 (the same date applies if you need to extend an existing Dutch study permit); international applicants who do not need a visa: 1 May 2027. Applications open in Studielink on 1 October 2026; after registering you receive a login for Leiden's uSis portal, where the application must be completed before the deadline";

const BACHELOR_DIPLOMA =
  "Academic entry: a secondary school diploma equivalent to the Dutch pre-university (VWO) diploma. Leiden's Admissions Office publishes a list of common non-Dutch diplomas (with any minimum grades) that generally meet this level; a Dutch VWO diploma or a completed first year at a Dutch university gives direct admission";

const BACHELOR_ENGLISH =
  "English language (Leiden's standard bachelor's level): IELTS Academic 6.0 overall with 6.0 in every section; TOEFL iBT 4.5 overall with 4.5 per section on the new scale (80 overall with 20 per section for tests taken before 21 January 2026); Cambridge C1 Advanced or C2 Proficiency with at least 169 per section; LanguageCert Academic (test centre) 65 overall and per section; PTE Academic 61 overall and per section. Results may be at most two years old. IELTS Academic Online and TOEFL iBT Home Edition are only accepted if test centres in your country are closed or unsafe; TOEFL MyBest, TOEFL Essentials and ITP scores are not accepted. You are exempt with a Dutch VWO diploma, completed secondary or higher education in the USA, UK, Ireland, New Zealand, Australia, Canada (not French-taught programmes), Singapore, South Africa or Malta, an IB Diploma taught in English or with English A HL, a German Abitur with English in the final year, or another diploma marked as exempt on Leiden's diploma list. You may apply before you have your result; admission is then conditional on it";

const BACHELOR_DOCS =
  "Application file (uploaded in uSis if you need to apply for admission): records of all secondary and higher education you attended, including national or entrance exam results, with official translations unless they are in English, Dutch, German or French; IB students add their grades so far and final-year subjects and levels, and US high school students add any AP, SAT or ACT results. Digital copies are enough at first; certified copies are requested after admission";

// ---------- Master's (shared) ----------

const MASTER_ENGLISH =
  "English language: IELTS Academic 6.5 overall with at least 6.0 in every section. Leiden's equivalency table for 2027/2028 converts this to TOEFL iBT 5.0 overall with 4.5 per section on the new scale (90 overall with 20 per section for tests taken before 21 January 2026), PTE Academic 66 (61 per section), LanguageCert Academic 70 (65 per section) and Cambridge C1 Advanced or C2 Proficiency 176 (169 per section). Results may be at most two years old. Exempt: completed education in the USA, UK, Ireland, New Zealand, Australia, Canada (not French-taught programmes), Singapore, South Africa or Malta, an English-taught IB Diploma, a Dutch VWO diploma, or an English-taught degree from a Dutch research university or English-taught bachelor's from a Dutch university of applied sciences";

const LAW_ENGLISH =
  "English language (Leiden Law School Advanced LL.M. level): IELTS Academic 7.0 overall with at least 6.0 for listening and reading and 6.5 for speaking and writing; Cambridge C1 Advanced or C2 Proficiency 185 overall with 169 for listening and reading and 176 for speaking and writing; TOEFL iBT 100 overall on the original scale with at least 20 (original) or 4.0 (new scale) for listening and reading and 22 or 4.5 for speaking and writing. The programme page notes that the overall TOEFL minimum for 2027/2028 should be checked against Leiden's official requirements. Results must come from a single test and be at most two years old. Exempt: completed education in the USA, UK, Ireland, New Zealand, Australia, Canada (not French-taught programmes), Singapore, South Africa or Malta, an English-taught IB Diploma, or an English-taught bachelor's from a Dutch research university (a Dutch VWO or HBO degree does not exempt you). You can apply before receiving your result, but must submit it before the visa deadline or the programme start";

const MASTER_DEADLINE_STANDARD =
  "September 2027 intake: 1 April 2027 if you need a Dutch visa or residence permit (also if you are extending a Dutch study permit), 15 May 2027 if you do not. February 2028 intake: 15 October 2027 (visa) or 15 November 2027 (no visa). All deadlines close at 23:59 Central European Time; register in Studielink first, then complete your application and upload documents in Leiden's uSis portal before the deadline";

export const leidenUniversityPrograms: Program[] = [
  // ---------- Bachelor's ----------
  {
    ...UNIVERSITY,
    name: "BA International Studies",
    slug: "leiden-university-ba-international-studies",
    level: "Bachelor",
    field: "International Studies",
    duration: "3 years full-time (180 ECTS)",
    campus: THE_HAGUE,
    tuitionNote: bachelorFee("€14,700", "Faculty of Humanities"),
    description:
      "International Studies looks at how global trends play out in one particular part of the world, combining history, culture and language, politics and economics. In the first year everyone takes the same core courses covering economics, history, culture and politics (for example Introduction to International Studies, Economics and Cultural Studies) and builds academic skills in reading, writing and argument. From the second semester you specialise in one of eight regions and start learning one of its languages: Africa (Arabic, French, Portuguese or Swahili), East Asia (Japanese, Korean or Mandarin), Europe (Dutch, German, French, Portuguese or Spanish), Latin America (Portuguese or Spanish), the Middle East (Arabic or Persian), North America (French or Spanish), Russia and Eurasia (Persian or Russian) or South and Southeast Asia (Hindi or Indonesian); Persian runs only with enough students. Year two deepens the economics and politics of your region, continues the language, adds a research methods course and covers international relations and global political economy, with thematic seminars such as International Order and Disorder, Social Justice and Human Rights, or Technology and Society. The first half of year three is free for an exchange, an internship or a minor. In the second half you join PRINS, a 12-week consultancy course in which student teams tackle real problems set by organisations such as UNESCO, the European Space Agency or the Dutch Ministry of Foreign Affairs, and you write a 10,000-word thesis. Expect around 40 hours of work a week, about 14 of them in lectures and tutorials of roughly 15 students, alongside some 400 first-year classmates from around 50 countries in the centre of The Hague.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/bachelor/international-studies",
    degree: "Bachelor of Arts (BA) in International Studies",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Policy officer at a (semi-)government organisation or ministry (35% of surveyed graduates work in this sector)",
      "Roles in banking and financial organisations",
      "Advisory and consultancy work",
      "Non-profit and humanitarian organisations",
      "Master's study (many graduates continue; Leiden's 2025 survey found 84% of graduates had a job within six months)",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline: `${BACHELOR_DEADLINE}. The online matching module is compulsory (invitations from 1 December; complete it by 31 August 2027 or the application is cancelled)`,
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      BACHELOR_ENGLISH,
      "Matching: a compulsory but non-binding online matching module that helps you check whether the programme suits you; it does not decide admission",
      BACHELOR_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Psychology (International Bachelor in Psychology)",
    slug: "leiden-university-bsc-psychology",
    level: "Bachelor",
    field: "Psychology",
    duration: "3 years full-time (180 ECTS)",
    campus: LEIDEN,
    tuitionNote: bachelorFee("€14,700", "Faculty of Social and Behavioural Sciences"),
    description:
      "Leiden's International Bachelor in Psychology (IBP) is the English-taught track of its psychology bachelor and gives a broad grounding in the main branches of the field: clinical (neuro)psychology, developmental, social and organisational, economic and consumer, cognitive and health psychology. The first year is fixed and introduces the discipline with courses such as Introduction to Psychology, Introduction to Methodology and Statistics, and an Academic Skills Tutorial in which you learn to write an article, give a presentation and set up an experiment. From year two you choose specialisation courses and take professional courses such as Interpersonal Professional Skills and Perspective on Career Planning. An elective space can be filled with extra psychology courses, one of more than 30 English-taught minors or a period abroad. The programme ends with a 15 ECTS bachelor's project, in which research is usually carried out in a group but the thesis is written individually. It is a selective programme: 600 first-year places are shared between the Dutch-taught and English-taught tracks. Leiden says that, with the current Dutch government backing English-taught programmes, it expects to keep offering the bachelor in both languages. Leiden's career information focuses on graduates who continue to a master's, which most professional psychologist roles require.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/bachelor/psychology",
    degree: "Bachelor of Science (BSc) in Psychology",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "Master's study in psychology (the usual next step towards clinical or health psychology work)",
      "User experience designer or researcher (cognitive psychology route)",
      "Stress and burnout coach or e-health specialist (health psychology route, after a master's)",
      "Research assistant or project researcher",
      "Roles in education, business and human resources",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "15 January 2027, 23:59 CET in Studielink for all applicants (applications opened on 1 October 2026), and your uSis application with all documents must be submitted by 31 January 2027. Eligible applicants receive selection details by 15 February, take the online assessment on 5 or 6 March 2027, and receive their ranking number in Studielink on 15 April 2027; places are then offered in ranking order until 31 August, with 14 days to accept",
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      "Mathematics at pre-university (VWO) level; as a rule you should have taken mathematics throughout secondary school, and the Admissions Office checks this",
      "Selection (numerus fixus): applicants are placed in four groups based on their secondary-school grade average (above or below 7.5 on the Dutch scale, converted for international diplomas) and a pass or fail in the online assessment, which you prepare for with a two-week self-study module; the order within each group is decided by lot",
      `${BACHELOR_ENGLISH}. Leiden recommends taking the English test by 15 January`,
      BACHELOR_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Security Studies",
    slug: "leiden-university-bsc-security-studies",
    level: "Bachelor",
    field: "Security Studies",
    duration: "3 years full-time (180 ECTS)",
    campus: THE_HAGUE,
    tuitionNote: bachelorFee("€14,700", "Faculty of Governance and Global Affairs"),
    description:
      "Security Studies examines threats such as terrorism, cybercrime, armed conflict and natural disasters, and asks how governments, institutions, businesses and the media prevent and respond to them. The programme follows an 'explore, understand, do' approach: you map real cases and the people involved, analyse them with academic theory and then design strategies and solutions. Year one gives a broad introduction to safety and security, vulnerabilities and threats, and studies two complex real cases in depth: Fukushima and, from 2027, Ukraine. Small Skills Labs of about 15 students, led by a tutor, train critical thinking, writing, presenting, teamwork and leadership. Year two is built around protecting society's vital interests, with three challenges (Terrorism and Counter-terrorism, Cyber Threats, and War and Peace Building) plus themes on law and security and the economics of security, each taught through lectures and interactive Course Labs. Year three is yours to shape: study abroad, do an internship or take a minor, and finish with policy advice for a real client in the security field and an individual research thesis. Expect around 40 study hours a week with about 12 in class, a student mentor in your first semester, and a binding study advice requiring 45 of 60 credits in year one. Classes take place in the centre of The Hague, home to many international organisations.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/bachelor/security-studies",
    degree: "Bachelor of Science (BSc) in Security Studies",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Security policy officer at a government organisation",
      "Security consultant or adviser for public and private organisations",
      "Risk manager",
      "Strategic adviser on security strategy",
      "Roles at think tanks, NGOs or the police",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "Applicants who need a Dutch visa or residence permit: 1 April 2027; all other applicants (compulsory-matching programme): 1 May 2027. Applications open in Studielink on 1 October 2026 and must be completed in uSis. The compulsory matching module must be finished by 1 August 2027 and proof of English by 1 September 2027",
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      BACHELOR_ENGLISH,
      "Compulsory matching activity, which introduces the programme's scope, key security concepts, its international outlook and career options",
      BACHELOR_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BA/BSc Liberal Arts and Sciences: Global Challenges (Leiden University College)",
    slug: "leiden-university-ba-bsc-liberal-arts-and-sciences-global-challenges",
    level: "Bachelor",
    field: "Liberal Arts and Sciences",
    duration: "3 years full-time (180 ECTS)",
    campus: "Leiden University College residential campus, Anna van Buerenplein, The Hague",
    tuitionNote:
      `Total tuition for non-EU/EEA students in 2027/2028: €21,120 a year (Leiden's institutional fee of €18,050 plus LUC's own €3,070 institutional fee, which every LUC student pays for small classes, advisers and college services). EU/EEA students pay an estimated €5,841 (€2,771 statutory fee plus the €3,070 LUC fee). Students living on campus in their first two years also pay a non-refundable campus fee (€657 for 2027/2028), and furnished studio rent is roughly €800-850 a month (Dutch rent subsidy may cover part of it). LUC charges its own €50 application fee, which does not cover other Leiden programmes. Fees change yearly. ${COSTS}. Source: LUC Fees and Finances 2027-2028 and Leiden's bachelor's tuition fees 2027-2028`,
    description:
      "Leiden University College The Hague (LUC) is Leiden's international honours college: a small residential liberal arts and sciences programme that approaches today's big global challenges, such as peace and justice, sustainability, inequality and health, from several disciplines at once. The curriculum combines mandatory foundation courses, a major, a Global Citizenship strand that trains cross-cultural communication and reflection, and elective space for a minor, study abroad, an internship or extra courses. In the first year everyone takes a statistics course and at least one mathematics course, with options designed for all levels (Mathematics for Cryptography, the Life Sciences, Music or Social Networks). After year one you choose one of five majors, each with several tracks: Culture, History and Society (BA), Earth, Energy and Sustainability (BSc), Governance, Economics and Development (BSc), International Justice (BA) or World Politics (BA), so whether you graduate with a BA or BSc depends on your major. Instead of one big exam you are assessed continuously through papers, presentations, group work and tests. LUC selects about 200 first-year students a year and guarantees them a studio on its campus at Anna van Buerenplein in The Hague, where most first- and second-year students live together. In 2025 LUC became the first university programme in the Netherlands to receive the NVAO's special label for sustainable higher education.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/bachelor/liberal-arts-and-sciences-global-challenges-leiden-university-college",
    degree: "Bachelor of Arts (BA) or Bachelor of Science (BSc) in Liberal Arts and Sciences: Global Challenges, depending on your major",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Master's study in the Netherlands or abroad (the most common next step for LUC graduates)",
      "PhD research",
      "Roles in international organisations, NGOs and government",
      "Policy, justice, sustainability or development work linked to your major",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "September 2027 intake: Early Bird deadline 1 December 2026 (now closed; it was required for LUC Financial Support and strongly advised for non-EU students because of visa processing) and Regular deadline 15 March 2027, both at 23:59 Dutch time. Both steps, Studielink and the uSis application with all documents, must be done by the deadline; files submitted in uSis on 16 March 2027 or later are not considered. Decisions are sent on a rolling basis",
    admissionRequirements: [
      "Diploma: you must meet Leiden's general bachelor's entry level plus LUC's additional selection grades, both listed per country in LUC's diploma requirements list; you can still apply if you only meet the general level, but your chances are lower",
      "Selection: a holistic review of four elements, including your academic record, the LUC application form and an online pre-admission class on a global challenge followed by a short written reflection; LUC admits about 200 students a year",
      "English: IELTS Academic 7.0 with at least 6.0 per section; TOEFL iBT 5.5 overall with at least 4.5 per section (or 100 with 20 per section for tests taken from September 2025 to January 2026); Cambridge C1 Advanced or C2 Proficiency 185 (169 per section); LanguageCert Academic (test centre) 75 (65 per section); PTE Academic 76 (61 per section). Tests may be no older than two years at the programme start; some diplomas exempt you (see the LUC diploma list). IELTS General Training, Indicator, One Skill Retake and TOEFL MyBest or Essentials are not accepted",
      "Application file (uSis): the LUC form written in your own words (AI-generated answers count against you), official transcripts of the last two school years and first-semester grades of your final year (IB students add predicted grades), a transcript showing your latest mathematics grade, translations where needed and proof of the €50 application fee. Do not send recommendation letters or separate motivation letters",
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Political Science: International Relations and Organisations",
    slug: "leiden-university-bsc-political-science-international-relations-and-organisations",
    level: "Bachelor",
    field: "International Relations",
    duration: "3 years full-time (180 ECTS)",
    campus: THE_HAGUE,
    tuitionNote: bachelorFee("€14,700", "Faculty of Social and Behavioural Sciences"),
    description:
      "International Relations and Organisations (IRO) is the English-taught, The Hague-based specialisation of Leiden's political science bachelor. It studies cross-border problems from a social science perspective, with a strong focus on diplomacy and current world affairs and on the roles of major powers such as China, Russia, the USA and the EU and of organisations such as the IMF, NATO, the UN and the World Bank. Themes include war and peace, terrorism and conflict resolution, poverty, refugee crises, humanitarian cooperation, nuclear arms reduction and globalisation. Alongside specialised courses such as International Organisations and Actors in World Politics, you take broader political science courses including International Politics, Comparative Politics and Global History, and you build skills in statistics, research methods, text analysis and debating. Expect around 16 hours of lectures and tutorials a week, with the rest spent studying independently or with classmates, and a binding study advice requiring 45 of 60 credits in the first year. The programme is selective (numerus fixus), takes around 400 first-year students and is taught in The Hague, the 'third UN city', home to many international organisations, embassies and NGOs.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/bachelor/political-science/international-relations-and-organisations",
    degree: "Bachelor of Science (BSc) in Political Science (International Relations and Organisations)",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "International affairs specialist at an international organisation",
      "Public administration and policy roles",
      "Journalist",
      "Consultant",
      "Legislative staff member",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "Applications for 2027-2028 run from 1 October 2026 to 15 January 2027, 23:59 CET (Leiden recommends applying by 15 December 2026); applying outside this window is not possible. By 31 January 2027 your uSis file must be complete, including the required documents, your certified grade average and (if needed) an admission request. The online assessment takes place on 18-19 February 2027, ranking numbers appear in Studielink on 15 April 2027, and places must be accepted and the application finalised between 15 April and 31 August 2027",
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      "Mathematics at Dutch VWO level, taken until you graduated from school and including probability and statistics; the Admissions Office checks this",
      "Selection and placement (numerus fixus): you submit your grade average (dated, stamped and signed by your school) by 31 January and take an online multiple-choice assessment for which study materials are sent in advance; together these determine your ranking",
      BACHELOR_ENGLISH,
      BACHELOR_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Data Science and Artificial Intelligence",
    slug: "leiden-university-bsc-data-science-and-artificial-intelligence",
    level: "Bachelor",
    field: "Data Science and Artificial Intelligence",
    duration: "3 years full-time (180 ECTS)",
    campus: LEIDEN,
    tuitionNote: bachelorFee("€19,200", "Faculty of Science"),
    description:
      "This bachelor, run by the Leiden Institute of Advanced Computer Science (LIACS), starts from the idea that a good AI engineer is first of all a skilled computer scientist. It combines a strong base in computer science, mathematics and statistics with machine learning, cognitive science and AI. Year one covers logical reasoning, programming, algorithms, databases and mathematics, with academic skills, methodology and the social and ethical issues of data science and AI. Year two focuses on AI and data science proper: search and decision making, cognitive and behavioural data science, autonomous and multi-agent systems, statistics, human-robot interaction and machine learning, plus more computational models and algorithms. Year three is mostly electives, which you can take at LIACS, as a minor at Leiden, Delft or Erasmus University Rotterdam, or abroad, and it ends with a 15 ECTS research project within one of the institute's research groups. Teaching mixes theory and practice: most courses include exercise classes of 25-30 students in which you solve maths problems or programming assignments, and you can expect about 20 contact hours a week. A binding study advice requires at least 45 of 60 credits in year one. The programme suits students with strong maths skills and an interest in programming and in how the brain processes information.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/bachelor/data-science-and-artificial-intelligence",
    degree: "Bachelor of Science (BSc) in Data Science and Artificial Intelligence",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Data and AI specialist, analyst, consultant or engineer",
      "Machine learning engineer",
      "Data scientist",
      "Computer research scientist",
      "Business intelligence developer",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "Non-EU/EEA applicants who need a Dutch visa or residence permit: 1 April 2027 (also if you are extending a Dutch study permit); EU students: 1 May 2027. Applications open in Studielink on 1 October 2026 and are completed in uSis. Invitations to the compulsory online matching module are sent from March",
    admissionRequirements: [
      `${BACHELOR_DIPLOMA}. The diploma must include mathematics at a level comparable to Dutch VWO Mathematics B (see Leiden's 'Specific diploma requirements for science programmes')`,
      "If your maths level is not enough, you can qualify by scoring at least 60% in the Online Mathematics Placement Test (OMPT-D) or by obtaining the VWO Mathematics B certificate from the Boswell-Bèta Institute",
      BACHELOR_ENGLISH,
      "Compulsory online matching module (about 6-8 hours of questionnaires and online lectures, available from March); it gives you non-binding advice and does not affect admission",
      BACHELOR_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BA Archaeology",
    slug: "leiden-university-ba-archaeology",
    level: "Bachelor",
    field: "Archaeology",
    duration: "3 years full-time (180 ECTS)",
    campus: LEIDEN,
    tuitionNote: bachelorFee("€14,700", "Faculty of Archaeology"),
    description:
      "Leiden's English-taught Archaeology bachelor studies past societies, cultures and human behaviour and uses them to shed light on present-day issues such as migration, globalisation and climate change, with the option to focus on heritage and its role in society. It is taught by Leiden's Faculty of Archaeology, which the university says consistently ranks in the world's top ten for academic reputation and research impact. The first year introduces the main concepts, methods and theories through courses such as Introduction to Heritage Studies, Material Studies, Past and Future, World Archaeology (15 ECTS), Natural and Cultural Landscapes, Field Techniques and Exploratory Data Analysis in Archaeology, and it ends with a Field School where you experience real excavation work. In year two you follow themed courses on topics such as the deep history of humankind, the archaeology of empires and early globalisation, and shape the rest of your programme with electives. In year three you can develop advanced fieldwork skills or do an internship at a museum, an archaeological company or another organisation, and you can take a minor or study abroad. Laboratory practicals and chances to join (inter)national fieldwork and staff research projects are part of the programme, which averages about 115 students per year.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/bachelor/archaeology",
    degree: "Bachelor of Arts (BA) in Archaeology",
    areaOfInterest: "Literature, Language, & Culture",
    careerOutcomes: [
      "Field archaeologist at an archaeological consultancy (the largest employer of Leiden archaeology graduates)",
      "Museum professional or curator",
      "Heritage policy adviser at a government body or NGO",
      "Researcher or PhD candidate",
      "Consultant at an independent or commercial company",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline: `${BACHELOR_DEADLINE}. After you apply you are invited to a compulsory online matching module, which must be completed before your registration can be finalised`,
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      BACHELOR_ENGLISH,
      "Compulsory online matching module (video lectures with questions, academic skills and motivation questions); the advice is non-binding and does not affect admission",
      BACHELOR_DOCS,
    ],
  },

  // ---------- Master's ----------
  {
    ...UNIVERSITY,
    name: "MSc Psychology: Clinical Psychology (English-taught)",
    slug: "leiden-university-msc-psychology-clinical-psychology",
    level: "Master",
    field: "Clinical Psychology",
    duration: "1 year full-time (60 ECTS)",
    campus: LEIDEN,
    tuitionNote: masterFee("€22,900", "Faculty of Social and Behavioural Sciences"),
    description:
      "This English-taught specialisation of Leiden's one-year MSc Psychology trains you in the assessment and treatment of mental disorders, following a scientist-practitioner model: roughly a third coursework, a third thesis research and a third internship. You learn three things: clinical interviewing (mental status examinations and classifying symptoms into diagnoses), basic therapeutic skills, and scientific thinking, from evaluating clinical literature to designing studies and analysing data. Courses include Psychopathology and Therapeutic Skills, Experimental Clinical Psychology, Clinical Interviewing and Assessment (practising with trained actors) and Cognitive Behaviour Interventions, with skills training in small groups of about 12 students taught by experienced clinicians. Teaching draws on the department's research into mood, anxiety, trauma-related and personality disorders. You do either a 10 ECTS internship plus 10 ECTS of electives, or a 20 ECTS (560-hour) clinical internship, which is needed for the Dutch post-master training as a healthcare psychologist (GZ-psycholoog). Leiden is frank about the limits: the degree does not give an independent licence to practise, internship places are scarce, students who do not speak Dutch are unlikely to find a clinical internship in the Netherlands (an internship abroad, ideally in your own language, is an option), and the Dutch post-master training is taught only in Dutch and highly competitive. The specialisation has 50 places in September and 36 in February.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/master/psychology/clinical-psychology",
    degree: "Master of Science (MSc) in Psychology (specialisation Clinical Psychology)",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "General psychologist in a medical centre, nursing home, psychiatric hospital or forensic clinic",
      "Assessment specialist at a health centre or commercial institute",
      "School counsellor",
      "Lecturer or researcher at a university or research institute (PhD positions are competitive)",
      "Policy adviser, trainer or coach",
    ],
    intake: "September 2027 or February 2028",
    applicationDeadline:
      "September 2027 intake: 1 April 2027 for all applicants, including those who need a visa and Leiden psychology graduates. February 2028 intake: 15 October 2027. Register in Studielink, then upload all documents in uSis before the deadline; incomplete applications are not processed",
    admissionRequirements: [
      "A bachelor's in psychology from a research university covering, at university level, introductory, social and organisational, personality, cognitive, neuro/bio-psychology, clinical and abnormal, and developmental and educational psychology, plus training in interpersonal skills and psychodiagnostics",
      "At least 20 ECTS in statistics and research methods (covering at least five topics such as non-parametric tests, regression, (repeated measures) ANOVA, logistic regression, mediation or psychometrics), skills in statistical software, and at least 30 ECTS of advanced courses related to clinical psychology",
      "Selection (fixed number of places): you are ranked on your grades in general psychology, the clinical domain and methods and statistics (an average of 8.0 or higher on the Dutch scale counts as excellent) and on a motivation statement judged on reasoning, fit with the programme and clarity",
      MASTER_ENGLISH,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Computer Science",
    slug: "leiden-university-msc-computer-science",
    level: "Master",
    field: "Computer Science",
    duration: "2 years full-time (120 ECTS)",
    campus: LEIDEN,
    tuitionNote: masterFee("€23,300", "Faculty of Science"),
    description:
      "Leiden's two-year MSc Computer Science, taught at the Leiden Institute of Advanced Computer Science (LIACS), combines theoretical, experimental and applied computer science and trains you as an independent researcher. You choose a specialisation. The research-oriented ones are Advanced Computing and Systems (high-performance, embedded, cloud and distributed computing), Artificial Intelligence (machine learning, optimisation and decision support), Bioinformatics, Data Science: Computer Science (the statistical and computational side of data science) and Foundations of Computing (algorithms and software verification). Other options combine computer science with business studies, high-tech innovation, cyber security and intelligence, science communication and society, or education (partly taught in Dutch, leading to a Dutch teaching qualification). Research-oriented specialisations consist of mandatory courses, electives and a master's thesis research project, and you can tailor your programme from a wide range of in-house courses. The specialisations that combine computer science with education or with science communication and society include 30-60 ECTS of specific modules in year two. Students are expected to bring a laptop running Windows or Linux, ideally with a modern mid-range GPU, while heavy computations run on university servers. LIACS works closely with companies, research institutes and government, and Leiden reports that 96.9% of graduates have a full-time job, found on average 1.3 months after graduating.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/master/computer-science",
    degree: "Master of Science (MSc) in Computer Science",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Software engineer",
      "Researcher or PhD candidate",
      "Business intelligence specialist",
      "Product manager or IT manager",
      "Consultant",
    ],
    intake: "September 2027 or February 2028",
    applicationDeadline: MASTER_DEADLINE_STANDARD,
    admissionRequirements: [
      "A bachelor's in computer science or artificial intelligence, or in a computer-science-related field, from a research university at Dutch level, with at least 90 ECTS (or equivalent) of computer science courses and projects. With 60-90 ECTS you may be admitted only after a prescribed pre-master's programme; Leiden advises against applying if you do not meet the 90 ECTS requirement",
      "Graduates of a Dutch university of applied sciences (hbo) in a related field need a diploma from the last five years and an average final grade of at least 7.5, and are usually offered a pre-master's of up to 30 ECTS",
      MASTER_ENGLISH,
      "The Computer Science and Education specialisation also requires Dutch at an advanced level (for example the TUL Advanced exam or a Certificaat Nederlands als Vreemde Taal at Educatief level)",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Biomedical Sciences",
    slug: "leiden-university-msc-biomedical-sciences",
    level: "Master",
    field: "Biomedical Sciences",
    duration: "2 years full-time (120 ECTS)",
    campus: "Leiden University Medical Center (LUMC), Leiden",
    tuitionNote: masterFee("€23,300", "Faculty of Medicine/LUMC (Biomedical Sciences)"),
    description:
      "Taught at the Leiden University Medical Center (LUMC), where research, education and patient care sit side by side, this two-year master works at the intersection of medicine and the natural sciences: the molecular, genetic and physiological causes of disease, and how knowledge moves from bench to bedside. The first, common part (60 ECTS) gives everyone a solid biomedical base through short courses on writing and valorising a research proposal, clinical research in practice and scientific conduct, at least 12 ECTS of Frontiers of Science courses on the latest research, electives, a career orientation module and a research internship of at least 29 ECTS. The second year (60 ECTS) is devoted to a specialisation: Research, for a scientific career; Management, covering business and entrepreneurship in science-driven organisations; Communication, for roles between science and society; or Education, which is taught in Dutch and leads to a Dutch biology teaching qualification. A separate Health specialisation is open only to students who also follow LUMC's master in Medicine. Teaching uses lectures, workgroups, practicals, tutorials and internships, and the flexible design lets you follow your interests in the order that suits you. A maximum of 100 students start each year, and Leiden reports that over 90% of graduates find work within six months (WO-monitor 2023).",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/master/biomedical-sciences",
    degree: "Master of Science (MSc) in Biomedical Sciences",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "PhD candidate and biomedical researcher in or outside academia",
      "Project manager or coordinator in a science-driven company",
      "Clinical research associate or quality management specialist",
      "Science communicator, journalist or policy officer",
      "Research and development (product developer)",
    ],
    intake: "September 2027 or February 2028",
    applicationDeadline:
      "For all applicants (EU and non-EU): apply in Studielink by 1 April 2027 for the September 2027 intake or by 15 October 2027 for February 2028, then submit all requested documents in uSis within 7 days of the deadline. Scholarship deadlines are usually earlier",
    admissionRequirements: [
      "A bachelor's in biomedical sciences or an equivalent degree from a research university, with a grade point average of at least 6.0 on the Dutch scale (or equivalent)",
      "At least three months of research experience in a final project or internship and at least three weeks of laboratory skills, plus prior coursework in immunology (6 ECTS), pathology (6), biostatistics (6), neuroscience (6) and molecular biology (9); gaps of up to 15 ECTS can be made up with LUMC courses during the master",
      "Selection: a maximum of 100 first-year places; every applicant must submit a request for admission and goes through a qualitative selection",
      MASTER_ENGLISH,
      "The Education specialisation also requires advanced Dutch (TUL Advanced exam or an equivalent Dutch as a Second Language certificate)",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Public Administration: International and European Governance",
    slug: "leiden-university-msc-public-administration-international-and-european-governance",
    level: "Master",
    field: "Public Administration",
    duration: "1 year full-time (60 ECTS)",
    campus: THE_HAGUE,
    tuitionNote: masterFee("€22,900", "Faculty of Governance and Global Affairs"),
    description:
      "Leiden's one-year MSc Public Administration studies how political, administrative, economic and social actors are managed, steered and coordinated, from the behaviour of individual public managers up to international cooperation. In the International and European Governance specialisation you focus on how international, EU and national or local governance systems interact, and how that interplay shapes governments' ability to deal with cross-border problems. You learn to design governance solutions using up-to-date research on EU and international institutions and decision-making. Every student takes two core courses, Public Institutions and Public Policy and Values (10 ECTS together), and the skills course Research Design (5 ECTS); you then take four specialisation courses (20 ECTS) and one elective (5 ECTS), and finish with a 20 ECTS master's thesis based on your own research. Teaching happens in small working groups with guest lecturers from practice, on a modern campus in the centre of The Hague, close to national government and many international organisations. The other specialisations are Economics and Governance and Public Management and Leadership. Non-EU graduates of Leiden can apply for the Dutch orientation year permit to look for work for up to twelve months after graduating.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/master/public-administration/international-and-european-governance",
    degree: "Master of Science (MSc) in Public Administration (specialisation International and European Governance)",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Policy adviser or policymaker in (semi-)government (the most common role among alumni)",
      "Project manager",
      "Consultant",
      "Lobbyist or public affairs professional",
      "PhD candidate",
    ],
    intake: "September 2027 or February 2028 (the programme has both intakes)",
    applicationDeadline: MASTER_DEADLINE_STANDARD,
    admissionRequirements: [
      "A bachelor's in public administration, political science, public management, public economics or a closely related field from a research university, with proven competence in social science research methods from earlier coursework",
      "Alternatively, any research-university bachelor's plus Leiden's minor 'Public Administration: Multi-Level Governance' (or 'Bestuurskunde') with research-methods competence; graduates in cultural anthropology, pedagogical sciences, law or public health can qualify through the prescribed pre-master's programme",
      MASTER_ENGLISH,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Crisis and Security Management",
    slug: "leiden-university-msc-crisis-and-security-management",
    level: "Master",
    field: "Crisis and Security Management",
    duration: "1 year full-time (60 ECTS)",
    campus: THE_HAGUE,
    tuitionNote: masterFee("€22,900", "Faculty of Governance and Global Affairs"),
    description:
      "Crisis and Security Management (CSM) is a one-year, English-taught master that prepares you to become a reflective, academically trained professional in the governance of crisis and security, from terrorism and war to cyber threats and natural disasters. Before you start you choose one of six specialisations, which cannot be switched during the year: Violence, Interventions and Policing; Governance of Crisis; Terrorism and Political Violence; Cybersecurity Governance; War and Peace Studies; or Intelligence and National Security. Everyone takes three common courses, Security Challenges in a Globalizing World (4 ECTS), Governing Security Networks (5 ECTS) and Security and the Rule of Law (5 ECTS), followed by four specialisation courses of 10 ECTS each and one CSM-only elective (5 ECTS). Instead of a classic thesis you graduate with a portfolio (1 ECTS) of assignments and a reflection paper showing how you met the learning outcomes, including research skills such as literature review, data collection and case analysis. Teaching uses enquiry-based, activating methods with real-life cases in an international group, in the centre of The Hague. Leiden reports that almost 63% of graduates land a first job within three months and nearly 92% within a year.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/master/crisis-and-security-management",
    degree: "Master of Science (MSc) in Crisis and Security Management",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Policy officer at a ministry, embassy, EU institution or local government",
      "Consultant",
      "Crisis response coordinator",
      "Network security manager",
      "Research assistant",
    ],
    intake: "September 2027 (only the Violence, Interventions and Policing specialisation also starts in February)",
    applicationDeadline: `${MASTER_DEADLINE_STANDARD}. The February intake is only possible for the Violence, Interventions and Policing specialisation`,
    admissionRequirements: [
      "Direct admission with a bachelor's in security studies, public administration, political science, European studies, criminology, PPLE or international relations from a recognised Dutch research university",
      "Other research-university bachelor's degrees qualify with at least 30 ECTS of governance, crisis or security courses and at least 20 ECTS of empirical social-science research skills; a shortfall of up to 5 ECTS can be bridged with three certified MOOCs from a recognised university, but degrees far from the field (for example biology, physics or languages) cannot",
      "Applicants who are not directly admissible apply through Studielink and uSis and are assessed individually; writing samples help show your research skills",
      MASTER_ENGLISH,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MA International Relations: Global Conflict in the Modern Era",
    slug: "leiden-university-ma-international-relations-global-conflict-in-the-modern-era",
    level: "Master",
    field: "International Relations",
    duration: "1 year full-time (60 ECTS)",
    campus: LEIDEN,
    tuitionNote: masterFee("€22,900", "Faculty of Humanities"),
    description:
      "Global Conflict in the Modern Era is one of five specialisations in Leiden's humanities-based MA in International Relations, alongside Culture and Politics, European Union Studies, Global Order in Historical Perspective and Global Political Economy. It explores patterns of war and peace in the modern world by combining history with the political and social sciences: core concepts and classic approaches to the study of war, newer critical perspectives, and other forms of political violence such as terrorism, insurgency and genocide. The year consists of a specialisation core course, a general course, a thesis preparation course, two electives and a master's thesis on a topic you choose, with supervisors across many areas of expertise. You can also do an internship in the Netherlands or abroad; students have interned at the Dutch Ministries of Defence and Foreign Affairs, the Netherlands Permanent Mission to the UN, the Clingendael Institute, the International Centre for Counter-Terrorism and The Hague Centre for Strategic Studies (you find the placement yourself, and it may delay graduation). Through a special agreement, Leiden IR graduates can apply to Johns Hopkins SAIS Europe in Bologna and enter the second year of its two-year MA in International Affairs. Places are limited to 120 a year (80 in September, 40 in February).",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/master/international-relations/global-conflict-in-the-modern-era",
    degree: "Master of Arts (MA) in International Relations (specialisation Global Conflict in the Modern Era)",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Policy officer at a ministry or other government body (51% of recent alumni work in (semi-)government)",
      "Communications officer at an NGO",
      "Journalist, editor or political reporter",
      "Consultant (for example in cyber security networks)",
      "PhD candidate or researcher",
    ],
    intake: "September 2027 or February 2028",
    applicationDeadline:
      "All applicants: 1 April 2027 for the September 2027 intake, 15 October 2027 for February 2028. Register in Studielink, then complete the application and upload documents in uSis before the deadline",
    admissionRequirements: [
      "A research-university bachelor's at Dutch level in the social sciences, humanities, law or economics, including at least 30 ECTS comparable to Leiden's International Studies courses in world history, introduction to international studies, cultural interaction or communication across cultures, global political economy, international relations and the politics of a world region",
      "Qualitative requirements: an average of at least 6.5 on the Dutch scale (or equivalent), evidence of suitability such as relevant internships, an honours programme or international work experience, and clear motivation for this specialisation",
      "Application file: grade list, a CV with two referees (at least one academic), a 700-1,500 word motivation letter listing your relevant courses, and, if your transcript does not show the required background, a 1,250-word essay; applicants who meet the requirements are ranked for the limited places, and there is no pre-master's route",
      MASTER_ENGLISH,
    ],
  },
  {
    ...UNIVERSITY,
    name: "Advanced LL.M. Public International Law: International Criminal Law",
    slug: "leiden-university-llm-public-international-law-international-criminal-law",
    level: "Master",
    field: "Law",
    duration: "1 year full-time (60 ECTS) or 2 years part-time",
    campus: "Leiden and The Hague",
    tuitionNote: advancedLlmFee(
      "Part-time study costs €12,500 a year"
    ),
    description:
      "International Criminal Law is one of two specialisations of Leiden Law School's Advanced LL.M. in Public International Law (the other is Peace, Justice and Development). It is aimed at qualified lawyers, excellent law graduates with a background in public international law, and professionals already working in the field. You build a solid grounding in substantive international criminal law and international criminal procedure, and in how they connect with international human rights law, international humanitarian law and general public international law. General courses cover Public International Law, International Institutional Law, International Humanitarian Law and International Human Rights Law; specialisation courses cover International Criminal Trials, International Crimes, Individual Criminal Responsibility, Law and Practice of the ICC, International Criminal Procedure, and Advocacy and Criminal Litigation. Seminars cover topics such as international crimes, modes of liability, general principles and obstacles to enforcement, with a strong emphasis on research skills, papers, presentations and guest lectures. You are taught by academics and by practitioners from international courts, and part of the teaching takes place in The Hague, which hosts many international courts and tribunals and offers internship and job opportunities. The programme starts in September only.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/master/public-international-law/international-criminal-law",
    degree: "Master of Laws (LL.M.) in Public International Law (specialisation International Criminal Law)",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Lawyer or legal officer at international courts and tribunals (e.g. the ICC, the International Residual Mechanism for Criminal Tribunals or the Kosovo Specialist Chambers)",
      "Roles in national courts, government agencies or specialised international crimes units",
      "Human rights advocacy, monitoring and documentation at NGOs",
      "Work with transitional justice mechanisms",
      "Diplomat or academic researcher",
    ],
    intake: "September 2027 (no February intake)",
    applicationDeadline:
      "1 April 2027 if you need a Dutch visa or residence permit (also if extending a Dutch study permit), 15 May 2027 if you do not, both at 23:59 CET. Apply in Studielink, then complete the application in uSis. Admitted students who need a visa must have met the English requirement before Leiden can apply for the permit",
    admissionRequirements: [
      "A full law degree that gives access to legal practice in the country where it was obtained (or an equivalent degree; a degree in a related discipline with enough law may be accepted at the Board's discretion), with consistently strong grades",
      "At least 120 ECTS of law courses (a shortfall of up to 20 ECTS can be offset by relevant legal experience such as moot courts or internships) and at least 10 ECTS of international law coursework",
      "At least six months of relevant work experience (internships, jobs or voluntary work), shown in a detailed CV with exact dates and FTE, plus very positive reference letters and a motivation letter covering your goals, intercultural skills, intended thesis topic and career plans. Motivation letters written or edited with generative AI can be rejected, and meeting the requirements does not guarantee a place",
      LAW_ENGLISH,
    ],
  },
  {
    ...UNIVERSITY,
    name: "Advanced LL.M. Air and Space Law",
    slug: "leiden-university-llm-air-and-space-law",
    level: "Master",
    field: "Law",
    duration: "1 year full-time (60 ECTS), or 2 years part-time or blended learning",
    campus: LEIDEN,
    tuitionNote: advancedLlmFee(
      "Part-time and blended-learning students pay €12,500 a year"
    ),
    description:
      "Leiden's Advanced LL.M. in Air and Space Law, run with the International Institute of Air and Space Law, combines public air law, private air law and space law with a clearly European as well as international dimension, which Leiden describes as unique in the world. In one intensive year you learn to handle questions such as passenger safety, accident investigation, environmental protection, drones, fair competition, the sustainability of space activities and the militarisation of outer space, together with related fields such as public international law, EU law, competition law and business management. Courses include Private Air Law, Public Air Law, Air Transport Competition Law, International Space Law and Policy, European and Commercial Perspectives of Space Law, and Finance and Procurement of Aerospace Activities, along with a moot court competition, an air and space law internship and a thesis. Teaching comes from the institute's own staff, visiting professors and practitioners, and students come from every continent. The programme suits law graduates and practitioners from law firms, airlines, aerospace companies, civil aviation authorities, telecoms or government who want to specialise; besides the full-time year there is a two-year blended-learning route for working professionals.",
    officialProgramUrl: "https://www.universiteitleiden.nl/en/education/study-programmes/master/air-and-space-law",
    degree: "Master of Laws (LL.M.) in Air and Space Law",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Lawyer at a law firm or consultancy specialising in aviation and space",
      "Legal counsel at an airport, airline or aerospace manufacturer",
      "Officer at a civil aviation authority, national space agency or ministry",
      "Roles at international organisations such as ICAO, UNOOSA, EUROCONTROL, the EU Agency for the Space Programme or ESA",
      "PhD research in air or space law",
    ],
    intake: "September 2027 or February 2028",
    applicationDeadline: MASTER_DEADLINE_STANDARD,
    admissionRequirements: [
      "A full law degree that gives access to legal practice in the country where it was obtained (or an equivalent; a related degree with enough law may be accepted at the Board's discretion), with evidence of excellent academic results",
      "At least six months of documented work experience in air and/or space law or connected fields (for example at a law firm, as an intern or as a volunteer), shown in a detailed CV with exact dates and FTE",
      "A motivation letter showing your interest in air and space law, and two recommendation letters on your academic and/or professional ability, at least one from an academic staff member",
      LAW_ENGLISH,
    ],
  },
];
