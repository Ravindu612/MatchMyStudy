import type { Program } from "../../programs";

// Utrecht University (UU), Utrecht, the Netherlands: 6 English-taught bachelor's programmes and 9 English-taught
// master's programmes, chosen for their popularity with international students (University College Utrecht liberal
// arts and sciences, global sustainability science, PPE, economics and business economics, English language and
// culture, molecular and biophysical life sciences, AI, applied data science, sustainable development, business
// informatics, public international law, neuroscience and cognition, social/health/organisational psychology,
// banking and finance, international management).
// Sources (viewed 4 December 2026):
// - Programme pages on uu.nl (https://www.uu.nl/en/bachelors/... and https://www.uu.nl/en/masters/...): key facts,
//   study programme, tracks, career prospects / after graduation, application and admission (non-Dutch diploma or
//   degree) and tuition-fee subpages, linked per programme below
// - Regulations for Enrolment and Tuition Fees 2027-2028 (adopted 6 October 2026), articles 22-23:
//   https://students.uu.nl/sites/default/files/Regulations%20for%20Enrolment%20and%20Tuition%20Fees%202027-2028%20%28EN%29.pdf
// - Tuition fees per programme 2026-2027 and 2027-2028 (list dated 3 September 2026):
//   https://students.uu.nl/sites/default/files/uu.tuition-fees-per-programme.2026-2027.pdf
// - Bachelor's and master's tuition-fee pages: https://www.uu.nl/en/bachelors/general-information/how-to-apply/fees/tuition-fees
//   and https://www.uu.nl/en/masters/general-information/application-and-admission/fees/tuition-fees
// - Application fees: https://www.uu.nl/en/bachelors/general-information/how-to-apply/fees/application-fee and
//   https://www.uu.nl/en/masters/general-information/application-and-admission/fees/application-fee
// - English requirements (EMI levels): https://www.uu.nl/en/bachelors/general-information/how-to-apply/english-language-requirements/emi-ready,
//   .../emi-advanced and https://www.uu.nl/en/masters/general-information/application-and-admission/english-language-requirements/emi-experienced
// - University College Utrecht entry requirements, dates and deadlines, required documents and fees & finances:
//   https://www.uu.nl/en/organisation/university-college-utrecht/how-to-apply/degree-students/...
// Fees are UU's institutional rates for 2027/2028 (the year these September 2027 applications are for), payable by
// students without an EU/EEA, Swiss or Surinamese nationality. The rate depends on the programme's funding level:
// bachelor's €15,100 (arts, humanities and social sciences) or €18,700 (science), master's €22,000 (arts, humanities
// and social sciences) or €26,100 (science and biomedical sciences), with special rates for University College
// Utrecht (€21,600) and PPE (€17,900). Note: when checked, the "Key facts" box on several master's pages showed a
// different institutional figure (€22,000 for science programmes, €21,917 for social-science/economics/law
// programmes); the fee regulations, the per-programme fee list and each programme's own "Tuition fees and financial
// support" page all agree on the figures used here.

const UNIVERSITY = {
  universitySlug: "utrecht-university",
  universityName: "Utrecht University",
  country: "Netherlands",
  language: "English",
  programType: "Full-time",
} as const;

const SCIENCE_PARK = "Utrecht Science Park, Utrecht";
const UTRECHT = "Utrecht";

const FEE_SOURCE = "Source: UU Regulations for Enrolment and Tuition Fees 2027-2028 and UU's fee list per programme";

const STATUTORY =
  "EU/EEA, Swiss and Surinamese nationals who meet the Dutch legal conditions pay the statutory fee instead: €2,771 for full-time study in 2027/2028";

const HOUSING =
  "Housing, insurance, study materials and living costs come on top. UU warns that finding a room in Utrecht is hard and often underestimated, and advises reconsidering enrolment if you have not found housing before the academic year starts";

const BACHELOR_APP_FEE =
  "Applicants pay a non-refundable €100 application fee in OSIRIS Online Application (paid once even if you apply to more than one UU programme; valid for three years)";

const MASTER_APP_FEE =
  "Applicants with a non-Dutch degree pay a non-refundable €100 application fee in OSIRIS Online Application (paid once even if you apply to several UU master's; valid for three years; no fee if you apply on the basis of a Dutch degree)";

function bachelorFee(amount: string, band: string) {
  return `Institutional tuition fee (non-EU/EEA students) for 2027/2028: ${amount} a year, UU's rate for ${band} bachelor's programmes. ${STATUTORY}. The fee is set per academic year, so later years may be higher. ${BACHELOR_APP_FEE}. ${HOUSING}. ${FEE_SOURCE}`;
}

function masterFee(amount: string, previous: string, band: string) {
  return `Institutional tuition fee (non-EU/EEA students) for 2027/2028: ${amount} a year (${previous} in 2026/2027), UU's rate for ${band} master's programmes. ${STATUTORY}. ${MASTER_APP_FEE}. ${HOUSING}. ${FEE_SOURCE}`;
}

// ---------- Bachelor's (shared) ----------

const BACHELOR_INTAKE = "September 2027 (bachelor's programmes start once a year, in September)";

const BACHELOR_DIPLOMA =
  "Academic entry: a secondary school diploma that UU's International Student Admissions rates as equivalent to the Dutch pre-university (VWO) diploma; only the VWO gives direct access to Dutch universities, so check your diploma in UU's diploma equivalency list";

const EMI_READY =
  "English language (UU's EMI-ready level): IELTS Academic 6.0 overall (Speaking 5.5, Listening 6.0, Reading 6.0, Writing 5.5); TOEFL iBT including Home Edition, for tests from 21 January 2026, 4.5 overall on the 1-6 scale (Speaking 3.5, Listening 4, Reading 4, Writing 3.5), or 83 overall (Speaking 16, Listening 17, Reading 18, Writing 16) for older tests; Cambridge C1 Advanced 169 or C2 Proficiency 180 (Speaking and Writing 162, Listening and Reading 165). IELTS and TOEFL results may be at most two years old; IELTS Online, IELTS One Skill Retake and TOEFL MyBest scores are not accepted, nor are tests not on UU's list. You are exempt with, for example, an IB Diploma with English A or B, a European Baccalaureate with English L1 or L2, a French Baccalauréat Général/BFI (American or British section), a secondary diploma from Australia, Canada, Ireland, Malta, New Zealand, Singapore, South Africa, the UK or the USA, many European school-leaving diplomas with English as an exam subject (UU lists the conditions per country), or a year of completed English-taught higher education in a listed country";

const EMI_ADVANCED =
  "English language (UU's EMI-advanced level): IELTS Academic 7.0 overall with 6.5 in every section; TOEFL iBT including Home Edition 5 overall and 5 in every section (1-6 scale, tests from 21 January 2026) or 100 overall with Speaking 25, Listening 22, Reading 24 and Writing 24 (older tests); Cambridge C1 Advanced or C2 Proficiency 185 with 176 per skill. IELTS and TOEFL results may be at most two years old; IELTS Online, One Skill Retake and TOEFL MyBest scores are not accepted. Exempt: a secondary diploma from Australia, Canada, Ireland, New Zealand, Puerto Rico, Singapore, the UK, the USA or South Africa, an IB Diploma with English A or B, a European Baccalaureate with at least 5.0 for English L1 or 7.0 for English L2, and certain other diplomas with high English grades listed by UU";

const BACHELOR_DOCS =
  "Application: register in Studielink (applications open 1 October 2026), then upload a scan of your passport, diploma(s) or diploma statement, transcripts (with official translations if needed) and your English test result in OSIRIS Online Application. UU aims to send its admission decision within three weeks of receiving a complete application";

const BACHELOR_DEADLINE =
  "Non-EU/EEA applicants: 1 April 2027 (also for non-EU students already holding a Dutch study residence permit); EU/EEA applicants: 1 May 2027. Applications open on 1 October 2026, and UU advises applying well before the deadline because incomplete files submitted at the last minute cannot be considered";

// ---------- Master's (shared) ----------

const MASTER_INTAKE = "September 2027 (the academic year starts in September)";

const MASTER_DEADLINE =
  "For the September 2027 intake (applications open 1 October 2026): 1 February 2027 if you are applying for a scholarship, 1 April 2027 for non-EU/EEA passport holders and 1 June 2027 for EU/EEA passport holders. Deadlines close at 23:59 Dutch time, and your Studielink registration, documents in OSIRIS Online Application and application fee must all be complete by then. UU aims to decide within 20 working days of a complete file";

const MASTER_DEGREE_CHECK =
  "Degree level: UU's International Student Admissions checks, using Nuffic standards, that your degree is equivalent to a bachelor's from a Dutch research university";

const EMI_EXPERIENCED =
  "English language (UU's EMI-experienced level): IELTS Academic 6.5 overall with 6.0 in every section; TOEFL iBT including Home Edition 4.5 overall on the 1-6 scale (Speaking 4, Listening 4.5, Reading 4.5, Writing 4) for tests from 21 January 2026, or 93 overall with 20 per section for older tests; Cambridge C1 Advanced 176 or C2 Proficiency 180 (169 per skill). IELTS and TOEFL results may be at most two years old; IELTS Online, One Skill Retake and TOEFL MyBest scores are not accepted. Exempt: a fully English-taught bachelor's or master's from an EU country or from countries such as Australia, Canada, Ghana, Kenya, New Zealand, Nigeria, Norway, Singapore, South Africa, Switzerland, Uganda, the UK, the USA or Zimbabwe (see UU's full list)";

const MASTER_DOCS =
  "Application file (upload in OSIRIS Online Application after registering in Studielink): diploma or proof of anticipated degree, transcript (with official translations if needed), motivation statement, CV, English test result and a copy of your passport";

const USE_ENGLISH_TIMING =
  "You can apply before taking your English test, but U.S.E. needs your official result by 15 June 2027 if you need a visa (otherwise by 1 September 2027)";

export const utrechtUniversityPrograms: Program[] = [
  // ---------- Bachelor's ----------
  {
    ...UNIVERSITY,
    name: "BA/BSc Liberal Arts and Sciences (University College Utrecht)",
    slug: "utrecht-university-ba-bsc-liberal-arts-and-sciences-university-college-utrecht",
    level: "Bachelor",
    field: "Liberal Arts and Sciences",
    duration: "3 years full-time",
    campus: "University College Utrecht residential campus, Utrecht",
    tuitionNote:
      `Institutional tuition fee (non-EEA students) for 2027/2028: €21,600 a year, UU's special rate for University College Utrecht. UCU raised its non-EEA fee for students starting in 2027/2028; students who started earlier are not affected. EEA, Swiss and Surinamese students pay €5,750 (UCU charges a higher statutory fee as a small-scale, intensive programme). Living on campus is part of the programme: the campus fee was €8,231 for a single room or €4,939 for a shared room in 2026/2027 (2027/2028 rates still to be announced), plus €100 student association (UCSA) membership. Non-EEA students who need a visa pay the first year's tuition in one instalment as part of the visa application, plus a €286 visa/residence permit fee. UCU charges an €85 application fee (not for Dutch VWO holders or refugees). Food, books, insurance and travel come on top. Source: UCU Fees & Finances for Degree Students 2027-2028`,
    description:
      "University College Utrecht (UCU) is Utrecht University's international honours college and the oldest university college in the Netherlands (founded in 1998). Instead of a fixed curriculum you design your own programme from more than 200 courses in 23 subjects across the humanities, social sciences and sciences, guided by a personal tutor. Year one is for exploring: at least one course in each of the three domains plus academic skills courses in writing, presenting and research methods. At the start of year two you declare a major and can add electives or a minor, study abroad for a semester or do an internship. Year three focuses on advanced courses and an individual research thesis. Each semester lasts 15 weeks and you take four courses, with classes of around 20 students and continuous assessment (at least three different assessments per course instead of one final exam). Around 750 students from more than 70 countries live and study together on one campus, with housing guaranteed for three years. Depending on your courses you graduate with a BA or a BSc.",
    officialProgramUrl: "https://www.uu.nl/en/bachelors/university-college-utrecht",
    degree: "Bachelor of Arts (BA) or Bachelor of Science (BSc) in Liberal Arts and Sciences, depending on your curriculum",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Master's study in the Netherlands or abroad (most graduates continue directly, about 40% of them internationally)",
      "Policy adviser or consultant",
      "Lawyer, doctor or psychologist (after further study)",
      "PhD researcher",
      "Marketing and communication roles",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "Fall 2027 intake: Early Round deadline 1 December 2026 (now closed; required for the Rosemary Orr scholarship), Regular Round deadline 1 February 2027, both at 23:59 Dutch time. Interviews run from January to April for the Regular Round and decisions follow on or before 1 May 2027; offers must be accepted by 1 May 2027. Everything, including the English test, the teacher recommendation form and the application fee, must be in by the deadline",
    admissionRequirements: [
      "Diploma: a Dutch VWO diploma (any profile) or a foreign equivalent that meets UCU's grade requirements in its Diploma Equivalency and English Proficiency Requirements document. If you fall short, one completed year of academic university study with at least a 70% average (three-year university) or 80% / GPA 3.5 (four- to six-year university) also makes you eligible",
      "Selection: UCU receives more than 1,000 applications for around 250 places. It looks for academic potential, curiosity, broad interests, social engagement and a fit with a diverse residential community, and may invite you to an interview",
      "English: IELTS Academic 7.0 with no section below 6.5; TOEFL iBT (Home Edition accepted) 100, or 5 on the new scale with Listening, Reading and Speaking 5 and Writing 4.5; Cambridge C1 Advanced or C2 Proficiency 185 (no part below 176); PTE Academic 70 (no part below 60); LanguageCert Academic 75 (no part below 70). Tests may be at most two years old when you apply, unless your diploma exempts you",
      "Application file: passport or EU ID scan, diploma and final transcript (or, if you have not graduated yet, a school-signed diploma statement and your latest grades; predicted grades are not accepted), a statement of academic motivation of 300-500 words in total, the UCU activities form and one academic teacher recommendation submitted through UCU's survey",
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Global Sustainability Science",
    slug: "utrecht-university-bsc-global-sustainability-science",
    level: "Bachelor",
    field: "Sustainability Science",
    duration: "3 years full-time",
    campus: UTRECHT,
    tuitionNote: bachelorFee("€18,700", "science"),
    description:
      "Global Sustainability Science looks at problems such as climate change, energy, water and food from both the natural and the social sciences, and asks how people and nature can both thrive. Year one gives everyone the same broad base: sustainability challenges, mathematics and systems analysis, natural processes, social science for sustainability and research skills, ending with a multidisciplinary fieldwork project on the island of Texel. From year two you follow one of five tracks: Water, Climate & Ecosystems; Energy & Resources; Sustainable & Healthy Food; Governance & Societal Transformation; or Business & Innovation. Year two also covers statistics, philosophy of science and ethics or environmental communication and behaviour, and a Global Transformation Project with international experts. In year three you advise a real client (an NGO, government body or business) in a Consultancy Project and finish with a bachelor's thesis. About a quarter of your courses are electives, which you can use for another track, a minor or a semester abroad. Expect about 40 hours of study a week and a mix of lectures, projects, computer practicals and group work, with a tutor from day one.",
    officialProgramUrl: "https://www.uu.nl/en/bachelors/global-sustainability-science",
    degree: "Bachelor of Science (BSc) in Global Sustainability Science",
    areaOfInterest: "Sustainability & the Environment",
    careerOutcomes: [
      "Sustainability consultant or sustainability manager",
      "Environmental or climate change analyst",
      "Environmental policy adviser",
      "CSR or supply chain sustainability specialist",
      "Project coordinator at an NGO or international organisation",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline: BACHELOR_DEADLINE,
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      "Subjects: mathematics at a level comparable to Dutch VWO Mathematics A or B, plus at least two of biology, chemistry, physics, and economics or geography (not both). Examples: IB Mathematics Analysis & Approaches at SL or Applications & Interpretation at HL with two of Biology HL, Chemistry HL, Physics SL and Economics, Geography or ESS at SL; A-levels including A- or AS-level Mathematics and two of the listed sciences; a US high school diploma plus at least four AP exams scoring 3 or higher, including AP Calculus AB and two of AP Physics 1, Chemistry, Biology and Micro/Macroeconomics or Human Geography. Missing subjects can be made up through Boswell-Bèta or CCVX exams before the start",
      "Matching: after applying you complete a matching form and can join a matching day (8 April or 17 June 2027); matching is not compulsory if you live abroad",
      EMI_READY,
      BACHELOR_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Philosophy, Politics and Economics",
    slug: "utrecht-university-bsc-philosophy-politics-and-economics",
    level: "Bachelor",
    field: "Philosophy, Politics and Economics",
    duration: "3 years full-time",
    campus: "International Campus Utrecht, Utrecht",
    tuitionNote:
      `Institutional tuition fee (non-EU/EEA students) for 2027/2028: €17,900 a year, UU's special rate for PPE as a small-scale, intensive programme. EU/EEA, Swiss and Surinamese students who meet the legal conditions pay €5,542 (a higher statutory fee for the same reason). The fee is set per academic year, so later years may be higher. ${BACHELOR_APP_FEE}. UU also runs a PPE scholarship programme. ${HOUSING}. ${FEE_SOURCE}`,
    description:
      "Utrecht's PPE looks at political and economic problems through four lenses: philosophy, politics, economics and history. UU says it is the only PPE programme in the world that builds history into the core curriculum. In year one you take eight compulsory courses, two per discipline, such as Comparative Democratic Institutions, Major Debates in Global Economic History, Ethics & Public Policy, Microeconomics, Macroeconomics and Political Philosophy, with 12-18 contact hours a week. In year two you pick one of four thematic packages (for example Challenges to the Welfare State or Markets and Regulators) and follow a three-course methods sequence covering qualitative and quantitative research and reasoning, then deepen one discipline. Year three is largely free space, which you can fill with courses at other departments or universities or an internship, and ends with the PPE thesis. The programme admits at most 75 students a year, which UU says makes it the smallest PPE degree in the Netherlands, and all classes and study spaces are in one building on the International Campus Utrecht.",
    officialProgramUrl: "https://www.uu.nl/en/bachelors/philosophy-politics-and-economics",
    degree: "Bachelor of Science (BSc) in Philosophy, Politics and Economics",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Policy adviser in government or the diplomatic service",
      "Banking and economic-sector roles",
      "Research analyst",
      "Journalist or media professional",
      "Master's study and research (about half of graduates go on to a master's)",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline:
      "14 January 2027, 23:59 CET, for all applicants (selective programme; applications opened on 1 October 2026). Both your Studielink application and your complete application file must be in by then. The profile-test invitation is emailed between 15 and 22 January, any online interviews take place on 22-25 March, and decisions are sent before the end of April 2027. Admitted students must accept within two weeks, and proof of your diploma and English (and maths if needed) is due by 31 August 2027",
    admissionRequirements: [
      `${BACHELOR_DIPLOMA}. Non-Dutch applicants go through two processes in OSIRIS: the credential evaluation and the PPE selection`,
      "Mathematics: knowledge at the level of Dutch VWO Mathematics A or B, for example IB Mathematics Analysis and Approaches at SL or Applications and Interpretation at HL, or at least AS-level Mathematics with three A-levels at CCC or better. If you lack it, you can pass a CCVX exam or the OMPT-A test with at least 75% (maximum three attempts)",
      "Selection (maximum 75 students): you are ranked on your achieved grades (no predicted grades), a written motivation in the PPE template, a CV in the PPE template, a recommendation form from a teacher, adviser or mentor, and an online profile test; you may also be invited for an online interview",
      EMI_ADVANCED,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BSc Economics and Business Economics",
    slug: "utrecht-university-bsc-economics-and-business-economics",
    level: "Bachelor",
    field: "Economics",
    duration: "3 years full-time",
    campus: UTRECHT,
    tuitionNote: bachelorFee("€15,100", "arts, humanities and social sciences (including economics)"),
    description:
      "Taught at the Utrecht University School of Economics (U.S.E.), this bachelor's covers both economics (micro, macro and international economics) and business economics (how firms manage their finances), and how the two affect each other. U.S.E. calls its approach the real-world perspective: you apply models and theories to questions such as why people start businesses, what data centres cost society, which climate policies work best and how healthcare can stay affordable. For roughly the first year and a half you take the core major, with courses such as Introduction to Economics and Business Economics, Mathematics for Economists, Microeconomics, Institutions and Welfare, Macroeconomics: European Perspective, accounting and finance, statistics, and organisation and strategy. Nearly half of the programme is optional, so from the end of year one you can build a profile or a dedicated minor combining economics with fields such as geography, law, social sciences or applied data science. Each year has four ten-week periods with eight courses in total. A Dutch-taught version with the same content also exists.",
    officialProgramUrl: "https://www.uu.nl/en/bachelors/economics-and-business-economics",
    degree: "Bachelor of Science (BSc) in Economics and Business Economics",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Master's study (most graduates continue, for example in Banking and Finance, Sustainable Finance and Investments or Economics and Data Analysis)",
      "Risk manager or portfolio/fund manager at a bank (after a master's)",
      "Financial market regulator",
      "Economic policy or business roles",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline: BACHELOR_DEADLINE,
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      "Mathematics: your diploma must include mathematics at an adequate level, for example IB Mathematics Analysis and Approaches at SL or Applications and Interpretation at HL, three A-levels at CCC or better including at least AS-level Mathematics, or a US high school diploma plus at least four AP exams (score 3 or higher) including AP Calculus AB. If you fall short of Dutch VWO Mathematics A, you can qualify through Boswell-Bèta, CCVX or the OMPT-A test (at least 75%, maximum three attempts)",
      "Matching: you complete a matching form and can join a matching day in April or June; participation is not compulsory if you live abroad",
      EMI_READY,
      BACHELOR_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "BA English Language and Culture",
    slug: "utrecht-university-ba-english-language-and-culture",
    level: "Bachelor",
    field: "English Language and Literature",
    duration: "3 years full-time",
    campus: UTRECHT,
    tuitionNote: bachelorFee("€15,100", "arts and humanities"),
    description:
      "This programme combines perfecting your own English with studying how the language works as a system and how Anglophone literature and culture developed. Courses are grouped in packages that you follow with the same group of students. Year one includes phonetics and pronunciation, academic writing, English grammar past and present, Renaissance literature (1400-1700), morphosyntax, literature in English from 1660 to 1850 and 1850 to 1950, and the history of English in the British Isles. From year two you specialise, for example in Language Learning and Teaching across the Lifespan, Self, Others and the Literary World, Transforming Texts, The Social Life of English, or (new from September 2026) Celtic Literatures and Linguistics, where you learn medieval Irish and Welsh. Alongside this you take an interdisciplinary humanities module with students from other programmes. Year three brings a thesis lab and your bachelor's thesis, and you can do an internship in the Netherlands or abroad (students have gone to Dublin, New York and London). Each year has four ten-week blocks, with 12-18 contact hours a week in year one.",
    officialProgramUrl: "https://www.uu.nl/en/bachelors/english-language-and-culture",
    degree: "Bachelor of Arts (BA) in English Language and Culture",
    areaOfInterest: "Literature, Language, & Culture",
    careerOutcomes: [
      "Publishing",
      "Communication roles",
      "English teacher (after UU's two-year teaching master's)",
      "Translator or language trainer (after a master's)",
      "Researcher or PhD candidate in linguistics or literary studies",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline: BACHELOR_DEADLINE,
    admissionRequirements: [BACHELOR_DIPLOMA, EMI_READY, BACHELOR_DOCS],
  },
  {
    ...UNIVERSITY,
    name: "BSc Molecular and Biophysical Life Sciences",
    slug: "utrecht-university-bsc-molecular-and-biophysical-life-sciences",
    level: "Bachelor",
    field: "Life Sciences",
    duration: "3 years full-time (180 EC)",
    campus: SCIENCE_PARK,
    tuitionNote: bachelorFee("€18,700", "science"),
    description:
      "MBLS is an international, English-taught bachelor's that combines biology, chemistry, physics and the pharmaceutical sciences to study life at the molecular and cellular level, for example how biomolecules work in health and disease and how molecules can be designed to fight infection. For the first three semesters you take foundation courses such as molecular cell biology, maths and programming for the life sciences, physical chemistry, organic chemistry of drug molecules, protein function, biophysics, and molecular biology and biochemical techniques, with wet-lab work and computer practicals. Each year has four ten-week periods in which you take two 7.5-credit courses side by side. From the middle of year two you choose electives, grouped into four themes, inside and outside the programme. The degree ends with a three-month research project. You study at the Utrecht Science Park, where teaching, research and biotech companies sit side by side, with a student mentor and a staff tutor from the start.",
    officialProgramUrl: "https://www.uu.nl/en/bachelors/molecular-and-biophysical-life-sciences",
    degree: "Bachelor of Science (BSc) in Molecular and Biophysical Life Sciences",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "Master's study (nearly all graduates continue, for example in Bioinformatics and Biocomplexity or Molecular and Cellular Life Sciences)",
      "Researcher at a university or pharmaceutical company (after a master's)",
      "Business, policy or consulting roles in the life sciences",
      "Science communication or teaching",
    ],
    intake: BACHELOR_INTAKE,
    applicationDeadline: `${BACHELOR_DEADLINE}. If you need a visa or residence permit, any required entry exams, including the English test, must be passed before 15 June 2027`,
    admissionRequirements: [
      BACHELOR_DIPLOMA,
      "Subjects: your diploma must meet MBLS's country-specific requirements for biology, chemistry, physics and mathematics (UU publishes a diploma list covering the IB, the European Baccalaureate and national diplomas; for unlisted countries International Student Admissions decides case by case)",
      "Matching: online matching is voluntary but strongly recommended for applicants who do not live in the Netherlands",
      EMI_READY,
      BACHELOR_DOCS,
    ],
  },

  // ---------- Master's ----------
  {
    ...UNIVERSITY,
    name: "MSc Artificial Intelligence",
    slug: "utrecht-university-msc-artificial-intelligence",
    level: "Master",
    field: "Artificial Intelligence",
    duration: "2 years full-time (120 EC)",
    campus: UTRECHT,
    tuitionNote: masterFee("€26,100", "€25,306", "science"),
    description:
      "Utrecht's selective research master's in AI looks at the field from five angles: computer science, logic, cognitive psychology, philosophy and linguistics. The course part (76 EC) has only two compulsory courses, Methods in AI Research and Philosophy of AI, plus two short mini-courses. You then choose four primary electives from a list of 19 (for example deep learning, reinforcement and causal learning, natural language processing, explainable AI, multi-agent systems, cognitive modelling and logics for safe AI) and four secondary electives, which can come from programmes such as Computing Science, Data Science, Game and Media Technology or Neuroscience and Cognition, or be swapped for a research internship or a 30 EC profile (for example entrepreneurship or complex systems). Year two centres on a 44 EC thesis project, which can be done at UU, at another university or in a company's R&D department. UU's AI Labs, such as the Police Lab AI and the AI & Sustainability Lab, link research with partners. The programme runs parallel to UU's Data Science master's, which concentrates on data processing and analysis.",
    officialProgramUrl: "https://www.uu.nl/en/masters/artificial-intelligence",
    degree: "Master of Science (MSc) in Artificial Intelligence",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "PhD researcher (positions regularly open at UU and other universities)",
      "R&D roles at international companies",
      "AI specialist in banking, insurance or consultancy",
      "Government or policy roles involving AI",
      "Start-up founder",
    ],
    intake: "September 2027 or February 2028 (the programme starts twice a year)",
    applicationDeadline: `${MASTER_DEADLINE}. For a February start the window opens on 1 July, with deadlines of 1 September (non-EU/EEA) and 15 October (EU/EEA)`,
    admissionRequirements: [
      `${MASTER_DEGREE_CHECK}. Bachelor's degrees that are likely to qualify are artificial intelligence or computer science, or a major in cognitive science, linguistics, philosophy, psychology, data science or mathematics with some computer science or AI courses`,
      "Prior knowledge: logic (propositional and predicate), programming, artificial intelligence, the mathematics used in AI, cognitive psychology, formal linguistics and natural language processing, philosophy of AI and the fundamentals of machine learning",
      EMI_EXPERIENCED,
      "Application file: diploma or proof of anticipated degree, transcript, motivation statement, CV, contact details of two referees (who must complete UU's form before the deadline), English test, passport copy, and course descriptions for formal logic and for programming in UU's mandatory templates",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Applied Data Science",
    slug: "utrecht-university-msc-applied-data-science",
    level: "Master",
    field: "Data Science",
    duration: "1 year full-time (60 EC)",
    campus: UTRECHT,
    tuitionNote: masterFee("€26,100", "€25,306", "science"),
    description:
      "Applied Data Science is a fast-paced, one-year selective master's in which you learn to apply data science techniques in a domain you already know. UU offers five focus domains: health sciences, economics, geosciences, social and behavioural sciences, and media studies. The 60 EC programme has a 46 EC course part and a 14 EC thesis. You start with two foundation courses, normally Data Analysis and Machine Learning and Data Wrangling (students with a strong technical background may swap one for Responsible AI & Data Ethics or Data Intensive Systems), then take four electives such as AI and data analysis for (investigative) journalism, plus a colloquium series. Because the curriculum is full, courses from other UU master's do not count towards the degree. The programme stresses responsible use of data and its social impact. It is applied rather than research-oriented, so UU notes it is not the best preparation for a PhD.",
    officialProgramUrl: "https://www.uu.nl/en/masters/applied-data-science",
    degree: "Master of Science (MSc) in Applied Data Science",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Data scientist or data analyst in government",
      "Data roles in industry",
      "Data analyst at research or public institutions",
      "Domain specialist using data (for example in health, economics or media)",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: MASTER_DEADLINE,
    admissionRequirements: [
      "Degree: a sufficient bachelor's from a research university or a university of applied sciences, checked by International Student Admissions against Nuffic standards",
      "Statistics: descriptive and inferential statistics, including tests such as analysis of variance, correlation and regression, and the ability to interpret software output. ADS admissions checks that your statistics courses match UU's in content",
      "Programming: data analysis and statistical modelling in both R and Python, data selection with SQL and regular expressions, and data cleaning and manipulation. Small gaps can sometimes be closed with deficiency courses or a winter/summer school, but non-EEA students must finish these before the June visa deadline",
      EMI_EXPERIENCED,
      "Application file: diploma or proof of anticipated degree, transcript, motivation statement, CV, English test, passport copy and course descriptions",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Sustainable Development",
    slug: "utrecht-university-msc-sustainable-development",
    level: "Master",
    field: "Sustainable Development",
    duration: "2 years full-time (120 EC)",
    campus: UTRECHT,
    tuitionNote: masterFee("€26,100", "€25,306", "science"),
    description:
      "Sustainable Development is a two-year research master's run by the Copernicus Institute of Sustainable Development, aimed at students who want to help societies become more sustainable and fair. It combines systems thinking, research methods and work with real clients. After admission you choose one of four tracks: Energy and Materials (sustainable use of energy and materials and technology transitions), Environmental Change and Ecosystems (sustainable use of land and water), Earth System Governance (how institutions and decisions can speed up change) or Politics, Ecology and Society (power, justice and inequality). In each period of year one you take a course shared by the whole programme, such as Perspectives on Sustainable Development, and a mandatory course from your track, with plenty of room for electives. Courses continue into the start of year two, and the rest of the second year is spent on master's thesis research. UU reports that 90% of graduates work in sustainability as experts, consultants or practitioners.",
    officialProgramUrl: "https://www.uu.nl/en/masters/sustainable-development",
    degree: "Master of Science (MSc) in Environmental Sciences (programme: Sustainable Development)",
    areaOfInterest: "Sustainability & the Environment",
    careerOutcomes: [
      "Sustainability expert or consultant (for example at engineering consultancies such as Royal HaskoningDHV)",
      "Policy officer at international organisations (for example UNEP) or national and local government",
      "Programme roles at NGOs",
      "PhD researcher in sustainability science",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: MASTER_DEADLINE,
    admissionRequirements: [
      `${MASTER_DEGREE_CHECK}. This is a selective programme`,
      "Prior knowledge: sustainability issues (drivers, pressures, impacts and responses), basic mathematics (algebra, functions, powers and roots), natural processes in soil, water, the atmosphere and ecosystems, academic and research skills, and statistics (means, variance, t-tests and correlation). If you miss one area, the admissions committee may set an extra test before the start",
      "Selection also weighs your motivation and grades, the subject of your bachelor's thesis and any sustainability experience outside your studies. UU recommends using your motivation statement and CV to show how you meet each requirement",
      EMI_EXPERIENCED,
      "Application file: diploma or proof of anticipated degree, transcript, motivation statement, CV, contact details of two referees (forms due before the deadline), English test and passport copy",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Business Informatics",
    slug: "utrecht-university-msc-business-informatics",
    level: "Master",
    field: "Information Science",
    duration: "2 years full-time (120 EC)",
    campus: UTRECHT,
    tuitionNote: masterFee("€26,100", "€25,306", "science"),
    description:
      "Business Informatics is a two-year research master's about using information and computing science in organisations: designing and evolving software systems, turning large amounts of data into decisions, and modelling and automating business processes. You are encouraged to choose one of three tracks: Software (requirements engineering, AI and software engineering, software architecture, cybersecurity), Data (data science and society, data-intensive systems, natural language generation, knowledge graphs) or Process (business process management, process mining, digital transformation and architecture). The course part combines seven compulsory courses (32 EC), including research methods, business process management and model-driven engineering, with six electives (45 EC), and the programme is known for how freely you can shape it. Research is a large part of the degree: the master's thesis is an eight-month project done at UU or within an external organisation.",
    officialProgramUrl: "https://www.uu.nl/en/masters/business-informatics",
    degree: "Master of Science (MSc) in Information Science (programme: Business Informatics)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Business analyst",
      "ICT consultant or ICT project manager",
      "Data scientist",
      "Product manager",
      "Chief Information Officer (CIO) or software entrepreneur",
    ],
    intake: "September 2027 or February 2028 (the programme starts twice a year)",
    applicationDeadline: `${MASTER_DEADLINE}. For a February start the window opens on 1 July, with deadlines of 1 September (non-EU/EEA) and 15 October (EU/EEA)`,
    admissionRequirements: [
      `${MASTER_DEGREE_CHECK}. Degrees likely to qualify include artificial intelligence, computer science and information technology, and engineering fields such as computer engineering or industrial design engineering. Holders of a bachelor's from a university of applied sciences need an average of at least 7.5 and at least 8.0 for their graduation project`,
      "Prior knowledge: formal training in information system design (analysis, data and process modelling, evaluation and development methods; 10 EC), research methods and statistics (7.5 EC) and organisation science (structure, strategy, culture), plus a strong interest in research. A missing area may be covered by a 7.5 EC deficiency course in place of an elective",
      EMI_EXPERIENCED,
      "Application file: diploma or proof of anticipated degree, transcript, motivation statement, CV, detailed course descriptions showing you meet the requirements, contact details of one referee, English test and passport copy",
    ],
  },
  {
    ...UNIVERSITY,
    name: "LLM Public International Law",
    slug: "utrecht-university-llm-public-international-law",
    level: "Master",
    field: "Law",
    duration: "1 year full-time",
    campus: UTRECHT,
    tuitionNote: masterFee("€22,000", "€21,342", "arts, humanities, social sciences and law"),
    description:
      "This one-year LLM gives you a broad legal toolkit for today's global problems, from armed conflict to climate change. Everyone takes the General Course in Public International Law and an International Law Moot Court, Capita Selecta (short courses you choose on related topics) and a research and thesis trajectory. You also specialise in one of three tracks: Conflict and Security (international security law and international humanitarian law, including threats such as wars, terrorism and new technologies), Human Rights (principles, institutions and substantive rights, from free speech to the rights of migrants), or Oceans, the Environment and Sustainability (including international environmental law). You work on real cases from the International Court of Justice and other international courts, practise argument in moot courts, and choose much of your own route through the programme. The programme invites practitioners and alumni to share their experience of the hiring process and holds an annual career event.",
    officialProgramUrl: "https://www.uu.nl/en/masters/public-international-law",
    degree: "Master of Laws (LLM) in Public International Law",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Diplomat or legal adviser at a foreign ministry",
      "Lawyer or policy officer at an international organisation, court or tribunal",
      "Legal adviser at an NGO",
      "Attorney specialising in public international law",
      "Lecturer, researcher or PhD candidate in international law",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: `${MASTER_DEADLINE}. UU advises applying as early as possible`,
    admissionRequirements: [
      "Law degree: graduates who completed the basic university curriculum in law and hold a law degree from their home country (bar or professional exams are not required). Liberal arts graduates are also eligible with at least 45 EC of law courses, ideally including public international law or EU law",
      "Basic knowledge of public international law is expected; if you have not studied it, UU recommends its PIL summer school or set textbooks before you start. The selection may include a written assignment and an interview",
      EMI_EXPERIENCED,
      MASTER_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Neuroscience and Cognition",
    slug: "utrecht-university-msc-neuroscience-and-cognition",
    level: "Master",
    field: "Neuroscience",
    duration: "2 years full-time (120 EC)",
    campus: SCIENCE_PARK,
    tuitionNote: masterFee("€26,100", "€25,306", "science and biomedical sciences"),
    description:
      "Neuroscience and Cognition is a two-year international research master's that trains you to study normal and diseased brain function across disciplines. You choose between two tracks. Experimental and Clinical Neuroscience uses state-of-the-art techniques to study how the central and peripheral nervous system develops, works, adapts and becomes diseased, drawing on the genetic, molecular and cellular neuroscience groups at the Utrecht Science Park. Cognitive Neuroscience looks at how the brain supports cognitive abilities, combining behavioural experiments with methods such as fMRI, EEG and TMS. You design much of your own 120 EC programme: compulsory theory courses (15 EC), electives, a mini-project or writing assignment (16.5 EC) and a major research project (51 EC), plus one of eight profiles in year two (for example Life Science and Society or Translational Science), the Life Sciences Academy for professional development and an academic communication course. You work in teams with students from biomedical sciences, psychology, biology, physics, medicine and other backgrounds. Intake is capped at 60 students a year.",
    officialProgramUrl: "https://www.uu.nl/en/masters/neuroscience-and-cognition",
    degree: "Master's degree in Neuroscience and Cognition (two-year research master's)",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "PhD candidate or researcher at a university or research institute",
      "Disease-oriented researcher at a teaching hospital",
      "R&D scientist in the pharmaceutical industry",
      "Policy or management roles in science, industry or healthcare",
      "Clinical roles such as neuropsychologist or clinical physicist",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "For the September 2027 intake (applications open 1 October 2026): 1 February 2027 if you are applying for a scholarship, otherwise 1 April 2027 for all applicants, including EU/EEA passport holders. Deadlines close at 23:59 Dutch time, and your Studielink registration, documents in OSIRIS Online Application and application fee must all be complete by then",
    admissionRequirements: [
      `${MASTER_DEGREE_CHECK}. Bachelor's programmes that are likely to qualify include biology, physics, psychology, artificial intelligence, linguistics, biomedical sciences, medicine, veterinary sciences and pharmaceutical sciences`,
      "Academic record: in-depth knowledge of neuroscience and/or cognition and, as a standard, a GPA of at least 3 or an average grade of at least 7. The committee also looks at time to degree, grade development and research experience; if you fall short on some of these, explain why in your motivation letter",
      "Selection: a well-argued motivation for the programme and your chosen track, a genuine research interest and relevant extracurricular activities. At most 60 students are admitted a year, so eligible applicants may still be turned down",
      EMI_EXPERIENCED,
      "Application file: diploma or proof of anticipated degree, transcript, contact details of two referees (forms due before the deadline), English test, passport copy, motivation statement and CV",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Social, Health and Organisational Psychology",
    slug: "utrecht-university-msc-social-health-and-organisational-psychology",
    level: "Master",
    field: "Psychology",
    duration: "1 year full-time",
    campus: UTRECHT,
    tuitionNote: masterFee("€22,000", "€21,342", "arts, humanities and social sciences"),
    description:
      "This one-year master's looks at how other people shape our thoughts, feelings and behaviour, and how psychologists can use that knowledge for positive change, from online trends and advertising to health campaigns and AI in the workplace. When you apply you choose one of two tracks: Social Influence and Health Promotion (social influence, attitude change and healthier behaviour) or Work and Organisation (how individuals and teams function and stay well at work, with courses such as Work and Performance and Organisational Development). The year opens with From Theory to Intervention and track courses, followed by two electives such as Nudging; Social Influence, Public Communication and Advertising; or Health Promotion and Behaviour Change. Periods 3 and 4 are devoted to a 30 EC internship and thesis, in which you work as a junior psychologist in practice or research. A year-long Academic Professional course helps you build your professional identity and covers topics such as integrity and working with other disciplines.",
    officialProgramUrl: "https://www.uu.nl/en/masters/social-health-and-organisational-psychology",
    degree: "Master of Science (MSc) in Psychology (programme: Social, Health and Organisational Psychology)",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Organisational consultant",
      "Trainer or coach",
      "Behaviour change expert or health psychologist",
      "Marketing, advertising or public communication consultant",
      "Recruitment, selection or HR consultant",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline:
      "For the September 2027 intake (applications open 1 October 2026): 1 February 2027 if you are applying for a scholarship, otherwise 1 April 2027 (EU/EEA and Swiss applicants may get an extension to 1 June, but this is not guaranteed, so UU advises everyone to apply by 1 April). Deadlines close at 23:59 Dutch time and incomplete applications are cancelled. Non-EU applicants may send the English test report after admission, but it is due by 15 June 2027",
    admissionRequirements: [
      `${MASTER_DEGREE_CHECK}`,
      "Prior knowledge: generally a bachelor's in psychology with enough methods and statistics courses and a quantitative bachelor's thesis (theory, methods and data collection, statistical analysis, results and discussion). Without a substantial research report that includes inferential statistics you are unlikely to be admitted. There is no pre-master's for non-Dutch degrees, but a gap in multivariate statistics may be closed with a summer school if the committee allows it",
      EMI_EXPERIENCED,
      "Application file: diploma or proof of anticipated degree and transcripts (in English, Dutch, French, German or Spanish, or officially translated), a list of courses still to complete, UU's Checklist Entry Requirements with syllabi for every listed course, and a copy of your bachelor's thesis or a similar research report (or your research design if it is not finished)",
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc Banking and Finance",
    slug: "utrecht-university-msc-banking-and-finance",
    level: "Master",
    field: "Finance",
    duration: "1 year full-time (60 EC)",
    campus: UTRECHT,
    tuitionNote: masterFee("€22,000", "€21,342", "social sciences and economics"),
    description:
      "Taught at the Utrecht University School of Economics (U.S.E.), this one-year master's explains how the economic environment, economic policy, financial markets and financial institutions interact. It focuses on investment banking in international markets, the regulation of banks and other financial institutions, central bank policy and banks' funding and investment decisions, and risk management and the sustainability of financial systems. You take six compulsory courses (Empirical Economics, Investment Management, Financial Data Analytics, Financial Markets and Institutions, Risk Management in Financial Institutions, and a Fintech research project), two electives in period 3 (such as Valuation in Mergers and Acquisitions or Platform Economy and Business), two shorter courses including Ethics in Finance, and a 15 EC master's thesis. Python programming modules are built into the programme, so you graduate with hands-on data skills.",
    officialProgramUrl: "https://www.uu.nl/en/masters/banking-and-finance",
    degree: "Master of Science (MSc) in International Economics and Business (programme: Banking and Finance)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Roles at central banks such as the European Central Bank or the Dutch central bank",
      "Commercial banking (for example ABN AMRO, HSBC, ING, Rabobank)",
      "Supranational institutions such as the World Bank or IMF",
      "Financial market regulator (for example AFM or BaFin)",
      "Insurance, pension funds, venture capital or economic research institutes",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: `${MASTER_DEADLINE}. ${USE_ENGLISH_TIMING}`,
    admissionRequirements: [
      `${MASTER_DEGREE_CHECK}. The programme looks for a BSc in economics or economics and business economics with a substantial quantitative component, ideally with some banking and finance. Graduates in natural sciences, engineering and mathematics are encouraged to apply, and liberal arts graduates are welcome if their degree is strongly quantitative`,
      "Prior knowledge: solid, demonstrable knowledge of microeconomics, mathematics, macroeconomics, corporate finance and econometrics or advanced statistics, plus research and reporting experience (for example a bachelor's thesis). Programming experience is not required, but an aptitude for it helps",
      "Assessment: the committee judges your knowledge, research skills, motivation and English from your documents and may ask for course descriptions or an online interview",
      EMI_EXPERIENCED,
      MASTER_DOCS,
    ],
  },
  {
    ...UNIVERSITY,
    name: "MSc International Management",
    slug: "utrecht-university-msc-international-management",
    level: "Master",
    field: "International Management",
    duration: "1 year full-time",
    campus: UTRECHT,
    tuitionNote: masterFee("€22,000", "€21,342", "social sciences and economics"),
    description:
      "International Management at the Utrecht University School of Economics (U.S.E.) is for students who want to manage across borders, whether that means exporting or running international sales and supply chains. It combines practical cases with research-based theory on effective and ethical leadership, how economic policy and financial markets shape international business, strategy and corporate social responsibility, and how culture and incentives affect managers, firms and governments. Compulsory courses include Empirical Economics, Topics in Corporate Finance, International Strategic Management, Multinational Organisation, Multinational Corporate Finance, Global Business and Society, Professional Skills and a research project called Frontiers of International Management. In period 3 you choose two electives (for example Business Development Analytics, Management Control Systems or Valuation in Mergers and Acquisitions), and the year ends with a thesis.",
    officialProgramUrl: "https://www.uu.nl/en/masters/international-management",
    degree: "Master of Science (MSc) in International Economics and Business (programme: International Management)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Leadership roles in multinational companies",
      "Manager of international operations or a subsidiary",
      "International business consultant",
      "International business developer for entrepreneurial firms",
    ],
    intake: MASTER_INTAKE,
    applicationDeadline: `${MASTER_DEADLINE}. ${USE_ENGLISH_TIMING}`,
    admissionRequirements: [
      `${MASTER_DEGREE_CHECK}. The programme looks for a BSc in economics or economics and business economics; (international) business administration graduates are also encouraged to apply, as are candidates from fields such as engineering, innovation studies, psychology, sustainability or sociology who have the required knowledge`,
      "Prior knowledge: solid, demonstrable knowledge of microeconomics, macroeconomics, corporate finance and econometrics or advanced statistics, plus research and reporting experience (for example a bachelor's thesis)",
      "Assessment: the committee judges your knowledge, research skills, motivation and English from your documents and may ask for course descriptions or an online interview",
      EMI_EXPERIENCED,
      MASTER_DOCS,
    ],
  },
];
