import type { Program } from "../../programs";

// Lincoln University | Te Whare Wānaka o Aoraki (Lincoln, Canterbury, New Zealand): 8 bachelor's degrees and 7 taught
// masters, chosen for their popularity with international students and Lincoln's land-based strengths (agricultural
// science, agribusiness and food marketing, commerce, environmental management, landscape architecture, viticulture
// and oenology, food science, applied computing, precision agriculture, fintech and professional accounting).
// Sources (viewed 1 December 2026):
// - Programme pages on lincoln.ac.nz (https://www.lincoln.ac.nz/study/study-programmes/programme-search/...), with the
//   upcoming start dates, duration, credits, location, 2027 fee estimate, overview, career, practical work, entry
//   requirements, regulations, intake semesters and programme structure sections
// - International fees (programme-based fee policy): https://www.lincoln.ac.nz/study/fees/international-fees/
// - Lincoln University 2026 Academic Calendar (English language requirements table, Student Services Fees,
//   international student tuition fees 2026 and insurance rules): https://www.lincoln.ac.nz/assets/Academic-Calendar.pdf
// - English language requirements: https://www.lincoln.ac.nz/study/apply-and-enrol/apply/english-language-requirements/
// - Overseas undergraduate entry criteria:
//   https://www.lincoln.ac.nz/study/apply-and-enrol/apply/international-undergraduate-entry-criteria/
// - Application deadlines for new students starting in 2026 or 2027: https://www.lincoln.ac.nz/study/apply-and-enrol/apply/
// - Lincoln University Undergraduate Vice-Chancellor's Scholarship:
//   https://www.lincoln.ac.nz/study/scholarships/search-scholarships/lincoln-university-undergraduate-vice-chancellors-scholarship/
// - Immigration New Zealand: Fee Paying Student Visa (https://www.immigration.govt.nz/visas/fee-paying-student-visa/) and
//   Post-Study Work Visa (https://www.immigration.govt.nz/visas/post-study-work-visa/)
// Fees are the "Fee estimate 2027" for international students shown on each programme page, in New Zealand dollars.
// Bachelor's fees are for a full-time year of 120 credits; taught master's fees are for the whole 180-credit programme.
// Lincoln's 2026 Calendar listed lower 2026 figures (for example NZ$37,000 a year for most science degrees and
// NZ$63,000 for the 180-credit science and computing masters); the newer 2027 page estimates are used here.

const UNIVERSITY = {
  universitySlug: "lincoln-university-new-zealand",
  universityName: "Lincoln University",
  country: "New Zealand",
  language: "English",
  programType: "Full-time",
} as const;

const CAMPUS = "Lincoln University campus, Lincoln, Canterbury";

const SSF_NOTE =
  "plus the compulsory Student Services Fee (NZ$488 per semester for 30 credits or more on Lincoln's 2026 schedule; the 2027 rate had not been published yet)";

const FEE_EXTRAS =
  "Lincoln's fees are estimates that depend on your course selection and enrolment. International fees are programme-based: the fee set for your first year of enrolment stays the same for the minimum time needed to finish the programme, as long as you keep making good progress. Field trip costs, the compulsory medical and travel insurance covering the full length of your student visa, accommodation and living costs are extra";

const UG_SCHOLARSHIP =
  "Scholarships: new international students starting a bachelor's degree who meet Lincoln's entry requirements and hold no other scholarship can apply for the Lincoln University Undergraduate Vice-Chancellor's Scholarship – NZ$5,000. Closing dates are 31 January for a Semester 1 start, 30 June for Semester 2 and 31 October for Summer School";

const DEADLINE =
  "New international students applying from overseas: 1 December 2026 for Semester 1 2027 and 1 June 2027 for Semester 2 2027 (the November 2026 intake closed on 1 September 2026). International students already living in New Zealand: 1 February 2027 (Semester 1) and 5 July 2027 (Semester 2). Lincoln recommends applying early, and you can apply while still waiting for exam results";

// ---------- Undergraduate ----------

const UG_INTAKE =
  "Semester 1 (starts 22 February 2027) or Semester 2 (starts 19 July 2027); a November Summer School start (15 November 2027) is possible, but only a limited range of courses is available then. Lincoln recommends getting course advice before starting mid-year";

const UG_INTAKE_FEB_JUL =
  "Semester 1 (starts 22 February 2027) or Semester 2 (starts 19 July 2027). Lincoln recommends getting course advice before starting mid-year";

const UG_ENTRANCE =
  "Academic entry (international): New Zealand University Entrance or an approved equivalent. Examples from Lincoln's overseas undergraduate entry criteria: an IB Diploma with at least 24 points; Cambridge International (CAIE) results of at least 120 points on the New Zealand tariff with a D or better at AS level in three approved subjects, at least an E in an AS-level English subject and at least a D in IGCSE Maths; India – CBSE (AISSC) or CISCE (ISC) after 12 years of schooling with a 75% average and 60% in English; USA – a High School Diploma with a GPA of 2.5; Australia – an ATAR above 69.6; Malaysia – STPM with three principal passes; China – Gaokao with 65% or better. In some countries (for example Saudi Arabia, Brazil and the UAE) a year of university study is needed first. Students who don't meet the standard can start with Lincoln's Pathway Certificate (Foundation) or First-Year Pathway Diploma";

const UG_ENGLISH =
  "English language (if English is not your first language; scores must be no more than 2 years old on the day you start): IELTS Academic 6.0 overall with no band below 5.5; TOEFL iBT 60 with at least 18 in Writing; PTE Academic 50 with no communicative skill below 42; Cambridge English (B2 First or C1 Advanced) 169 with no component below 162; or Lincoln University English Language (LU EL) 65%. Lincoln's English for Academic Purposes programme can take you to the required level";

const UG_WORK_RIGHTS =
  "Visa and work: international students need a New Zealand Fee Paying Student Visa, which generally allows part-time work of up to 25 hours a week during study and full-time work in scheduled holidays, depending on visa conditions. After a bachelor's degree with at least 30 weeks of full-time study in New Zealand, graduates can apply for a Post-Study Work Visa lasting as long as they studied the degree in New Zealand, per Immigration New Zealand";

// ---------- Postgraduate ----------

const PG_ENTRY =
  "A relevant New Zealand level 7 bachelor's degree or a recognised equivalent, with at least a B average in the 300-level and final-year (full-time equivalent) courses";

const PG_ENGLISH =
  "English language (if English is not your first language; scores must be no more than 2 years old on the day you start): IELTS Academic 6.5 overall with no band below 6.0; TOEFL iBT 80 with at least 21 in Writing and 18 in Speaking; PTE Academic 58 with no communicative skill below 50; Cambridge English C1 Advanced 176 with no component below 169; or Lincoln University English Language (LU EL) 70%";

const PG_WORK_RIGHTS =
  "Visa and work: a New Zealand Fee Paying Student Visa generally allows up to 25 hours of work a week during study and full-time work in scheduled holidays, depending on visa conditions. A master's degree with at least 30 weeks of full-time study in New Zealand can lead to a Post-Study Work Visa of up to 3 years, per Immigration New Zealand";

const PG_FEE = (amount: string) =>
  `2027 international fee estimate: ${amount} for the whole 180-credit programme, ${SSF_NOTE}. ${FEE_EXTRAS}`;

const UG_FEE = (amount: string) =>
  `2027 international fee estimate: ${amount} for a full-time year (120 credits), ${SSF_NOTE}. ${FEE_EXTRAS}. ${UG_SCHOLARSHIP}`;

export const lincolnUniversityPrograms: Program[] = [
  {
    ...UNIVERSITY,
    name: "Bachelor of Agricultural Science",
    slug: "lincoln-university-new-zealand-bachelor-of-agricultural-science",
    level: "Bachelor",
    field: "Agricultural Science",
    duration: "4 years full-time (480 credits)",
    campus: CAMPUS,
    tuitionNote: UG_FEE("NZ$39,000"),
    description:
      "Lincoln is the Southern Hemisphere's oldest recognised specialist land-based university, and its agricultural science degree is unusual in running for four years. You build a deep understanding of the science behind farming – soil and nutrient management, plant and animal production and whole farming systems – and then add advanced courses in areas such as plant protection, genetics and breeding, water resources, agroforestry, precision agriculture, seed technology and plant and animal physiology. At least ten courses are taken at 300 level, and you learn to use farm, industry and research data to make production systems more sustainable. Strong students can be invited by the Dean into an Honours fourth year with postgraduate courses and their own research project, and a high class of Honours allows direct entry to a PhD.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/bachelor-of-agricultural-science/",
    degree: "Bachelor of Agricultural Science (BAgrSc), with an Honours option",
    areaOfInterest: "Sustainability & the Environment",
    careerOutcomes: [
      "Agricultural consultant",
      "Farm manager",
      "Agricultural researcher",
      "Technical development specialist",
      "Food production specialist",
    ],
    intake: UG_INTAKE,
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Recommended school preparation: biology, chemistry, maths/statistics and English (all highly recommended); agriculture/horticulture is also useful",
      "Practical work: 28 weeks of paid, full-time farm work during the degree – 10 to 14 weeks on one dairy farm and 10 to 14 weeks on a sheep (or sheep and beef) farm, with any remaining time on another farm or in an allied industry. You need to be competent at driving vehicles; previous farming experience is preferred but not essential",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Agribusiness and Food Marketing",
    slug: "lincoln-university-new-zealand-bachelor-of-agribusiness-and-food-marketing",
    level: "Bachelor",
    field: "Agribusiness",
    duration: "3 years full-time (360 credits)",
    campus: CAMPUS,
    tuitionNote: UG_FEE("NZ$37,000"),
    description:
      "Lincoln describes this as the only specialised food marketing degree in the Southern Hemisphere. Food production is one of New Zealand's largest export earners, and the degree follows the whole agrifood value chain – from global food systems, food quality and processing to logistics, supply chain management, food regulation and marketing research. In the final year you bring it together in courses on agribusiness strategic management, integrated agribusiness and food marketing strategy, and marketing New Zealand products and services overseas. The aim is to make you employable straight away across the dairy, meat, wine, horticulture and arable sectors.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/bachelor-of-agribusiness-and-food-marketing/",
    degree: "Bachelor of Agribusiness and Food Marketing",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Food marketing specialist",
      "Product development and innovation specialist",
      "Supply chain or logistics manager",
      "Business development manager (dairy, meat, wine, horticulture or arable)",
      "Sales manager",
    ],
    intake: UG_INTAKE,
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Recommended school preparation: English (highly recommended), business studies, economics, biology and agriculture/horticulture",
      "Practical work: 18 weeks in total across two different areas (no more than 12 weeks in any one), such as farms and vineyards, food processing, distribution and logistics, or marketing, import/export and retail",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Commerce (Accounting and Finance)",
    slug: "lincoln-university-new-zealand-bachelor-of-commerce-accounting-and-finance",
    level: "Bachelor",
    field: "Accounting and Finance",
    duration: "3 years full-time (360 credits)",
    campus: CAMPUS,
    tuitionNote: UG_FEE("NZ$37,000"),
    description:
      "Lincoln's Bachelor of Commerce is built around global value chains, and the Accounting and Finance major teaches how firms design and use financial systems and models to create value. After a first year of commerce foundations – law, management, economics, marketing, statistics and accounting and finance fundamentals – you move into financial and management accounting, financial management and investments, then 300-level choices such as auditing, taxation, investment management, international finance and commodity risk management. With the right courses the major meets the requirements of CPA Australia, Chartered Accountants Australia and New Zealand and ACCA, and it is part of the CFA Institute University Affiliation Program, giving a path towards the CFA designation.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/bachelor-of-commerce-accounting-and-finance-major/",
    degree: "Bachelor of Commerce (BCom), Accounting and Finance major",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Professional accountant",
      "Banker or rural banker",
      "Financial consultant",
      "Investment analyst or stockbroker",
      "Auditor",
      "Business adviser",
    ],
    intake: UG_INTAKE,
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Recommended school preparation: accounting and English (highly recommended), plus economics, business studies, computing and maths/statistics",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Commerce (Agriculture)",
    slug: "lincoln-university-new-zealand-bachelor-of-commerce-agriculture",
    level: "Bachelor",
    field: "Agribusiness",
    duration: "3 years full-time (360 credits)",
    campus: CAMPUS,
    tuitionNote: UG_FEE("NZ$37,000"),
    description:
      "This degree pairs professional commerce skills with agriculture, for people who want to manage farms and agribusinesses rather than only work in them. Alongside commercial law, economics, accounting and statistics you study primary industry systems, animal, plant and soil science, the agribusiness environment, agricultural systems and sustainability, and in the final year how to evaluate farm systems and analyse new opportunities. Learning mixes academic study with real case examples, industry contact, field trips and regional study tours, and there is a chance to spend a semester on exchange at partners such as the University of Reading, Oregon State, Colorado State or University College Dublin.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/bachelor-of-commerce-agriculture/",
    degree: "Bachelor of Commerce (Agriculture) (BCom(Ag))",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Farm manager",
      "Agricultural consultant",
      "Agribusiness analyst",
      "Rural banker or rural finance specialist",
      "Rural accountant",
      "Farm services specialist",
    ],
    intake: UG_INTAKE,
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Recommended school preparation: English (highly recommended), plus subjects such as accounting, agriculture/horticulture, biology, business studies, economics and maths/statistics",
      "Practical work: at least 30 weeks of hands-on experience – two farm placements of 15 weeks each, or two farm placements plus a 10-week allied placement (10 to 15 weeks per workplace), with two reports. You need to be competent at driving vehicles; previous farming experience is preferred but not essential",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Viticulture and Oenology",
    slug: "lincoln-university-new-zealand-bachelor-of-viticulture-and-oenology",
    level: "Bachelor",
    field: "Viticulture and Oenology",
    duration: "3 years full-time (360 credits)",
    campus: CAMPUS,
    tuitionNote: UG_FEE("NZ$39,000"),
    description:
      "Wine is one of New Zealand's most iconic land-based industries, and this degree teaches it from the soil up. You start with biology, chemistry, plant and soil science and an introduction to the winegrowing industry, then study viticulture, wine science, wine quality assessment, horticultural systems and biometrics, with final-year options in vine pest and disease management, winery equipment, wine chemistry and technology, and wine business strategy. Much of the learning is hands-on in Lincoln's own on-campus vineyards and laboratories, with guided tastings and sensory evaluation – and you produce your own wine. A multi-day field tour in the final year is part of the degree.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/bachelor-of-viticulture-and-oenology/",
    degree: "Bachelor of Viticulture and Oenology",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "Viticulturist",
      "Vineyard manager",
      "Winemaker",
      "Cellar manager",
      "Wine sales specialist",
    ],
    intake: UG_INTAKE_FEB_JUL,
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Recommended school preparation: biology, chemistry and English (all highly recommended), plus maths/statistics, computing and agriculture/horticulture",
      "Practical work: 18 weeks in total – six consecutive weeks in a commercial vineyard, six in a commercial winery and six in an allied industry (such as a wine bar or shop, winery laboratory or brewery); alternatively up to 12 weeks can be in your vineyard or winery placement",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Landscape Architecture",
    slug: "lincoln-university-new-zealand-bachelor-of-landscape-architecture",
    level: "Bachelor",
    field: "Landscape Architecture",
    duration: "4 years full-time (480 credits)",
    campus: CAMPUS,
    tuitionNote: UG_FEE("NZ$39,000"),
    description:
      "Lincoln's BLA is accredited by the New Zealand Institute of Landscape Architects, so graduates can go on to become registered professionals in New Zealand, Australia and beyond. You begin with digital design tools, visual communication, 3D design, design history and earth and ecological science, then work through planting design, landscape analysis and planning, site design and landscape and culture, before tackling urban design, landscape ecology and sustainable design and planning on real-world projects. Teaching happens in dedicated light-filled studios where you build models and display your work, and students who reach the required grades in their third and fourth years graduate with Honours. Moving from the intermediate year into the first professional year is by invitation, based on your results.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/bachelor-of-landscape-architecture/",
    degree: "Bachelor of Landscape Architecture (BLA), with Honours for qualifying students",
    areaOfInterest: "Design & Visual Studies",
    careerOutcomes: [
      "Landscape architect (registered professional)",
      "Landscape planner",
      "Landscape designer in the public or private sector",
    ],
    intake: "Semester 1 only (starts 22 February 2027)",
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Recommended school preparation: graphics/design and English (highly recommended), plus geography, biology, history, computing and maths/statistics",
      "Practical work: at least six weeks in an approved office-based professional practice, at least three weeks in landscape implementation, and three weeks of applied practice in the LASC 393 practicum; a field tour is compulsory",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Environmental Management",
    slug: "lincoln-university-new-zealand-bachelor-of-environmental-management",
    level: "Bachelor",
    field: "Environmental Management",
    duration: "3 years full-time (360 credits)",
    campus: CAMPUS,
    tuitionNote: UG_FEE("NZ$39,000"),
    description:
      "A multi-disciplinary degree for tackling climate change, biodiversity loss and declining freshwater quality. It blends physical and social sciences so you understand how environment, economy, society and culture connect: early courses cover ecology, earth science, environmental economics, government and public policy and Te Tiriti o Waitangi, followed by environmental monitoring, GIS and analysis, Māori planning and environmental management, and final-year choices in environmental planning, policy, resource management law and catchment management. You can add a second major such as Water Management, Parks and Outdoor Recreation, or Tourism. The degree gives you the academic background for professional certification with the New Zealand Association of Resource Management, which also requires relevant work experience.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/bachelor-of-environmental-management/",
    degree: "Bachelor of Environmental Management (BEM)",
    areaOfInterest: "Sustainability & the Environment",
    careerOutcomes: [
      "Environmental or resource management planner",
      "Policy adviser (local, regional or central government)",
      "Sustainability adviser",
      "Conservation officer",
      "Environmental consultant",
    ],
    intake: UG_INTAKE,
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Recommended school preparation: English and geography/social studies (highly recommended), plus biology, chemistry, economics and maths/statistics",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Bachelor of Science (Food Science and Fermentation)",
    slug: "lincoln-university-new-zealand-bachelor-of-science-food-science-and-fermentation",
    level: "Bachelor",
    field: "Food Science",
    duration: "3 years full-time (360 credits)",
    campus: CAMPUS,
    tuitionNote: UG_FEE("NZ$39,000"),
    description:
      "This BSc major, which replaced Lincoln's earlier Food Innovation major, follows food and beverages from farm to fork. You study biology, chemistry, biochemistry, nutrition, microbiology, food engineering and sensory science, and learn modern technologies such as cultured and fermented foods, brewing and winemaking. Core courses include microbial fermentation, food processing, biometrics, food product innovation and quality, and food safety with HACCP, so you can analyse products chemically, physically, microbiologically and on taste, and design new foods that are safe, nutritious and low-impact. The degree also looks at what is distinctive about Aotearoa New Zealand's food systems and the idea of kaitiakitaka (guardianship) in production.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/bachelor-of-science-food-science-and-fermentation/",
    degree: "Bachelor of Science (BSc), Food Science and Fermentation major",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "Food technologist",
      "Quality assurance specialist",
      "Brewer",
      "New product developer",
      "Laboratory technician",
      "Compliance officer",
    ],
    intake: UG_INTAKE_FEB_JUL,
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      UG_ENTRANCE,
      "Recommended school preparation: biology, chemistry, maths/statistics and English (all highly recommended)",
      UG_ENGLISH,
      UG_WORK_RIGHTS,
    ],
  },

  // ---------- Taught masters ----------

  {
    ...UNIVERSITY,
    name: "Master of Applied Computing",
    slug: "lincoln-university-new-zealand-master-of-applied-computing",
    level: "Master",
    field: "Applied Computing",
    duration: "12–18 months full-time (180 credits)",
    campus: CAMPUS,
    tuitionNote: PG_FEE("NZ$66,000"),
    description:
      "Designed to move graduates into technology roles even if they have no tech background. Learning is project-based: compulsory courses in software development, a studio project and an industry project with an external client make up 120 credits, and the rest comes from electives such as advanced programming, advanced database management, user experience, user engagement and business analysis, GIS and agricultural engineering. You work in teams to design, build and deploy software, present your work, build a portfolio and meet industry professionals throughout. Graduates can specialise in software for land-based industries or in data, databases and geographic information systems. If you are unsure about entry, you can staircase from a Postgraduate Certificate in Applied Science.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/master-of-applied-computing/",
    degree: "Master of Applied Computing",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Software developer",
      "Business analyst",
      "Database developer",
      "GIS specialist",
      "Data analyst",
    ],
    intake:
      "November Summer School (finish in as little as 12 months; next start 15 November 2027), Semester 1 (22 February 2027) or Semester 2 (19 July 2027) – February and July starts take 18 months including a summer break",
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      `${PG_ENTRY}; no computing background is required. Applicants with extensive work experience who don't meet this can contact the course advisor`,
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Precision Agriculture",
    slug: "lincoln-university-new-zealand-master-of-precision-agriculture",
    level: "Master",
    field: "Precision Agriculture",
    duration: "1 year full-time (180 credits, three semesters including summer)",
    campus: CAMPUS,
    tuitionNote: PG_FEE("NZ$66,000"),
    description:
      "Digital technology is making farming more efficient, productive and sustainable, and this master's trains the people who lead that change. You learn how sensors, decision algorithms and controllable implements time and place agricultural inputs precisely, and how GPS, remote sensing, earth observation and GIS data can be combined to manage crops, animals and natural resources. Compulsory courses in advanced precision agriculture and agricultural engineering sit alongside GIS and earth observation, with options in software development, plant protection, soils, animal science, systems thinking and agribusiness consultancy. Starting in February or July, you finish in 12 months by studying through the November–February summer semester.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/master-of-precision-agriculture/",
    degree: "Master of Precision Agriculture",
    areaOfInterest: "Engineering & Applied Sciences",
    careerOutcomes: [
      "Precision agriculture specialist",
      "Agri-data scientist",
      "Sustainable production manager",
      "Digital agriculture consultant",
      "Farm systems strategist",
    ],
    intake: "Semester 1 (starts 22 February 2027) or Semester 2 (starts 19 July 2027)",
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      PG_ENTRY,
      "A background in fields such as engineering, computer science, agricultural science or agricultural management",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Management in Agribusiness",
    slug: "lincoln-university-new-zealand-master-of-management-in-agribusiness",
    level: "Master",
    field: "Agribusiness",
    duration: "16–18 months full-time (180 credits)",
    campus: CAMPUS,
    tuitionNote: PG_FEE("NZ$59,000"),
    description:
      "For graduates aiming at senior management and leadership in agribusinesses anywhere in the world. You study how bio-economic systems, agribusiness products and services and global trade fit together, through compulsory courses in international agribusiness systems, agribusiness value chains, agribusiness organisations and research for agricultural systems managers, plus either a research essay or a research placement and four electives. Lincoln stresses communication skills at every level of an organisation as well as analysis. The programme is nine postgraduate courses taken over three semesters, starting in February or July and finishing in June or October of the following year.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/master-of-management-in-agribusiness/",
    degree: "Master of Management in Agribusiness",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Senior agribusiness manager",
      "Agribusiness leader in New Zealand or overseas",
      "Agribusiness value chain specialist",
    ],
    intake: "Semester 1 (starts 22 February 2027) or Semester 2 (starts 19 July 2027)",
    applicationDeadline: DEADLINE,
    admissionRequirements: [PG_ENTRY, PG_ENGLISH, PG_WORK_RIGHTS],
  },

  {
    ...UNIVERSITY,
    name: "Master of Science in Food Innovation",
    slug: "lincoln-university-new-zealand-master-of-science-in-food-innovation",
    level: "Master",
    field: "Food Science",
    duration: "1 year full-time (180 credits, three consecutive semesters including summer)",
    campus: CAMPUS,
    tuitionNote: PG_FEE("NZ$66,000"),
    description:
      "A 12-month master's that builds the technical, nutritional and biochemical knowledge to create new foods for national and international companies – or your own products. All courses are prescribed: food processing and quality, food and nutritional biochemistry, food product innovation, food safety and security, sensory science, advanced microbiology and laboratory experimentation, plus 40 further credits in the third semester. Students with an A- average who start in Semester 1 may be able to write a 40-credit research dissertation instead. You also learn the market challenges of launching new food products and what drives consumers' appreciation of foods.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/master-of-science-in-food-innovation/",
    degree: "Master of Science in Food Innovation",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "Food scientist",
      "Product development scientist",
      "Food safety specialist",
      "Quality control analyst",
      "Laboratory analyst",
      "Food industry consultant",
    ],
    intake:
      "Semester 1 (starts 22 February 2027 – Lincoln's preferred option) or Semester 2 (starts 19 July 2027); either way you finish in 12 months by studying through the November–February summer semester",
    applicationDeadline: DEADLINE,
    admissionRequirements: [PG_ENTRY, PG_ENGLISH, PG_WORK_RIGHTS],
  },

  {
    ...UNIVERSITY,
    name: "Master of Fintech and Investment Management",
    slug: "lincoln-university-new-zealand-master-of-fintech-and-investment-management",
    level: "Master",
    field: "Fintech",
    duration: "12–18 months full-time (180 credits)",
    campus: CAMPUS,
    tuitionNote: PG_FEE("NZ$59,000"),
    description:
      "Aimed both at people with a finance background who want to upskill and at graduates from unrelated subjects. After 60 credits of underpinning study – including principles of accounting and finance and a 40-credit software development course – you move into investment management, finance, futures and options, big data and machine learning tools, and fintech, blockchain and cryptoassets, plus research for managers, with hands-on experience through contemporary fintech research and an industry placement. You also cover the changing legal and regulatory landscape, cyber security and policy, and how these technologies apply to agribusiness as well as banking and investment. A November start lets you finish in 12 months; February and July starts take 18 months with a summer break.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/master-of-fintech-and-investment-management/",
    degree: "Master of Fintech and Investment Management",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Fintech product manager",
      "Fintech compliance and risk manager",
      "Investment analyst",
      "Wealth manager",
      "Agribusiness finance consultant",
    ],
    intake:
      "Semester 1 (22 February 2027), Semester 2 (19 July 2027) or the November Summer School (next start 15 November 2027)",
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      "A New Zealand level 7 bachelor's degree or a recognised equivalent in any subject, with at least a B average in the 300-level and final-year (full-time equivalent) courses; without a relevant degree you may need supplementary study before or alongside the programme",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Professional Accounting (CPA)",
    slug: "lincoln-university-new-zealand-master-of-professional-accounting-cpa",
    level: "Master",
    field: "Accounting",
    duration: "1.5 years full-time (180 credits)",
    campus: `${CAMPUS}, or online via Zoom`,
    tuitionNote: `${PG_FEE("NZ$59,000")}. CPA Australia membership and CPA Program exam fees are paid separately to CPA Australia`,
    description:
      "Lincoln is the only Registered Tuition Provider in New Zealand offering CPA Australia's approved integrated course, so you earn a master's degree while completing the CPA Program exams. The degree is nine 20-credit courses over three semesters, six of which include CPA Program subjects such as ethics and governance, strategic management accounting, financial reporting and global strategy and leadership, with options including advanced audit and assurance, taxation, financial risk management and digital finance, plus a research essay. In CPA courses Lincoln sets 70% of the assessment and CPA Australia's exam counts for 30%. Graduates become eligible for full CPA Australia membership once they have three years of relevant work experience. Classes can be joined on campus or live online.",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/master-of-professional-accounting-cpa/",
    degree: "Master of Professional Accounting (CPA)",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "CPA-qualified accountant in an accounting firm",
      "Consultant in a consulting firm",
      "Senior manager in industry",
    ],
    intake: "Semester 1 (starts 1 February 2027) or Semester 2 (July 2027; exact date to be confirmed)",
    applicationDeadline: DEADLINE,
    admissionRequirements: [
      PG_ENTRY,
      "CPA Australia Associate membership: apply to CPA Australia first and upload your membership confirmation with your Lincoln application, then confirm your study plan with the Programme Director before enrolling",
      PG_ENGLISH,
      PG_WORK_RIGHTS,
    ],
  },

  {
    ...UNIVERSITY,
    name: "Master of Environmental Policy and Management",
    slug: "lincoln-university-new-zealand-master-of-environmental-policy-and-management",
    level: "Master",
    field: "Environmental Policy",
    duration: "1.5 years full-time (180 credits)",
    campus: `${CAMPUS}, or online (not available to international students in New Zealand)`,
    tuitionNote: PG_FEE("NZ$66,000"),
    description:
      "A taught master's for people who want to shape how societies reduce their environmental impact. You develop a balanced understanding of the socio-cultural, political, legal and economic contexts of environmental management and how they feed into decisions, and learn to evaluate and design policy, planning and management approaches using evidence. The programme combines two compulsory courses with at least four from a core list and up to three electives from across Lincoln's master's courses, and you can staircase in through a postgraduate certificate or diploma. As a taught degree it has no research thesis, so it is not a direct route to a PhD (Lincoln points to its research master's for that).",
    officialProgramUrl:
      "https://www.lincoln.ac.nz/study/study-programmes/programme-search/master-of-environmental-policy-and-management/",
    degree: "Master of Environmental Policy and Management (MEPM)",
    areaOfInterest: "Sustainability & the Environment",
    careerOutcomes: [
      "Environmental policy analyst",
      "Regional council planner or adviser",
      "Environmental consultant",
      "Sustainability manager",
      "NGO or advocacy professional",
    ],
    intake: "Semester 1 (starts 22 February 2027) or Semester 2 (starts 19 July 2027)",
    applicationDeadline: DEADLINE,
    admissionRequirements: [PG_ENTRY, PG_ENGLISH, PG_WORK_RIGHTS],
  },
];
