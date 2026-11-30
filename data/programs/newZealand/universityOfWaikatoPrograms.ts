import type { Program } from "../../programs";

// University of Waikato | Te Whare Wānanga o Waikato (Hamilton and Tauranga campuses, New Zealand): 8 undergraduate
// degrees and 7 taught masters, chosen for their popularity with international students (business, computer science,
// engineering, law, science, design, applied computing, fintech, MBA, cyber security, data science, AI, IT,
// accounting and engineering practice). Sources (viewed 30 November 2026):
// - Qualification pages on waikato.ac.nz (https://www.waikato.ac.nz/study/qualifications/...), with the points and
//   duration, campus, start, fee panel, overview, entry requirements (domestic and international tabs), fees and
//   scholarships and careers sections
// - International tuition costs, with 2026 and 2027 estimated fees by qualification:
//   https://www.waikato.ac.nz/study/fees-costs/international-tuition-costs/
// - Table of Fees and Charges (Student Services Fee): https://www.waikato.ac.nz/about/calendar/admission/table-of-fees-and-charges/
// - Entry requirements for international students (country-by-country undergraduate entry, IB, A-levels, master's
//   entry and English tests): https://www.waikato.ac.nz/study/apply/international/entry-requirements-for-international-students/
//   and the English Language Entry Requirements documents updated 30 April 2026 (undergraduate and postgraduate PDFs
//   linked from that page)
// - Application process for international students: https://www.waikato.ac.nz/study/apply/international/
// - Application and enrolment deadlines: https://www.waikato.ac.nz/about/calendar/admission/enrolment/
// - 2027 teaching and assessment periods: https://www.waikato.ac.nz/about/calendar/important-dates/teaching-and-assessment-periods/
// - Subject pages for Cyber Security and Artificial Intelligence (https://www.waikato.ac.nz/study/subjects/cyber-security/,
//   https://www.waikato.ac.nz/study/subjects/artificial-intelligence/)
// - Vice-Chancellor's International Excellence Scholarship:
//   https://www.waikato.ac.nz/study/scholarships/find-a-scholarship/vice-chancellors-international-excellence-scholarship/
// - Immigration New Zealand: Fee Paying Student Visa (https://www.immigration.govt.nz/visas/fee-paying-student-visa/) and
//   Post-Study Work Visa (https://www.immigration.govt.nz/visas/post-study-work-visa/)
// Fees are the "2027 Estimated Fees" for international students from Waikato's international tuition costs table, in
// New Zealand dollars (including GST). Bachelor's fees are for a full-time year of 120 points; masters are quoted for
// 120 and/or 180 points as the table shows. Waikato charges per paper, so the final fee depends on the papers you take.
// Where a qualification page shows a slightly different estimate, the table figure is used and the difference is noted.

const UNIVERSITY = {
  universitySlug: "university-of-waikato",
  universityName: "University of Waikato",
  country: "New Zealand",
  language: "English",
  programType: "Full-time",
} as const;

const SSF_NOTE =
  "plus the compulsory Student Services Fee (NZ$9.63 per point on Waikato's current Table of Fees and Charges, about NZ$1,156 for a full-time 120-point year)";

const FEE_EXTRAS =
  "Waikato's tuition fees are indicative: they are charged paper by paper, so your final fee depends on the papers you enrol in, and enrolling in more than 120 points in a year costs more. Studentsafe medical insurance, other non-tuition charges and living costs are extra";

const VCIES =
  "Scholarships: new international students with excellent results in their previous studies who hold an offer of place can apply through MyWaikato for the Vice-Chancellor's International Excellence Scholarship – up to NZ$15,000 towards tuition fees. Applications are reviewed monthly; to be considered, apply by 30 November for a Trimester A offer or 31 May for a Trimester B offer";

// ---------- Undergraduate ----------

const UG_INTAKE =
  "Trimester A (orientation 22–26 February; teaching starts 1 March 2027) or Trimester B (orientation 5–9 July; teaching starts 12 July 2027)";

const INTL_DEADLINE =
  "Waikato processes international applications all year round, so there is no fixed closing date; you choose your intake in the online application. Offers take student visa processing times into account, so applying late can mean an offer for a later intake. Domestic deadlines for 2027 are 22 February (Trimester A) and 5 July (Trimester B)";

const UG_ENTRANCE =
  "Academic entry (international): you need the University Entrance standard for your country, and the same rules apply at the Hamilton and Tauranga campuses. Examples Waikato publishes: an IB Diploma with at least 24 points; GCE A-levels with at least 6 points from three subjects (A=5 … E=1) including at least one C grade; India – CBSE or CISCE Class XII with a 75% average over the best four academic subjects and at least 60% in English; Sri Lanka – GCE A-levels with at least three C grades; USA – a High School Diploma with a grade 12 GPA of 2.5; Australia – ATAR of 70 or higher; Nepal – Higher Secondary Certificate with a 75% average. In some countries (for example Pakistan, Nigeria and Saudi Arabia) a year of university study is needed. The University of Waikato College offers foundation and diploma pathways if you don't meet the standard";

const UG_ENGLISH =
  "English language (if English is not your first language; test results valid for 2 years): IELTS Academic 6.0 overall with no band below 5.5; TOEFL iBT 80 with at least 21 in Writing; PTE Academic 50 with no communicative skill below 42; Duolingo 105 with no band below 95; or Cambridge English (B2 First/C2 Proficiency) 169 with no band below 162";

const UG_WORK_RIGHTS =
  "Visa and work: international students need a New Zealand Fee Paying Student Visa, which generally allows part-time work of up to 25 hours a week during study and full-time work in scheduled holidays, depending on visa conditions. After a bachelor's degree with at least 30 weeks of full-time study in New Zealand, graduates can apply for a Post-Study Work Visa lasting as long as they studied the degree in New Zealand, per Immigration New Zealand";

// ---------- Postgraduate ----------

const PG_INTAKE = UG_INTAKE;

const PG_ENGLISH =
  "English language (if English is not your first language; test results valid for 2 years): IELTS Academic 6.5 overall with no band below 6.0; TOEFL iBT 90 with at least 21 in Writing; PTE Academic 58 with no communicative skill below 50; Duolingo 120 with no band below 105; Cambridge English (B2 First/C2 Proficiency) 176 with no band below 169; or LanguageCert Academic 70 with no skill below 65";

const PG_WORK_RIGHTS =
  "Visa and work: a New Zealand Fee Paying Student Visa generally allows up to 25 hours of work a week during study and full-time work in scheduled holidays, depending on visa conditions. A master's degree with at least 30 weeks of full-time study in New Zealand can lead to a Post-Study Work Visa of up to 3 years, per Immigration New Zealand";

export const universityOfWaikatoPrograms: Program[] = [
  {
    ...UNIVERSITY,
    name: "Bachelor of Business",
    slug: "university-of-waikato-bachelor-of-business",
    level: "Bachelor",
    field: "Business",
    duration: "3 years full-time (360 points)",
    campus: "Hamilton campus or Tauranga campus (the papers and majors offered differ by campus)",
    tuitionNote: `2027 international tuition estimate: NZ$40,165 for a full-time year (120 points), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "The BBus is taught by Waikato Management School, which holds triple accreditation and places it in the top 1% of business schools worldwide. Everyone builds a common base in areas such as strategic management, economics and analytics, plus a paper on working across cultures in professional settings, and then specialises through one or two majors: Accounting, Agribusiness, Digital Business, Economics, Finance, Human Resource Management, Leadership, Marketing, Public Relations, Strategic Management or Supply Chain Management (Tourism and Hospitality Management is closed to new students). You can swap a second major for one or two minors in almost any subject. The degree is built around real-world problems, and in the final-year capstone, Applied Business Challenge, you work on a real New Zealand company and design a strategy to grow its market share and profits.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/bachelor-of-business/",
    degree: "Bachelor of Business (BBus)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Accountant or auditor",
      "Business analyst",
      "Digital strategist",
      "Economist",
      "Financial adviser",
      "Human resources manager",
      "Marketing specialist",
      "Supply chain manager",
    ],
    intake: UG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "No specific school subjects are required beyond university entrance; NCUK International Year One (Business) graduates with an average of 50 or more can enter Year 2",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Computer Science",
    slug: "university-of-waikato-bachelor-of-computer-science",
    level: "Bachelor",
    field: "Computer Science",
    duration: "3 years full-time (360 points)",
    campus: "Hamilton campus (years 1 and 2 can also be studied at the Tauranga campus)",
    tuitionNote: `2027 international tuition estimate: NZ$44,006 for a full-time year (120 points), from Waikato's international tuition costs table (the qualification page currently shows NZ$42,635 a year), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "The BCompSc is a specialist, industry-aligned three-year degree taught by Waikato's School of Computing and Mathematical Sciences. You learn to analyse problems, design and build software solutions and judge how well they work, and you can add a minor in any subject the University teaches. In the third year every student takes a work-integrated learning paper, and you can choose a larger work placement with help from the University's Work-Integrated Learning team. Waikato was the first New Zealand university to have its computing programmes accredited by the Australian Computer Society under the Seoul Accord, and the BCompSc has been fully accredited since 2025, giving graduates a route to ACS membership and wider international recognition.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/bachelor-of-computer-science/",
    degree: "Bachelor of Computer Science (BCompSc)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Software developer",
      "Computer programmer",
      "Data analyst or data scientist",
      "Business intelligence analyst",
      "Information security engineer",
      "IT architect",
      "Test analyst",
    ],
    workIntegrated: true,
    intake: UG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "The compulsory paper MATHS135 needs at least 14 NCEA Level 3 Mathematics credits or equivalent; students without this take MATHS165 or MATHS166 as an extra paper. Other applications are considered case by case",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Engineering with Honours",
    slug: "university-of-waikato-bachelor-of-engineering-with-honours",
    level: "Bachelor",
    field: "Engineering",
    duration: "4 years full-time (480 points)",
    campus: "Hamilton campus (Software Engineering years 1 and 4 are also offered at the Tauranga campus)",
    tuitionNote: `2027 international tuition estimate: NZ$50,762 for a full-time year (120 points) in years 1–3; honours papers, usually taken in the fourth year, are charged at postgraduate fees, ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "Waikato's BE(Hons) teaches you to solve complex, socially important engineering problems through design: at every stage you conceptualise, design and build products, structures or processes, and final-year work is shown to industry and the public at the Waikato Engineering Design Show. There are eight specialisations – Chemical and Process, Civil, Electrical and Electronic, Environmental, Materials and Manufacturing, Mechanical, Mechatronics and Software Engineering – all accredited by Engineering New Zealand under the Washington Accord, with Software Engineering also accredited by the Australian Computer Society (Seoul Accord). Every student completes 800 hours of work experience, usually paid, arranged with help from the University's work placement team, and studies in facilities such as the Large Scale Lab complex.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/bachelor-of-engineering-with-honours/",
    degree: "Bachelor of Engineering with Honours (BE(Hons))",
    areaOfInterest: "Engineering & Applied Sciences",
    careerOutcomes: [
      "Civil engineer",
      "Chemical or process engineer",
      "Electrical engineer",
      "Mechanical or mechatronics engineer",
      "Environmental engineer",
      "Materials engineer",
      "Software developer",
    ],
    workIntegrated: true,
    intake: UG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Subject requirements (NCEA Level 3 or equivalent) depend on the specialisation: Civil, Electrical and Electronic, Mechanical and Mechatronics need 16 credits in Calculus and 14 in Physics; Chemical and Process, Environmental, and Materials and Manufacturing need 14 credits in Chemistry or Physics; Software Engineering needs 16 credits in Mathematics with Calculus. Other applicants are considered case by case and pathways are available",
      "NCUK International Year One (Engineering) graduates with an average of 50 or more can enter Year 2 of selected streams",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Laws",
    slug: "university-of-waikato-bachelor-of-laws",
    level: "Bachelor",
    field: "Law",
    duration: "4 years full-time (480 points)",
    campus: "Hamilton campus or Tauranga campus (all four years can be studied in Tauranga)",
    tuitionNote: `2027 international tuition estimate: NZ$42,173 for a full-time year (120 points), for the single major, double major or honours LLB, ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "Te Piringa Faculty of Law teaches the LLB with a strong practical focus: you look at why laws are made, who makes them, how they work and how they can be changed, and you practise the skills of the profession – interviewing clients, arguing a case in court, negotiating settlements and drafting contracts. Practising lawyers and judges help teach and assess assignments and give feedback. You study how law operates locally, nationally and globally, including financial markets, companies, government, trusts and iwi. From second year you can gain experience at places such as the Hamilton District Community Law Centre, the Police Prosecution Office, councils and law firms, and take part in the National Summer Clerking Employment Programme. Passing your first year guarantees entry to the second year of the degree.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/bachelor-of-laws/",
    degree: "Bachelor of Laws (LLB)",
    areaOfInterest: "Social Sciences",
    careerOutcomes: [
      "Lawyer, barrister or solicitor",
      "Policy analyst",
      "Legal executive",
      "Judge's clerk",
      "Patent attorney",
      "Conveyancer",
    ],
    workIntegrated: true,
    intake:
      "Two intakes a year: Trimester A (teaching starts 1 March 2027; the LLB page describes this as the February intake) or Trimester B (teaching starts 12 July 2027)",
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "On top of university entrance, Law asks for strong school results (for New Zealand students, an NCEA Level 3 certificate endorsed with Merit or Excellence, or equivalent). Every application is assessed by the Admissions Committee, and you support it with a personal statement of up to 300 words covering academic achievement, work experience and school and community involvement",
      "English language (higher than other undergraduate degrees): IELTS Academic 6.5 overall with no band below 6.0; TOEFL iBT 90 with at least 21 in Writing; PTE Academic 56 with no band below 46; or a B grade or better at Level 8 in Waikato's Certificate of Attainment in Academic English",
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Science",
    slug: "university-of-waikato-bachelor-of-science",
    level: "Bachelor",
    field: "Science",
    duration: "3 years full-time (360 points)",
    campus: "Hamilton campus or Tauranga campus (the papers and majors offered differ by campus)",
    tuitionNote: `2027 international tuition estimate: NZ$44,347 for a full-time year (120 points), for all majors in Waikato's international tuition costs table (the qualification page currently shows NZ$42,641–NZ$44,342 a year), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "Waikato's BSc is a flexible degree taught through the School of Science or the School of Computing and Mathematical Sciences, depending on your major. The first year is kept broad so you can make an informed choice before you specialise. Majors include Biomedical Sciences, Chemistry, Data Analytics, Earth Sciences, Ecology and Biodiversity, Environmental Sciences, Marine Science, Materials Science, Mathematics, Molecular and Cellular Biology and Psychology, along with Artificial Intelligence and Cyber Security – the cyber security major covers network defence, secure software development and vulnerability analysis. Practical work is central, with modern laboratories and computing facilities and field trips such as collecting geothermal samples or week-long bush camps. In Tauranga you can complete the full BSc in Computer Science.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/bachelor-of-science/",
    degree: "Bachelor of Science (BSc)",
    areaOfInterest: "Mathematics & Physical Sciences",
    careerOutcomes: [
      "Laboratory scientist or technician",
      "Environmental scientist or consultant",
      "Chemist",
      "Conservation scientist",
      "Data analyst or statistician",
      "IT security consultant",
      "Software developer",
    ],
    intake: UG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Most majors need university entrance only. The Artificial Intelligence major needs 14 NCEA Level 3 Calculus credits (at least 11 from AS91577, AS91578 and AS91579) or equivalent. For Cyber Security, MATHS135 is the suggested first-year maths paper and needs 14 NCEA Level 3 Mathematics credits; otherwise you take MATHS165 or MATHS166",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Design",
    slug: "university-of-waikato-bachelor-of-design",
    level: "Bachelor",
    field: "Design",
    duration: "3 years full-time (360 points)",
    campus: "Hamilton campus",
    tuitionNote: `2027 international tuition estimate: NZ$42,636 for a full-time year (120 points), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "The BDes, run by the School of Arts with the School of Computing and Mathematical Sciences, combines an understanding of what people need with creative problem solving, prototyping and testing how well a design works. You choose a major in Communication Design, Interface Design or Media Design, learn design methods and theory alongside advanced technical skills, and work with a wide range of industry-standard software and current digital technology. Contact with the design industry is encouraged, and you meet design professionals during your studies. You can add a minor in any subject (Esports is a recommended option), and further research in design is possible at graduate and postgraduate level.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/bachelor-of-design/",
    degree: "Bachelor of Design (BDes)",
    areaOfInterest: "Design & Visual Studies",
    careerOutcomes: [
      "User experience (UX) designer",
      "Digital designer",
      "Web designer",
      "Video game designer",
    ],
    intake: UG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "University entrance is enough to apply; school study in art (design, painting, photography, sculpture or printmaking) or graphic design is ideal, and a good standard of English matters",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Applied Computing",
    slug: "university-of-waikato-bachelor-of-applied-computing",
    level: "Bachelor",
    field: "Information Technology",
    duration: "3 years full-time (360 points)",
    campus: "Tauranga campus (only offered in Tauranga)",
    tuitionNote: `2027 international tuition estimate: NZ$44,006 for a full-time year (120 points), from Waikato's international tuition costs table (the qualification page currently shows NZ$42,635 a year), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "The BAppComp was designed with the Bay of Plenty ICT sector so that graduates have the practical skills employers ask for. It gives a solid grounding in computer science – programming, cyber security, algorithms, data management and analysis – and in software engineering, from development methods to architecture and testing, applied to mobile, web, Internet of Things and robotics platforms, together with digital professional skills and user-centred design. A distinctive feature is 60 points of work-integrated learning, which helps you build industry contacts and move into graduate roles faster. Like Waikato's other computing degrees, it sits within programmes accredited by the Australian Computer Society under the Seoul Accord.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/bachelor-of-applied-computing/",
    degree: "Bachelor of Applied Computing (BAppComp)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Software developer",
      "Systems analyst",
      "IT consultant",
      "Network administrator",
    ],
    workIntegrated: true,
    intake: UG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [UG_ENTRANCE, UG_ENGLISH, UG_WORK_RIGHTS],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Banking, Finance and Technology",
    slug: "university-of-waikato-bachelor-of-banking-finance-and-technology",
    level: "Bachelor",
    field: "Finance",
    duration: "3 years full-time (360 points)",
    campus: "Hamilton campus",
    tuitionNote: `2027 international tuition estimate: NZ$40,165 for a full-time year (120 points), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "Waikato describes the BBFinTech as New Zealand's first specialist fintech degree. Taught by Waikato Management School, it pairs traditional finance with the technologies that are reshaping banking – blockchain, artificial intelligence, cryptocurrencies and digital payments. Over three years you study financial markets, digital finance, banking operations and automated trading, along with cyber security and impact investing, and the content is refreshed regularly by lecturers with international fintech expertise. Graduates can work in fintech start-ups, retail and investment banks, consulting firms, corporate finance teams and central banks such as the Reserve Bank of New Zealand.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/bachelor-of-banking-finance-and-technology/",
    degree: "Bachelor of Banking, Finance and Technology (BBFinTech)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Fintech specialist or entrepreneur",
      "Personal banker",
      "Financial adviser",
      "Portfolio or wealth manager",
      "Business analyst",
      "Management consultant",
    ],
    intake: UG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [UG_ENTRANCE, UG_ENGLISH, UG_WORK_RIGHTS],
  },

  // ---------- Masters ----------

  {
    ...UNIVERSITY,
    name: "Master of Business Administration",
    slug: "university-of-waikato-master-of-business-administration",
    level: "Master",
    field: "Business Administration",
    duration: "12 months full-time (180 points)",
    campus: "Tauranga campus (the full-time Tauranga MBA is the only option open to international students; a part-time MBA runs in Hamilton for domestic students)",
    tuitionNote: `2027 international tuition estimate: NZ$65,700 for the 180-point MBA (the qualification page lists it as NZ$65,700 per year), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}. Waikato Management School also offers an Emerging Leaders Entrance Scholarship for the MBA, with applications closing at the end of January`,
    description:
      "The Waikato MBA is for experienced professionals moving into senior leadership. Teaching puts practical application first: through the High Impact Project and the MBA Case Competition you work on genuine organisational problems and develop solutions that create value. The programme builds capability in artificial intelligence, innovation and disruption, organisational transformation and sustainable value creation, and develops the cultural intelligence needed to lead in diverse, internationally connected settings. It is taught by Waikato Management School, a triple-accredited school in the top 1% of business schools worldwide.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/master-of-business-administration/",
    degree: "Master of Business Administration (MBA)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "General manager",
      "Management consultant",
      "Finance manager",
      "Project manager",
      "Marketing manager",
      "Sustainability manager",
    ],
    intake: "The full-time MBA in Tauranga starts in July 2027 (Trimester B)",
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      "A bachelor's degree with at least a B- average (Waikato's general MBA criteria measure this across the 300-level papers), or an equivalent professional qualification",
      "At least 3 years' management experience – managing projects, processes or people counts, even without 'manager' in your job title",
      "Apply with a detailed CV and two references (one from your employer); you may be invited to an interview with the MBA Director or an entry panel",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Cyber Security",
    slug: "university-of-waikato-master-of-cyber-security",
    level: "Master",
    field: "Cyber Security",
    duration: "1.5 years full-time (180 points)",
    campus: "Hamilton campus",
    tuitionNote: `2027 international tuition estimate: NZ$72,463 for the full 180 points (NZ$48,308 for 120 points), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "Waikato says its MCS was the first master's of its kind in New Zealand, and it is designed to support the country's Cyber Security Strategy. You build a thorough understanding of the technical, legal, policy and management sides of cyber security, including cloud computing and computer infrastructure and the law that applies to cyber security. Practical skills cover detecting security breaches, preventive security and offensive security, including penetration testing of computer systems. You learn from award-winning cyber security researchers whose links with industry and government include the National Cyber Policy Office and INTERPOL.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/master-of-cyber-security/",
    degree: "Master of Cyber Security (MCS)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Penetration tester",
      "IT security consultant",
      "Information security analyst or engineer",
      "Malware analyst",
      "Digital forensics analyst",
    ],
    intake: PG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      "A relevant bachelor's degree or postgraduate diploma, normally in Computer Science or Computer Engineering, with at least a B average in your 300-level (or higher) Computer Science papers",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Data Science",
    slug: "university-of-waikato-master-of-data-science",
    level: "Master",
    field: "Data Science",
    duration: "1–1.5 years full-time (180 points)",
    campus: "Hamilton campus",
    tuitionNote: `2027 international tuition estimate: NZ$71,789 for the 180-point programme, ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "The MDSc teaches practical analytics and machine learning for a data-driven world and is open both to graduates with no background in data, computing or AI who want to add these skills to their field and to those who already have it and want to go further. You can complete it without an endorsement or with one in Artificial Intelligence, Business Analytics, Geographic Information Systems, Health Analytics, Mathematics or Statistical Modelling; an endorsement means passing 75 points from its prescribed papers. Graduates apply data skills across technology, business, health, education and science.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/master-of-data-science/",
    degree: "Master of Data Science (MDSc)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Data scientist",
      "Data analyst",
      "Business analyst",
      "Big data engineer",
      "GIS analyst",
    ],
    intake: `${PG_INTAKE}. A Trimester B start is at the University's discretion and needs a background in coding and statistics, and the Business Analytics endorsement is only available with a Trimester A start`,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      "Any bachelor's degree with the equivalent of a B grade in the final year (no endorsement, or the Business Analytics, GIS or Health Analytics endorsements)",
      "The Artificial Intelligence and Mathematics endorsements need prior tertiary study in numeracy and/or programming, assessed case by case",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Artificial Intelligence",
    slug: "university-of-waikato-master-of-artificial-intelligence",
    level: "Master",
    field: "Artificial Intelligence",
    duration: "1.5 years full-time (180 points)",
    campus: "Hamilton campus",
    tuitionNote: `2027 international tuition estimate: NZ$71,789 for the 180-point programme, from Waikato's international tuition costs table (the qualification page shows NZ$71,799 for 1.5 years), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "The MAI builds technical depth in machine learning and real-world AI applications, and treats the ethics of AI – bias, fairness, transparency, privacy, accountability and social impact – as part of the core so that you graduate as a responsible innovator as well as a skilled technologist. Waikato's computer science research is known worldwide for open-source machine learning software such as WEKA, MOA and ADAMS, downloaded more than 10 million times. The University has dedicated GPU computing facilities for AI and is home to Te Ipu o te Mahara, its Artificial Intelligence Institute. Waikato says former AI students now work at companies including Apple, Google and Nvidia.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/master-of-artificial-intelligence/",
    degree: "Master of Artificial Intelligence (MAI)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Artificial intelligence specialist",
      "Machine learning engineer",
      "Data scientist",
      "AI researcher",
    ],
    intake: PG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      "A relevant bachelor's degree with a B average or better in its 300-level papers",
      "The prerequisites for postgraduate study in Artificial Intelligence, normally met by an undergraduate degree in Computer Science or Artificial Intelligence",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Information Technology",
    slug: "university-of-waikato-master-of-information-technology",
    level: "Master",
    field: "Information Technology",
    duration: "1–2 years full-time (120, 180 or 240 points, depending on your background)",
    campus: "Hamilton campus",
    tuitionNote: `2027 international tuition estimate: NZ$48,510 for the 120-point version, NZ$72,765 for 180 points or NZ$97,020 for 240 points, from Waikato's international tuition costs table (the qualification page shows NZ$48,311, NZ$72,471 and NZ$98,217), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "The MInfoTech is a project-based master's built around a full-trimester IT internship (CSMAX596), in which you work on a real-world project mentored by both an industry and an academic supervisor. It was developed as part of the Auckland ICT Graduate School, a joint initiative of the University of Waikato and the University of Auckland to produce industry-ready software developers, system architects, data specialists and other ICT professionals. Graduates with an IT degree take the 120- or 180-point version, while graduates from other fields are encouraged to apply and are offered the 240-point version.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/master-of-information-technology/",
    degree: "Master of Information Technology (MInfoTech)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Software developer",
      "Web developer",
      "Database or cloud computing developer",
      "Data scientist",
      "Business analyst",
      "Test analyst",
    ],
    workIntegrated: true,
    intake:
      "120- and 180-point versions: Trimester A (teaching starts 1 March 2027) or Trimester B (12 July 2027). 240-point version: Trimester A or Trimester C (starts 15 November 2027)",
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      "With an IT background: a relevant bachelor's degree, normally in Computer Science, with a GPA of 4.5 or higher over 75 points at 300 level, including at least 45 points in Computer Science or a related field",
      "Graduates with a non-ICT bachelor's degree are offered the 240-point version",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Professional Accounting",
    slug: "university-of-waikato-master-of-professional-accounting",
    level: "Master",
    field: "Accounting",
    duration: "12 months full-time (180 points, accelerated)",
    campus: "Hamilton campus",
    tuitionNote: `2027 international tuition estimate: NZ$62,748 for the 180-point programme, from Waikato's international tuition costs table (the qualification page shows NZ$62,738), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "The MPAcct is a 12-month conversion master's for graduates of any subject – you don't need to have studied accounting before. It is an accelerated programme with an intensive workload, covering management and financial accounting, accounting information systems, performance reporting, auditing, taxation, business law, strategic decision-making, quantitative skills for economics and finance, and economics for business. The degree is accredited by CA ANZ, CPA Australia, CIMA and ACCA, so graduates can join any of the four as provisional members; full chartered status still needs three years' work experience and the professional exams. Waikato notes the degree is respected by the Big Four firms (Deloitte, PwC, EY and KPMG). The former 240-point version is no longer offered.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/master-of-professional-accounting/",
    degree: "Master of Professional Accounting (MPAcct)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Accountant or auditor",
      "Chartered accountant (after professional exams and experience)",
      "Management accountant",
      "Tax agent",
      "Financial compliance officer",
      "Business analyst",
    ],
    intake:
      "Two intakes a year: January (H teaching period, starting 5 January 2027) or November (G teaching period, starting 15 November 2027)",
    applicationDeadline:
      "Selected-programme deadline: applications close on 31 October of the year before you start (for example 31 October 2026 for the January 2027 intake)",
    admissionRequirements: [
      "A bachelor's degree (or equivalent from a recognised university) in any subject, with at least a B- average in your final year",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Engineering Practice",
    slug: "university-of-waikato-master-of-engineering-practice",
    level: "Master",
    field: "Engineering",
    duration: "1 year (120 points) or 1–1.5 years (180 points) full-time, depending on your background",
    campus: "Hamilton campus",
    tuitionNote: `2027 international tuition estimate: NZ$52,967 for the 120-point version or NZ$79,451 for 180 points (the qualification page shows NZ$79,448 for 180 points), ${SSF_NOTE}. ${FEE_EXTRAS}. ${VCIES}`,
    description:
      "The MEngPrac is a taught master's for recent graduates and practising engineers who want to update and deepen their skills, with subjects in Civil Engineering, Electronics, Materials and Processing, and Mechanical Engineering. It was created in response to New Zealand employers' demand for work-ready engineers and to international students looking to boost their employability with a taught master's. Alongside advanced technical papers, the programme includes a management component for professional skills and a capstone research and development project on an industrially relevant problem.",
    officialProgramUrl: "https://www.waikato.ac.nz/study/qualifications/master-of-engineering-practice/",
    degree: "Master of Engineering Practice (MEngPrac)",
    areaOfInterest: "Engineering & Applied Sciences",
    careerOutcomes: [
      "Civil engineer",
      "Electronics engineer",
      "Materials or process engineer",
      "Mechanical engineer",
      "Mechatronics engineer",
    ],
    intake: PG_INTAKE,
    applicationDeadline: INTL_DEADLINE,
    admissionRequirements: [
      "A relevant 4-year undergraduate degree in a related discipline with at least a B average across the final-year papers, and the prerequisites for graduate study in your chosen subject(s); applicants with professional engineering experience may be admitted at the Academic Board's discretion",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },
];
