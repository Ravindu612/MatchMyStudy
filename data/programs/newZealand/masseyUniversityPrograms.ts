import type { Program } from "../../programs";

// Massey University | Te Kunenga ki Pūrehuroa (Auckland, Manawatū/Palmerston North and Wellington campuses, New Zealand):
// 8 undergraduate degrees and 7 taught masters, chosen for their popularity with international students (business,
// accountancy, aviation, information sciences/computing, design, science, food technology, agriculture, analytics,
// management, supply chain and finance). Every programme below is listed by Massey as open to international students
// studying on campus in New Zealand. Sources (viewed 29 November 2026):
// - Qualification pages on massey.ac.nz (https://www.massey.ac.nz/study/all-qualifications-and-degrees/...), with the
//   type/level, time to complete, where you can study, international availability, overview, entry requirements,
//   structure, specialisations (with campus locations), 2027 tuition fees, scholarships and careers sections
// - Entry requirements for international students (country-by-country undergraduate entry, IB and CIE, and the
//   English language score table):
//   https://www.massey.ac.nz/study/entry-requirements-to-study-at-massey/entry-requirements-for-international-students/
// - Admission application due dates for 2027:
//   https://www.massey.ac.nz/study/admission-and-enrolment/key-admission-and-course-enrolment-dates/admission-application-due-dates/
// - Semester dates for 2027: https://www.massey.ac.nz/study/key-dates-for-semesters-exam-periods-other-events/
// - Scholarships: Undergraduate International Study Grants
//   (https://www.massey.ac.nz/study/scholarships-and-awards/undergraduate-international-study-grants/) and Toroa
//   International NCEA Undergraduate Fee Scholarships – Semester 1, February 2027
//   (https://www.massey.ac.nz/study/scholarships-and-awards/toroa-international-ncea-undergraduate-fee-scholarships-semester-1-february-2027/)
// - Immigration New Zealand: Fee Paying Student Visa (https://www.immigration.govt.nz/visas/fee-paying-student-visa/) and
//   Post-Study Work Visa (https://www.immigration.govt.nz/visas/post-study-work-visa/)
// Fees are Massey's published 2027 international tuition estimates in New Zealand dollars (including GST). Most are
// quoted for a full-time year of 120 credits; a few masters are quoted for all 180 credits, and the MBA for its
// 12 months. Estimates depend on the courses you choose. The Student Services Fee and insurance are extra.

const UNIVERSITY = {
  universitySlug: "massey-university",
  universityName: "Massey University",
  country: "New Zealand",
  language: "English",
  programType: "Full-time",
} as const;

const SSF_NOTE =
  "plus the Student Services Fee (NZ$1,236 for a full-time 120-credit year on campus, as listed with the 2027 fees)";

const FEE_EXTRAS =
  "Massey's fees are estimates: the exact amount depends on the courses you enrol in, and charges for study resources, software, trips or contact workshops can be added. Compulsory insurance for international students and living costs are also extra";

// ---------- Undergraduate ----------

const UG_INTAKE =
  "Semester One (orientation 15–19 February; lectures start 22 February 2027) or Semester Two (lectures start 12 July 2027), depending on the courses for your major. Massey recommends international students apply at least 3 months before they plan to start";

const UG_DEADLINE =
  "For new international students, Massey's admission due date is 31 October 2026 for a Semester One 2027 start and 1 May 2027 for Semester Two; applications are still considered after these dates if places are available";

const UG_ENTRANCE =
  "Academic entry (international): you must meet Massey's university entrance standard for the country where you studied. Examples Massey publishes: an IB Diploma of 24 points; three CIE A-Levels taken outside New Zealand and the UK with at least one C grade or better; India – AISSC or ISC Year 12 with an overall average of 75% and at least 60% in English; Sri Lanka – GCE A-Levels with at least 3 credit passes; USA – an accredited High School Diploma with a GPA of at least 2.5/4; Australia – ATAR of 74 or above. Some countries (for example China, the Philippines and Brazil) require a year of university study or a diploma. Massey's Foundation Certificate (International) is a pathway if you don't yet meet the standard";

const UG_ENGLISH =
  "English language (if English is not your first language; results valid for 2 years): IELTS Academic 6.0 overall with no band below 5.5; TOEFL iBT 80 with at least 19 in Writing (or, for tests from 21 January 2026, 4.0 overall and 4.0 in Writing); PTE Academic 50 with no communicative skill below 42; Cambridge English 169 with no skill below 162; Duolingo 105 with no band below 95; or LanguageCert Academic 65 with no band below 60";

const UG_ENGLISH_HIGHER =
  "English language (if English is not your first language; results valid for 2 years): this degree asks for IELTS Academic 6.5 overall with no band below 6.0, or an equivalent – Massey's postgraduate-level equivalents are TOEFL iBT 90 with at least 20 in Writing (or 4.5 overall and 4.0 in Writing for tests from 21 January 2026), PTE Academic 58 with no communicative skill below 50, Cambridge English 176 with no skill below 169, Duolingo 120 with no band below 105, or LanguageCert Academic 70 with no band below 65";

const UG_WORK_RIGHTS =
  "Visa and work: international students need a New Zealand Fee Paying Student Visa, which generally allows part-time work of up to 25 hours a week during study and full-time work in scheduled holidays, depending on visa conditions. After a bachelor's degree with at least 30 weeks of full-time study in New Zealand, graduates can apply once for a Post-Study Work Visa (up to 3 years, depending on the qualification) with open work rights, per Immigration New Zealand";

const STUDY_GRANT =
  "Scholarships: new international students starting this degree full time on campus in 2027 are automatically considered for Massey's Undergraduate International Study Grant of NZ$15,000 towards first-year tuition (no separate application; it appears on your offer of place if awarded; not available to holders of fully funded government scholarships)";

const TOROA_NCEA =
  "Scholarships: international students who finished high school in New Zealand and gained University Entrance can apply for a Toroa International NCEA Undergraduate Fee Scholarship of NZ$10,000 towards first-year tuition for a Semester One 2027 start (applications 1 November 2026 – 31 January 2027). Other awards are listed in Massey's scholarships database";

// ---------- Postgraduate ----------

const PG_INTAKE =
  "Semester One (lectures start 22 February 2027) or Semester Two (lectures start 12 July 2027), depending on the programme and specialisation. Massey recommends international students apply at least 3 months before they plan to start";

const PG_DEADLINE =
  "For new international students, Massey's admission due date is 31 October 2026 for a Semester One 2027 start and 1 May 2027 for Semester Two; applications are still considered after these dates if places are available";

const PG_ENGLISH =
  "English language (if English is not your first language; results valid for 2 years): IELTS Academic 6.5 overall with no band below 6.0; TOEFL iBT 90 with at least 20 in Writing (or, for tests from 21 January 2026, 4.5 overall and 4.0 in Writing); PTE Academic 58 with no communicative skill below 50; Cambridge English 176 with no skill below 169; Duolingo 120 with no band below 105; or LanguageCert Academic 70 with no band below 65";

const PG_WORK_RIGHTS =
  "Visa and work: a New Zealand Fee Paying Student Visa generally allows up to 25 hours of work a week during study and full-time work in scheduled holidays, depending on visa conditions. A master's degree with at least 30 weeks of full-time study in New Zealand can lead to a Post-Study Work Visa of up to 3 years with open work rights (one per person), per Immigration New Zealand";

const PG_SCHOLARSHIPS =
  "Scholarships: Massey's postgraduate awards (such as the Massey University Postgraduate Scholarship) are mainly for students who have already studied at a New Zealand tertiary institution; other awards are listed in Massey's scholarships database";

export const masseyUniversityPrograms: Program[] = [
  {
    ...UNIVERSITY,
    name: "Bachelor of Business",
    slug: "massey-university-bachelor-of-business",
    level: "Bachelor",
    field: "Business",
    duration: "3 years full-time (360 credits)",
    campus: "Auckland campus or Manawatū campus (Palmerston North); some majors are Auckland-only",
    tuitionNote: `2027 international tuition estimate: NZ$39,230 for a full-time year (120 credits), ${SSF_NOTE}. ${FEE_EXTRAS}. ${TOROA_NCEA}`,
    description:
      "Massey's BBus is taught by Massey Business School, which holds AACSB accreditation. From 2027 the degree has 135 credits of core courses – accounting for business decisions, economics of global business, finance, people and organisations, marketing, business in the digital age, responsible leadership and sustainable business operations, plus one option such as business analytics or business law – alongside a 120-credit major and 105 credits of electives. Majors for 2027 are Accountancy, Business Analytics, Digital Business and Innovation, Economics, Finance, Financial Planning and Advice, Human Resource Management and Employment Relations, International Business, Management, Marketing and Property. You can add a second major or a minor, and the school's links with local businesses and community organisations give you chances to apply what you learn.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/bachelor-of-business-UBBSS/",
    degree: "Bachelor of Business (BBus)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Management or financial accountant",
      "Business or policy analyst",
      "Marketing manager or market researcher",
      "Financial analyst or adviser",
      "Human resource manager",
      "Property manager or valuer",
    ],
    intake: UG_INTAKE,
    applicationDeadline: UG_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "No specific subjects are required beyond university entrance; English and maths are desirable, and accounting or economics are useful but not essential",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Accountancy",
    slug: "massey-university-bachelor-of-accountancy",
    level: "Bachelor",
    field: "Accounting",
    duration: "3 years full-time (360 credits)",
    campus: "Auckland campus or Manawatū campus (Palmerston North)",
    tuitionNote: `2027 international tuition estimate: NZ$39,230 for a full-time year (120 credits), ${SSF_NOTE}. ${FEE_EXTRAS}. ${STUDY_GRANT}`,
    description:
      "The BAcc is a specialist degree for students who already know they want to become professional accountants. Most of it – 285 of the 360 credits – is compulsory core study in accounting, finance, law and regulation, ethics and the systems that keep financial information reliable, with a further 45 credits from accountancy and finance courses, a numeracy course and one business elective. Massey says it ranks first in New Zealand for accounting research impact and productivity. With the right electives, graduates meet the academic requirements to start the Chartered Accountants Australia and New Zealand (CA ANZ) programme or join CPA Australia, and can gain exemptions from 9 ACCA and 7 CIMA papers.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/bachelor-of-accountancy-UBACC/",
    degree: "Bachelor of Accountancy (BAcc)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Chartered accountant (audit, tax or advisory)",
      "Management accountant",
      "Financial accountant",
      "Financial manager",
      "Public sector or banking finance roles",
    ],
    intake: UG_INTAKE,
    applicationDeadline: UG_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "No specific entry requirements beyond university entrance",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Aviation (Air Transport Pilot)",
    slug: "massey-university-bachelor-of-aviation",
    level: "Bachelor",
    field: "Aviation",
    duration: "3 years full-time (480 credits)",
    campus: "Manawatū campus (Palmerston North)",
    tuitionNote: `2027 international tuition estimate: NZ$117,780 for a full-time year, as published on the qualification page, ${SSF_NOTE}. Massey's general fee note says its estimates are for 120 credits, while Aviation students take 180 credits in their first year, so confirm the exact annual amount with Massey before you commit. ${FEE_EXTRAS}`,
    description:
      "Massey is the only New Zealand university where you can earn a degree while training as a professional pilot. Everyone completes the Air Transport Pilot major, and all first- and second-year courses are compulsory, combining flight training with university study of the wider aviation industry so you graduate as a 'flight deck manager' rather than just a licence holder. After 360 credits you will have met the requirements for a New Zealand Commercial Pilot Licence with multi-engine and instrument ratings and hold credits for all New Zealand Air Transport Pilot Licence theory exams; the full ATPL then needs 1,500 hours of flight experience and a flight test in a large aircraft.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/bachelor-of-aviation-UBAVT/",
    degree: "Bachelor of Aviation (BAv)",
    areaOfInterest: "Engineering & Applied Sciences",
    careerOutcomes: [
      "Airline pilot",
      "Flight instructor",
      "Airline training captain",
      "Aviation management or training roles",
    ],
    intake:
      "Semester One (lectures start 22 February 2027) or Semester Two (lectures start 12 July 2027). Selection boards are held in early October (and December if needed) for Semester One and in late May/early June for Semester Two",
    applicationDeadline:
      "Selected-entry: international applications close on 30 October 2026 for a Semester One 2027 start and 30 April 2027 for Semester Two",
    admissionRequirements: [
      UG_ENTRANCE,
      "Selected entry: a pass in an 'English-rich' subject at NCEA Level 3/Year 13 or equivalent (for example English, history, geography, economics, biology or business studies); Mathematics (Calculus) and Physics at that level are highly recommended",
      "You apply with a CV and after a trial flight, then pass an online ADAPT test and a selection board (panel interview, pilot aptitude tests including a simulator test, psychometric and physics tests, an essay, vocabulary and maths tests), and complete a Fit and Proper Person declaration",
      "You must hold a CAA New Zealand Class One Medical Certificate no later than one week before your course starts",
      UG_ENGLISH_HIGHER,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Information Sciences",
    slug: "massey-university-bachelor-of-information-sciences",
    level: "Bachelor",
    field: "Computer Science",
    duration: "3 years full-time (360 credits)",
    campus: "Auckland campus (all majors); Computer Science and Software Engineering also at Manawatū campus (Palmerston North)",
    tuitionNote: `2027 international tuition estimate: NZ$42,250–NZ$47,490 for a full-time year (120 credits), depending on courses, ${SSF_NOTE}. ${FEE_EXTRAS}. ${TOROA_NCEA}`,
    description:
      "Massey's BInfSc offers six ICT majors in one degree – Artificial Intelligence, Computer Science, Data Science, Information Systems, Information Technology and Software Engineering – and you can change your major up to the start of second year. Teaching covers mobile apps, graphics and games programming, networks and security, web development, AI, machine learning and data wrangling, with a strong focus on C and C++ alongside Java, Python and SQL. Optional minors include New Zealand's only Games Programming minor. Massey's links with software companies in North Auckland lead to internships, industry projects and holiday work, and students also build websites and apps for charities.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/bachelor-of-information-sciences-UBINS/",
    degree: "Bachelor of Information Sciences (BInfSc)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Software developer or engineer",
      "Systems or business analyst",
      "Data scientist",
      "Database developer or administrator",
      "Network and systems administrator",
      "Web developer",
    ],
    workIntegrated: true,
    intake: UG_INTAKE,
    applicationDeadline: UG_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "No specific entry requirements beyond university entrance; students with excellent results and prior programming experience may be considered for direct entry to second-year computer science courses",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Design",
    slug: "massey-university-bachelor-of-design",
    level: "Bachelor",
    field: "Design",
    duration: "3 years full-time (360 credits)",
    campus: "Wellington campus (Concept Design is also offered at Auckland campus)",
    tuitionNote: `2027 international tuition estimate: NZ$43,380–NZ$46,950 for a full-time year (120 credits), depending on courses, ${SSF_NOTE}. ${FEE_EXTRAS}. ${STUDY_GRANT}`,
    description:
      "The BDes is taught by Massey's College of Creative Arts (Toi Rauwhārangi), whose School of Design dates back to 1886 and is the largest design school in New Zealand. Most of your time is spent making and thinking in studios, workshops and media labs: first year builds fundamental design skills, second year focuses on the techniques and processes of your major, and third year brings more collaboration across disciplines. Majors are Concept Design, Fashion Design, Industrial Design, Integrated Design, Photography, Spatial Design, Textile Design, Visual Communication Design and Mātauranga Toi Māori, and electives let you add a minor or follow pathways such as climate change, material innovation or social change.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/bachelor-of-design-UBDSG/",
    degree: "Bachelor of Design (BDes)",
    areaOfInterest: "Design & Visual Studies",
    careerOutcomes: [
      "Graphic or visual communication designer",
      "Fashion or textile designer",
      "Industrial or product designer",
      "Spatial or interior designer",
      "Concept artist for film, animation or games",
      "Photographer",
    ],
    intake: UG_INTAKE,
    applicationDeadline: UG_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "No specific entry requirements beyond university entrance; after applying you are encouraged to book a Creative Review with the college",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Science",
    slug: "massey-university-bachelor-of-science",
    level: "Bachelor",
    field: "Science",
    duration: "3 years full-time (360 credits)",
    campus: "Manawatū campus (Palmerston North) for most majors; Computer Science, Mathematics and Psychology also at Auckland campus",
    tuitionNote: `2027 international tuition estimate: NZ$43,570 for a full-time year (120 credits), ${SSF_NOTE}. ${FEE_EXTRAS}. ${TOROA_NCEA}`,
    description:
      "Massey's BSc gives you a broad scientific grounding and lets you go deep in one or more subjects. It has 90 credits of core courses, a 120-credit major and plenty of electives, and with careful first-year choices you can switch majors at the end of year one. Majors include Chemistry, Computer Science, Earth Science, Ecology and Conservation, Environmental Science, Mathematics, Microbiology, Molecular Cell Biology, Plant Science, Psychology, Statistics, Sustainable Climate Systems and Zoology (Human Nutrition is offered by distance), and you can add minors such as Physiology or Exercise and Sport Science. Alongside lab and field skills, the degree builds data, communication and project-planning skills, and leads on to Massey's postgraduate science qualifications.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/bachelor-of-science-UBSCN/",
    degree: "Bachelor of Science (BSc)",
    areaOfInterest: "Mathematics & Physical Sciences",
    intake: UG_INTAKE,
    applicationDeadline: UG_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "No specific entry requirements beyond university entrance, but Massey expects a Year 13 background in some of biology, chemistry and physics and at least one mathematics subject; each major's page lists recommended school subjects",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Food Technology with Honours",
    slug: "massey-university-bachelor-of-food-technology-with-honours",
    level: "Bachelor",
    field: "Food Technology",
    duration: "4 years full-time (480 credits)",
    campus: "Manawatū campus (Palmerston North)",
    tuitionNote: `2027 international tuition estimate: NZ$46,950 for a full-time year (120 credits), ${SSF_NOTE}. ${FEE_EXTRAS}. ${STUDY_GRANT}`,
    description:
      "Running for more than 50 years, Massey's BFoodTech(Hons) is described by the University as the only degree in Australasia that combines food science, food engineering and food business. It is parts-based – one part per year – starting with physics, chemistry, maths, biology and engineering fundamentals, then moving through process engineering, industrial microbiology, food chemistry, formulation, nutrition and food law to business, quality management, innovation and packaging in the final year, with project courses throughout. You choose a major in Food Product Technology or Food Process Engineering and can change until midway through third year. You also complete 800 hours of practical work with approved food companies over two summers, and graduates can move straight into industry roles.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/bachelor-of-food-technology-with-honours-UHFDT/",
    degree: "Bachelor of Food Technology with Honours (BFoodTech(Hons))",
    areaOfInterest: "Engineering & Applied Sciences",
    careerOutcomes: [
      "Food technologist",
      "Product development technologist",
      "Process technologist or engineer",
      "Packaging technologist",
      "Quality or food safety manager",
      "Food microbiologist or chemist",
    ],
    workIntegrated: true,
    intake:
      "Semester One (lectures start 22 February 2027); the degree is parts-based, with Part One taken over Semester One and Semester Two and each later part starting in February",
    applicationDeadline: UG_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Recommended preparation: mathematics, physics and chemistry – for example CIE A-Level Mathematics, Physics and Chemistry at grade C, or IB Higher Level Mathematics, Physics and Chemistry at 5 points (applications are assessed case by case). Massey's Certificate or Diploma in Science and Technology can fill gaps",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Agricultural Science",
    slug: "massey-university-bachelor-of-agricultural-science",
    level: "Bachelor",
    field: "Agriculture",
    duration: "3 years full-time (360 credits)",
    campus: "Manawatū campus (Palmerston North)",
    tuitionNote: `2027 international tuition estimate: NZ$43,570 for a full-time year (120 credits), ${SSF_NOTE}. ${FEE_EXTRAS}. ${STUDY_GRANT}`,
    description:
      "Agriculture is central to New Zealand's export economy, and Massey's BAgSci covers the whole system – pastures, crops, animal and soil science, economics and agribusiness, government policy and regulation, and Te Tiriti o Waitangi obligations – along with the use of technology on farms and supporting studies in chemistry, physics, ecology and engineering. Most compulsory courses come in first year, building towards more advanced study in years two and three. Industry experience is built in: you complete at least 26 weeks of full-time practical work, usually on farms and with rural businesses over the summer, and write two reports on it. Teaching uses the Manawatū campus's award-winning multi-function laboratories.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/bachelor-of-agricultural-science-UBAGS/",
    degree: "Bachelor of Agricultural Science (BAgSci)",
    areaOfInterest: "Sustainability & the Environment",
    careerOutcomes: [
      "Agricultural consultant",
      "Farm or agribusiness manager",
      "Rural banker",
      "Technical or sales representative",
      "Biosecurity or policy adviser",
      "Research and development scientist",
    ],
    workIntegrated: true,
    intake: UG_INTAKE,
    applicationDeadline: UG_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "No specific entry requirements beyond university entrance",
      "English language: if English is not your first language and you did not complete your entry qualification in English-medium education, you need IELTS Academic 6.5 with no band below 6.0 (or an equivalent accepted by Massey)",
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Business Administration",
    slug: "massey-university-master-of-business-administration",
    level: "Master",
    field: "Business Administration",
    duration: "12 months full-time (180 credits)",
    campus: "Auckland campus",
    tuitionNote: `Indicative 2027 international full-time (onshore) tuition: NZ$65,160 for the 12-month programme, including eBooks and study materials. Non-tuition fees, insurance and living costs are extra, and course fees can rise each year, so the total is indicative. ${PG_SCHOLARSHIPS}`,
    description:
      "Massey's full-time MBA is a 12-month, on-campus programme in Auckland designed to get you into the New Zealand workforce quickly. It is accredited by AMBA, and Massey Business School is AACSB-accredited. Teaching draws on industry experts, senior executives and internationally experienced faculty, using current case studies, live challenges, consultancy projects and guest speakers, and assessment is through practical, business-focused projects rather than exams. You can finish with or without a specialisation – AI in Strategic Decision-Making, Global Business or Business Sustainability – and the programme ends with an Action Learning project. Progression to Part Two needs a B- average in Part One.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/master-of-business-administration-PMBSM/",
    degree: "Master of Business Administration (MBA)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Senior manager or business leader",
      "Strategy or management consultant",
      "Government or non-profit leadership roles",
    ],
    intake: "Three intakes a year (March, July and November)",
    applicationDeadline:
      "Selected entry: international applications for the first 2027 intake close on 14 December 2026; Massey asks international students to apply at least 3 months before their start date",
    admissionRequirements: [
      "A bachelor's degree (or equivalent experience, per Massey's postgraduate entry rules) plus at least 3 years' relevant work experience – applicants with less are unlikely to be considered",
      "Apply with official transcripts, a CV, a personal statement answering Massey's set questions, and a passport-sized photo",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Analytics",
    slug: "massey-university-master-of-analytics",
    level: "Master",
    field: "Data Analytics",
    duration: "12–18 months full-time (180 credits)",
    campus: "Auckland campus or Wellington campus",
    tuitionNote: `2027 international tuition estimate: NZ$61,560 for all 180 credits, ${SSF_NOTE}. ${FEE_EXTRAS}. ${PG_SCHOLARSHIPS}`,
    description:
      "The Master of Analytics teaches you to turn large volumes of data into insights for business and public-sector decisions. The 12-month route is designed to start in Semester One with the core pillars of statistics, data mining and econometrics, using Python, R and SQL; Semester Two applies these in the Business specialisation, and over Summer School you complete a 60-credit applied analytics project on a real problem with an organisation. The programme is supported by SAS, and students earn the SAS Academic Specialisation. You also learn to present findings convincingly to business audiences. Moving to Part Two needs a B- average in the Part One core courses.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/master-of-analytics-PMANL/",
    degree: "Master of Analytics (MAnalyt)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Data scientist",
      "Data or business analyst",
      "Analytics consultant",
      "Government data specialist",
    ],
    workIntegrated: true,
    intake:
      "Designed to start in Semester One (lectures start 22 February 2027), with the project completed over Summer School",
    applicationDeadline: PG_DEADLINE,
    admissionRequirements: [
      "A relevant bachelor's degree with at least a B- average in the higher-level courses, or any bachelor's degree plus at least 2 years' relevant work experience",
      "Enough background in statistical analysis tools to satisfy the programme coordinator; apply with transcripts and a CV showing your experience with statistical software",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Information Sciences",
    slug: "massey-university-master-of-information-sciences",
    level: "Master",
    field: "Computer Science",
    duration: "18 months full-time (180 credits)",
    campus: "Auckland campus",
    tuitionNote: `2027 international tuition estimate: NZ$47,490 for a full-time year (120 credits), ${SSF_NOTE}. ${FEE_EXTRAS}. ${PG_SCHOLARSHIPS}`,
    description:
      "The MInfSc is a three-semester taught master's in advanced computing, covering topics such as machine learning, computer vision, system security, user interface design and data science, with Part One courses in computer science, data science and information technology (and up to 30 credits of business). On the professional pathway you then spend a full semester on a 60-credit professional practice project, often for a real company, which can lead to a job offer; the research pathway swaps most of the coursework for a 120-credit thesis and suits students heading to a PhD. Classes are small and interactive, and a B- average in Part One is needed to progress. Not every course runs every year.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/master-of-information-sciences-PMINS/",
    degree: "Master of Information Sciences (MInfSc)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Software engineer",
      "Machine learning or computer vision engineer",
      "Data scientist",
      "Security specialist",
      "IT project or technical lead",
    ],
    workIntegrated: true,
    intake: PG_INTAKE,
    applicationDeadline: PG_DEADLINE,
    admissionRequirements: [
      "A Bachelor of Information Sciences or equivalent with at least a B- average in the 300-level major courses; or another bachelor's degree with a B- average at 300 level plus at least 2 years' relevant professional experience (portfolio and possibly an interview)",
      "Apply with transcripts; a CV and portfolio if entering on experience; and a short research-interest summary if your pathway includes at least 90 credits of research",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Management",
    slug: "massey-university-master-of-management",
    level: "Master",
    field: "Management",
    duration: "12–18 months full-time (180 credits), depending on location and start",
    campus: "Auckland campus",
    tuitionNote: `2027 international tuition estimate: NZ$61,640 for all 180 credits, ${SSF_NOTE}. ${FEE_EXTRAS}. ${PG_SCHOLARSHIPS}`,
    description:
      "The Master of Management is a professional, mainly taught master's for graduates of any discipline who want to move into management or step up to a more senior role. A 30-credit core course introduces business management in Aotearoa New Zealand and the tools of professional practice, and you then take 150 credits in one subject: Human Resource Management, International Business, Management, Marketing or Sustainability. The International Business subject, for example, covers exporting, global marketing, foreign exchange basics and managing multinationals, and can be finished in 12 months with a Semester One start. A B- average in Part One is needed to progress. Massey points students aiming for a PhD to its Master of Business Studies instead.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/master-of-management-PMMNG/",
    degree: "Master of Management (MMgt)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Manager or team leader",
      "Human resource manager",
      "Marketing manager",
      "International business or export manager",
      "Sustainability manager",
    ],
    intake: PG_INTAKE,
    applicationDeadline: PG_DEADLINE,
    admissionRequirements: [
      "A relevant bachelor's degree or equivalent with at least a B- average in the highest-level courses, or a Postgraduate Diploma in Business with a B- average (which may earn credit towards Part One)",
      "Apply with official transcripts from all previous universities",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Supply Chain Management",
    slug: "massey-university-master-of-supply-chain-management",
    level: "Master",
    field: "Supply Chain Management",
    duration: "12 months full-time (180 credits)",
    campus: "Auckland campus",
    tuitionNote: `2027 international tuition estimate: NZ$41,040 for a full-time 120 credits, ${SSF_NOTE}. The full programme is 180 credits (the research report is taken over Summer School), so expect the total to be higher than this 120-credit figure. ${FEE_EXTRAS}. ${PG_SCHOLARSHIPS}`,
    description:
      "Massey's MSCM is a professionally focused master's for people building a career in supply chain, logistics, procurement or operations. In 2027 the full-time schedule runs Advanced Research Methods in Business, Value Chain Management and Integrated Logistics in Semester One, then Financial Management, Supply Chain Analytics and Executive Supply Chain Management in Semester Two, finishing with a 60-credit research report over Summer School. Along the way you work on analytics, procurement, digital supply chains, sustainability and resilience, and learn to make evidence-based strategic decisions and lead cross-functional teams across global supply networks.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/master-of-supply-chain-management-PMSPC/",
    degree: "Master of Supply Chain Management (MSCM)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Supply chain analyst or manager",
      "Logistics coordinator or manager",
      "Procurement officer or manager",
      "Inventory planner",
      "Operations manager",
      "Supply chain consultant",
    ],
    intake:
      "Semester One (lectures start 22 February 2027), following Massey's 2027 full-time course schedule",
    applicationDeadline: PG_DEADLINE,
    admissionRequirements: [
      "A relevant bachelor's degree (for example supply chain, logistics, operations, business, engineering, information systems, analytics or economics) with at least a B average in 300-level major courses plus 2 years' relevant professional experience; or any bachelor's degree with a B average plus 5 years' relevant experience. A relevant postgraduate diploma with a B average plus 2 years' experience may also be considered",
      "Apply with official transcripts and a CV covering at least your last 5 years of education and employment",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Professional Accountancy",
    slug: "massey-university-master-of-professional-accountancy",
    level: "Master",
    field: "Accounting",
    duration: "15–18 months full-time (180 credits)",
    campus: "Auckland campus or Wellington campus (taught in block mode)",
    tuitionNote: `2027 international tuition estimate: NZ$43,630 for a full-time year (120 credits), ${SSF_NOTE}. ${FEE_EXTRAS}. ${PG_SCHOLARSHIPS}`,
    description:
      "The MPAcc is a conversion master's that takes graduates from any discipline into professional accounting. It is made up entirely of compulsory courses – 120 credits in Part One and 60 credits in Part Two – and is offered in block mode, building a thorough understanding of accounting principles and how they are applied in practice. The qualification meets the academic requirements of Chartered Accountants Australia and New Zealand (CA ANZ), CPA Australia and the Association of Chartered Certified Accountants (ACCA). You need a B- average in Part One to move on to Part Two.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/master-of-professional-accountancy-PMPRC/",
    degree: "Master of Professional Accountancy (MPAcc)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Accountant (pathway to CA ANZ, CPA Australia or ACCA membership)",
      "Auditor",
      "Management accountant",
      "Tax adviser",
    ],
    intake: PG_INTAKE,
    applicationDeadline: PG_DEADLINE,
    admissionRequirements: [
      "An undergraduate degree in any subject with at least a B average in the highest two levels of the major",
      "Apply with official transcripts from all previous universities",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Finance",
    slug: "massey-university-master-of-finance",
    level: "Master",
    field: "Finance",
    duration: "12–18 months full-time (120–180 credits)",
    campus: "Auckland campus or Manawatū campus (Palmerston North)",
    tuitionNote: `2027 international tuition estimate: NZ$41,040 for 120 credits up to NZ$61,560 for 180 credits, ${SSF_NOTE}. ${FEE_EXTRAS}. ${PG_SCHOLARSHIPS}`,
    description:
      "The MFin is a specialised degree for finance graduates aiming for more senior roles. You choose one subject: Financial Analytics and Research (a research option ending with a research report) or the professional options Financial Technology and Risk Analytics, covering areas such as big data in finance and banking, derivatives and risk management. Learning is practical, using Massey's Trading and Investment Rooms – the first of their kind in New Zealand – and teaching from experienced finance practitioners, with a focus on the communication skills expected of senior business leaders. Graduates with a Bachelor of Business Studies with Honours or an equivalent may apply for credit and complete the degree in fewer credits, and you can extend to 240 credits for a larger research project.",
    officialProgramUrl:
      "https://www.massey.ac.nz/study/all-qualifications-and-degrees/master-of-finance-PMFNN/",
    degree: "Master of Finance (MFin)",
    areaOfInterest: "Business, Commerce & Management",
    intake: `${PG_INTAKE}. A Semester One start at Manawatū is only open to students who have already completed Massey's course 125700 or an equivalent`,
    applicationDeadline: PG_DEADLINE,
    admissionRequirements: [
      "A relevant bachelor's degree or equivalent with at least a C+ average in the highest-level courses; a Bachelor of Business Studies with Honours or equivalent may earn credit",
      "Apply with official transcripts from all previous universities",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },
];
