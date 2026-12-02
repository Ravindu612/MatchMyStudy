import type { Program } from "../../programs";

// Delft University of Technology (TU Delft), Delft, the Netherlands: 3 English-taught bachelor's programmes and
// 12 two-year MSc programmes, chosen for their popularity with international students (aerospace, computer science,
// nanobiology, mechanical, civil and electrical engineering, architecture, product design, applied physics,
// robotics, management of technology, sustainable energy and data science/AI).
// Sources (viewed 2 December 2026):
// - Programme pages on tudelft.nl (https://www.tudelft.nl/en/education/programmes/masters/... and the bachelor's pages
//   linked below), with the degree, credits, start, language, tracks/themes, admission and career sections
// - Tuition fees (statutory and institutional rates for 2026/2027 and 2027/2028):
//   https://www.tudelft.nl/en/education/study-programme-orientation/practical-matters/tuition-fee-finances
// - TU Delft Enrolment and Tuition Fee Regulations 2026 (institutional tuition fee II for non-EU/EFTA students):
//   https://filelist.tudelft.nl/TUDelft/Over_TU_Delft/Organisatie/regelingen/Studenten%20en%20onderwijs/Regeling%20Inschrijving%20en%20Collegegeld_ENGELS_versie%202026%20def.pdf
// - MSc with an international diploma: admission requirements (CGPA and English), required documents (motivation
//   letter, CV, GRE, portfolio), application procedure and dates & deadlines:
//   https://www.tudelft.nl/en/education/admission-and-application/msc-international-diploma
// - BSc with an international diploma: admission requirements (VWO-equivalent diploma, required subjects, English),
//   numerus clausus programmes, application procedure and dates & deadlines:
//   https://www.tudelft.nl/en/education/admission-and-application/bsc-international-diploma
// - Scholarships (Justus & Louise van Effen Excellence Scholarships, EEMCS Microelectronics scholarship):
//   https://www.tudelft.nl/en/education/study-programme-orientation/practical-matters/scholarships
// - MSc Civil Engineering Teaching and Examination Regulations annex 2026-2027 (120 EC study load):
//   https://filelist.tudelft.nl/Studentenportal/Faculteitspecifiek/CiTG/Onderwijs/OER%20regels%20en%20richtlijnen%20CiTG/MSC/2026-2027%20TER%20Annex_BoE/TER_Annex%20MSc%20CIE%202026-2027.pdf
// Fees are TU Delft's institutional rate for students without an EU/EEA, Swiss or Surinamese nationality (and without
// a Dutch residence permit that gives the statutory rate). Applications open now are for a September 2027 start, so
// the published 2027/2028 rate is used (BSc €20,563, MSc €26,479 a year); the 2026/2027 rate (BSc €19,906, MSc
// €25,633) is given for reference. The rate is the same for every BSc and every MSc programme.

const UNIVERSITY = {
  universitySlug: "delft-university-of-technology",
  universityName: "Delft University of Technology",
  country: "Netherlands",
  language: "English",
  programType: "Full-time",
} as const;

const CAMPUS = "TU Delft campus, Delft";

const FEE_EXTRAS =
  "TU Delft charges a non-refundable €100 application fee. EU/EEA, Swiss and Surinamese nationals pay the statutory rate instead (€2,771 for 2027/2028; €2,694 for 2026/2027). Students who already started their programme in 2025/2026 keep a lower transitional rate. Housing, insurance, study materials and living costs come on top. The Dutch immigration service (IND) amount for living expenses was €14,200 for 2026/2027 and is updated every January";

const BSC_FEE =
  `Institutional tuition fee (non-EU/EEA students) for 2027/2028: €20,563 a year (2026/2027: €19,906 a year). ${FEE_EXTRAS}`;

const MSC_SCHOLARSHIPS =
  "Scholarships: TU Delft's Justus & Louise van Effen Excellence Scholarships (two per faculty) cover full tuition plus a living-cost contribution for excellent international applicants, roughly the top 10% of their bachelor's cohort. The deadline for a 2027/2028 start was 1 December 2026, so this is mainly useful for planning the next cycle";

const MSC_FEE =
  `Institutional tuition fee (non-EU/EEA students) for 2027/2028: €26,479 a year, for a programme lasting two years (2026/2027: €25,633 a year). ${FEE_EXTRAS}. ${MSC_SCHOLARSHIPS}`;

// ---------- Bachelor's ----------

const BSC_INTAKE =
  "September 2027 (the academic year starts on 1 September and teaching begins in the first week of September)";

const BSC_DIPLOMA =
  "Academic entry: a secondary school diploma that TU Delft considers equivalent to the Dutch pre-university (VWO) diploma. TU Delft checks this after you apply, and the IB Diploma, European Baccalaureate, British A levels and many country-specific diplomas have extra conditions. Missing a required subject? You can still qualify by passing an accepted VWO-level entrance exam (for example Boswell-Bèta, which can be taken online, or CCVX in Utrecht) before 1 September";

const BSC_ENGLISH =
  "English language: IELTS Academic 6.5 overall (IELTS Online and IELTS Indicator are not accepted); TOEFL iBT 5 overall on the new scale for tests taken from 21 January 2026, or 90 overall for older tests (one sitting, no MyBest scores); or Cambridge C1 Advanced. Certificates must be less than two years old when you complete your application. Exempt: nationals of the USA, UK, Ireland, Australia, New Zealand and Canada; students whose school diploma is from one of those countries; British A levels or an international US high school diploma; and IB or European Baccalaureate students taught in English or with English as an exam subject";

const BSC_BSA =
  "Progress rule: TU Delft's binding study advice (BSA) requires at least 45 of the 60 ECTS in the first year; otherwise you cannot re-enrol in the programme for four years";

const BSC_NC_DEADLINE =
  "15 January 2027 (23:59 CET). Register in Studielink, then finish your application in TU Delft's portal (Osiaan) with all documents and the €100 fee by the same date. Selection results (ranking numbers) come out in mid-April, and non-EU/EFTA applicants can take part in the placement procedure until 15 June. You may add one back-up BSc application (by 15 January for another numerus clausus programme, or by 1 April for a regular programme)";

// ---------- MSc ----------

const MSC_INTAKE =
  "September 2027 (proof of graduation by 31 August; the academic year starts on 1 September)";

const MSC_DEADLINE_JAN =
  "15 January 2027 (23:59 CET) for non-EU/EFTA applicants with an international bachelor's degree. Applications open on 15 October 2026, and your complete application, including the English test, must be uploaded in Osiaan by the deadline. This programme ranks or selects its applicants, with decisions at the end of March. EU/EFTA applicants with an international degree have until 1 April 2027. Admitted students then face a 1 June confirmation deadline and a 1 July full-payment deadline";

const MSC_DEADLINE_APR =
  "1 April 2027 (23:59 CEST) for non-EU/EFTA and EU/EFTA applicants with an international bachelor's degree. Applications open on 15 October 2026. A maximum capacity applies, so eligible applicants are admitted until it is reached and applying early is sensible; you get a decision within 12 weeks of a complete application. Admitted students then face a 1 June confirmation deadline and a 1 July full-payment deadline";

const MSC_GENERAL =
  "General TU Delft MSc requirements: a relevant bachelor's degree at the level of a Dutch research-university bachelor's, finished before the academic year starts, and a CGPA of at least 75% of your university's scale maximum (unless country-specific rules apply; no rounding). You also upload your transcript with its grading scale, a 1,000 to 1,500-word motivation letter (including possible thesis topics), a CV of up to three pages and your passport, and pay a €100 application fee. You can apply to only one MSc programme per academic year";

const MSC_ENGLISH =
  "English language: IELTS Academic 7.0 overall with at least 6.5 in every section; TOEFL iBT 5 overall with at least 4.5 per section for tests taken from 21 January 2026, or 100 overall with at least 22 per section for older tests (one sitting, no MyBest scores); or Cambridge C1 Advanced or C2 Proficiency with 185 overall. Tests must be less than two years old when you apply. Exempt: nationals of Australia, Canada, Ireland, New Zealand, the UK or the USA, and graduates whose bachelor's is from one of those countries (an overseas branch campus does not count)";

const GRE_NOTE =
  "GRE: applicants with an international diploma must take the GRE General Test. TU Delft says competitive applicants usually score at least 154 Verbal Reasoning, 163 Quantitative Reasoning and 4.0 Analytical Writing. These are not formal minimums for this programme, but lower scores may lead to rejection";

export const delftUniversityOfTechnologyPrograms: Program[] = [
  {
    ...UNIVERSITY,
    name: "BSc Aerospace Engineering",
    slug: "delft-university-of-technology-bsc-aerospace-engineering",
    level: "Bachelor",
    field: "Aerospace Engineering",
    duration: "3 years full-time (180 ECTS)",
    campus: CAMPUS,
    tuitionNote: BSC_FEE,
    description:
      "TU Delft's aerospace bachelor's teaches the engineering behind aircraft, satellites, helicopters and wind turbines, with sustainability as a recurring theme: hydrogen-powered flight, floating offshore wind turbines and space debris are typical questions. Alongside a strong base of mathematics and physics, you meet every corner of the field: aerodynamics and wind energy, propulsion, structures and materials, and control and operations. You also practise presenting and technical writing. Each year has four ten-week quarters that mix lectures, team projects and self-study. The faculty has its own flight simulator, a Cessna Citation used as a flying classroom, a satellite clean room and subsonic to hypersonic wind tunnels. From September 2027 there are two tracks: a fully English track (308 of the 440 places for 2027/2028) and a bilingual track with Dutch maths in year one. Students with a foreign diploma normally join the English track. A new curriculum also starts in September 2027, so some course details may still change.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/onderwijs/opleidingen/bachelors/ae/bsc-aerospace-engineering",
    degree: "Bachelor of Science (BSc) in Aerospace Engineering",
    areaOfInterest: "Engineering & Applied Sciences",
    careerOutcomes: [
      "Aerodynamics engineer",
      "Orbital mechanics specialist",
      "Systems engineering specialist",
      "Consultant",
      "Logistics engineer",
    ],
    intake: BSC_INTAKE,
    applicationDeadline: BSC_NC_DEADLINE,
    admissionRequirements: [
      BSC_DIPLOMA,
      "Required subjects: Mathematics and Physics (Dutch VWO Mathematics B and Physics level, or equivalent)",
      "Numerus clausus: 440 places for 2027/2028 (308 English track, 132 bilingual track). Everyone takes part in a selection procedure that you can complete remotely: a matching phase in TU Delft's online learning environment, then an Academic Aptitude Assessment and a Selection Test. The combined score sets your ranking number. You can apply to only one track",
      BSC_ENGLISH,
      BSC_BSA,
    ],
  },

  {
    ...UNIVERSITY,
    name: "BSc Computer Science and Engineering",
    slug: "delft-university-of-technology-bsc-computer-science-and-engineering",
    level: "Bachelor",
    field: "Computer Science",
    duration: "3 years full-time (180 ECTS)",
    campus: CAMPUS,
    tuitionNote: BSC_FEE,
    description:
      "This bachelor's trains you to build software that handles large amounts of data and lets people use intelligent systems intuitively. It also teaches you to make that software maintainable, testable, efficient, secure and responsible. You learn to analyse and model problems, reason about them and turn them into algorithms, with domains such as data science, software engineering and human-computer interaction. Mathematics makes up about a quarter of the first year. At least once a year you build something in a student team, and a typical week has around 12 hours of lectures, 10 hours of projects and practicals and 18 hours of self-study. The programme has a fully English track and a bilingual Dutch-English track. Applicants with a foreign diploma can only join the English track unless they prove their Dutch. Around half of the graduates go on to a TU Delft master's.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/onderwijs/opleidingen/bachelors/computer-science-and-engineering/bachelor-of-computer-science-and-engineering",
    degree: "Bachelor of Science (BSc) in Computer Science and Engineering",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Software engineer or developer",
      "Data scientist",
      "Security analyst",
      "Systems analyst",
      "IT consultant",
      "Researcher",
    ],
    intake: BSC_INTAKE,
    applicationDeadline: BSC_NC_DEADLINE,
    admissionRequirements: [
      BSC_DIPLOMA,
      "Required subject: Mathematics (Dutch VWO Mathematics B level, or equivalent)",
      "Numerus fixus with Matching & Selection: 590 first-year places for 2027/2028, of which 345 are on the English track. The selection tests mathematics and systematic reasoning/logical thinking. Your score puts you in one of three lottery categories, and a draw within that category sets your ranking number, published on 15 April",
      BSC_ENGLISH,
      BSC_BSA,
    ],
  },

  {
    ...UNIVERSITY,
    name: "BSc Nanobiology",
    slug: "delft-university-of-technology-bsc-nanobiology",
    level: "Bachelor",
    field: "Nanobiology",
    duration: "3 years full-time (180 ECTS)",
    campus: "TU Delft (Delft) and Erasmus MC (Rotterdam); classes on both campuses every week, one campus per day",
    tuitionNote: `${BSC_FEE}. Nanobiology is a joint degree, but you register and pay tuition through TU Delft`,
    description:
      "Nanobiology looks at life at its smallest scale. You combine mathematics, physics and biology to understand what happens inside a cell and to model how molecules behave. It is a joint degree of TU Delft and Erasmus University Rotterdam (Erasmus MC), taught in English in small groups. Courses run in parallel and refer to each other, so the disciplines connect rather than sit side by side. You work with advanced microscopes, learn lab techniques, programming and research methods, and write your own analysis code. The curriculum focuses on nanoscience and nanophysics applied to biological systems, and on a quantitative understanding of human health and disease such as cancer, Alzheimer's, diabetes and ageing. About 100 students start each year, and around 90% continue to a master's.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/bachelors/nb/bsc-nanobiology",
    degree: "Bachelor of Science (BSc) in Nanobiology (joint degree, TU Delft and Erasmus University Rotterdam)",
    areaOfInterest: "Health & Life Sciences",
    careerOutcomes: [
      "Researcher (biophysics, molecular medicine, synthetic biology)",
      "R&D project manager",
      "Developer or product specialist for imaging and nanotech instruments",
      "Software specialist in imaging and data analysis",
      "Science journalist or communicator",
      "Policy officer or advisor",
    ],
    intake: BSC_INTAKE,
    applicationDeadline:
      "1 April 2027 (23:59 CEST) for applicants with an international diploma. Your application must be complete by then, with all documents uploaded, the €100 fee paid and the application submitted in Osiaan",
    admissionRequirements: [
      BSC_DIPLOMA,
      "Required subjects: Mathematics (VWO Mathematics B level), Physics, Chemistry and Biology",
      "No numerus clausus, but taking part in TU Delft's matching activity is mandatory",
      BSC_ENGLISH,
      BSC_BSA,
    ],
  },

  // ---------- MSc ----------

  {
    ...UNIVERSITY,
    name: "MSc Computer Science",
    slug: "delft-university-of-technology-msc-computer-science",
    level: "Master",
    field: "Computer Science",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "TU Delft's Computer Science master's combines deep technical knowledge with research skills and a critical, ethical view of technology. You shape your profile by picking two of ten themes, each made up of three courses that pair advanced theory with real-world applications: Algorithmics, Computer Graphics, Computer Systems, Cyber Security, Distributed Systems Engineering, Information Management, Machine Learning Applications Engineering, Programming Languages, Quantum Computer Science and Software Engineering. Core courses, a research course, electives and a master's thesis complete the programme. Graduates go into software development, AI and data science, cybersecurity and research.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/cs/msc-computer-science",
    degree: "Master of Computer Science (MSc)",
    areaOfInterest: "Data & Computer Science",
    careerOutcomes: [
      "Software developer",
      "AI or data science specialist",
      "Cybersecurity specialist",
      "Researcher",
    ],
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_JAN,
    admissionRequirements: [
      "Academic background: an engineering bachelor's in Computer Science or a closely related field, with good results in key subjects",
      MSC_GENERAL,
      GRE_NOTE,
      "Ranked batch admission for non-EU/EFTA applicants: after the 15 January deadline, applicants are ranked on academic performance and study load in key subjects, CGPA, GRE, English level, motivation and self-efficacy. Ineligible applicants hear within 12 weeks, and eligible applicants receive their result in mid-March",
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Aerospace Engineering",
    slug: "delft-university-of-technology-msc-aerospace-engineering",
    level: "Master",
    field: "Aerospace Engineering",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "One of Europe's leading aerospace master's, with close ties to Schiphol Airport, the European Space Agency, KLM and Airbus for projects and internships. You choose one of five tracks: Aerodynamics & Wind Energy, Aerospace Structures & Materials, Control & Operations, Flight Performance & Propulsion, or Space. Each track mixes core, profile and elective courses with a literature study, an internship and the MSc thesis. The test facilities are among the best in Europe, from low-speed to Mach 11 wind tunnels and the SIMONA research flight simulator to a Cessna Citation II flying laboratory and a clean room for TU Delft's own satellites. Popular tracks have a capped number of places, so a placement test may decide who gets their first-choice track.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/ae/msc-aerospace-engineering",
    degree: "Master of Science Aerospace Engineering",
    areaOfInterest: "Engineering & Applied Sciences",
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_JAN,
    admissionRequirements: [
      MSC_GENERAL,
      "GRE (strict minimum for this programme): applicants with an international BSc need at least 154 in Verbal Reasoning, 163 in Quantitative Reasoning and 4.0 in Analytical Writing. Applicants below any of these scores are not eligible",
      "Track placement 2027/2028: every track has a capacity (Structures & Materials 120, Aerodynamics & Wind Energy 105, Control & Operations 155, Flight Performance & Propulsion 80, Space 140). You register your track preferences in MyStudyPlanning from mid-March to 1 May 2027, and a placement test is held for any oversubscribed track. All eligible students can study the MSc, but not always in their first-choice track",
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Mechanical Engineering",
    slug: "delft-university-of-technology-msc-mechanical-engineering",
    level: "Master",
    field: "Mechanical Engineering",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "This master's aims to give you a broad, in-depth command of mechanical engineering and the whole cycle of innovative thinking, design, manufacturing and operation. Everyone draws on a shared set of 11 core courses (at least five are compulsory, and your track may add up to three more), then specialises in one of five tracks. BioMechanical Design covers systems that interact with the human body, such as surgical robots and instruments. Energy, Flow and Process Technology covers new energy and process technologies. High-Tech Engineering covers precision and miniaturised equipment for electronics, healthcare and materials. Multi-Machine Engineering covers sustainable transport and production systems. Nuclear Energy Systems covers the design of next-generation nuclear plants.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/me/msc-mechanical-engineering",
    degree: "Master of Science in Mechanical Engineering",
    areaOfInterest: "Engineering & Applied Sciences",
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_APR,
    admissionRequirements: [
      "Academic background: a solid grounding in mathematics, numerical methods and programming, solid mechanics and dynamics, fluid mechanics, thermodynamics and heat transfer, materials science, and systems and control engineering, ideally with practical design, modelling and analysis experience",
      MSC_GENERAL,
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Civil Engineering",
    slug: "delft-university-of-technology-msc-civil-engineering",
    level: "Master",
    field: "Civil Engineering",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "A two-year master's about the infrastructure that will have to cope with climate change, sea-level rise, urbanisation and ageing structures. Everyone starts with shared modules: Modelling, Uncertainty and Data for Engineers (Python, data analysis and modelling) and a Programme Base in advanced mechanics and engineering physics. From the second quarter you specialise in one of six tracks: Geotechnical Engineering, Hydraulic Engineering, Hydraulic & Offshore Structures, Structural Engineering, Structural & Materials Engineering, or Traffic & Transport Engineering. In the second year you can study abroad, do an internship or a multidisciplinary project, take electives and a cross-over module, and then write a 30 ECTS thesis. TU Delft reports that 88% of graduates find a suitable job within three months, often at the organisation where they did their thesis.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/cie/msc-civil-engineering",
    degree: "Master of Science (MSc) in Civil Engineering",
    areaOfInterest: "Engineering & Applied Sciences",
    careerOutcomes: [
      "Infrastructure consultant (safety, reliability and performance)",
      "Project manager for onshore and offshore infrastructure",
      "Engineer at a construction or offshore engineering company",
      "Engineer at a government organisation or international development agency",
      "Researcher",
    ],
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_APR,
    admissionRequirements: [
      "Academic background: an international bachelor's in a related field, reviewed individually by the Selection Committee (diploma, transcripts, motivation letter and relevant work experience). TU Delft looks for strong competencies in materials, geo-engineering, structures, fluids, mechanics, transport, mathematics and programming. Bridging programmes are not available to holders of a non-Dutch diploma",
      MSC_GENERAL,
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Electrical Engineering",
    slug: "delft-university-of-technology-msc-electrical-engineering",
    level: "Master",
    field: "Electrical Engineering",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "Electrical engineering at TU Delft covers the full range, from reliable, sustainable power systems and faster, more efficient microelectronics to the signal processing, networks and sensing behind smart infrastructure. You choose a track when you apply: Electrical Power Engineering, Microelectronics (chips, VLSI, devices, circuits and applied electromagnetics), or Signals, Networks & Sensing. After the first quarter you use a 15 ECTS elective space for either a custom set of courses or an application-driven theme. The faculty's own themes are Wireless Communications, Solar Energy and Quantum Technologies, and joint themes with other faculties include Biomedical Systems, Control & Robotics, Digital Energy Technologies and E-mobility.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/ee/msc-electrical-engineering",
    degree: "Master of Science (MSc) in Electrical Engineering",
    areaOfInterest: "Engineering & Applied Sciences",
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_JAN,
    admissionRequirements: [
      "Academic background: an engineering bachelor's in Electrical Engineering or a closely related field. Key subjects assessed are mathematics (differential equations, linear algebra, stochastics), physics (electromagnetics, electricity and magnetism), electrical circuits (electronics, linear and integrated circuits) and signals and systems (signal processing, systems and control)",
      MSC_GENERAL,
      "Ranked batch admission for non-EU/EFTA applicants: after the 15 January deadline, applicants are ranked on performance and study load in key subjects, CGPA, English level, motivation and self-efficacy, with results in mid-March. Up to two partial Microelectronics scholarships exist for the Microelectronics track (CGPA of 80% or more; the 2027/2028 deadline was 1 December 2026)",
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Architecture, Urbanism and Building Sciences",
    slug: "delft-university-of-technology-msc-architecture-urbanism-and-building-sciences",
    level: "Master",
    field: "Architecture",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: `${MSC_FEE}. The Faculty of Architecture estimates the total cost for non-EU/EFTA students at around €50,000 a year, including tuition, living costs and insurance`,
    description:
      "Built on the Dutch tradition of working across disciplines on the built environment, this master's offers five tracks. Architecture focuses on innovative building design. Building Technology covers structural, façade and climate design for sustainable buildings. Landscape Architecture designs with nature, art and technology across scales. Management in the Built Environment covers managing urban development and construction. Urbanism combines urban design, landscape and planning. The first year gives a domain-specific base of design, research and theory courses, followed by electives within or across tracks. The second year opens out to interdisciplinary electives before the graduation project. Studio work, model-making facilities, excursions and workshops are central. After a period of professional experience, graduates of the Architecture, Urbanism and Landscape Architecture tracks can apply for the Dutch Register of Architects.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/aubs/msc-architecture-urbanism-and-building-sciences",
    degree: "Master of Science Architecture, Urbanism and Building Sciences",
    areaOfInterest: "Design & Visual Studies",
    intake: "September 2027 (new students can only start in September)",
    applicationDeadline: MSC_DEADLINE_JAN,
    admissionRequirements: [
      MSC_GENERAL,
      "Selection by digital portfolio and reflection, for all five tracks: answers of up to 150 words to your chosen track's reflection questions, then at most five projects (at least one individual, no more than two professional, and your final or most recent project). Show your design process, technical ability and your own contribution, and credit all teamwork and AI use. The portfolio must be A4 or A3 landscape and no larger than 20 MB, and it is judged against track-specific criteria",
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Integrated Product Design",
    slug: "delft-university-of-technology-msc-integrated-product-design",
    level: "Master",
    field: "Industrial Design",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "The most technology-focused of TU Delft's three industrial design master's, Integrated Product Design brings design, engineering and research together to create innovative, sustainable and ethical products and product-services. You explore emerging areas such as AI-enabled products, smart textiles, bio-design, product experience, digital fabrication and computational design, and you build hands-on prototyping and experimentation skills. The first year covers faculty and programme core courses plus courses from three themes. In the second year you specialise or broaden in a free elective semester and finish with a graduation project.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/ipd/msc-integrated-product-design",
    degree: "Master of Science (MSc) in Integrated Product Design",
    areaOfInterest: "Design & Visual Studies",
    careerOutcomes: [
      "Industrial designer",
      "Product or service designer",
      "Product engineer",
      "Design technologist",
      "Interaction designer",
      "Sustainability or circular designer",
      "Computational or AI designer",
    ],
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_JAN,
    admissionRequirements: [
      "Academic background: a design degree (for example industrial, product/service or human-centred design) or an engineering degree (for example mechanical engineering, manufacturing, materials science, computer science, human-computer interaction or sustainability). The selection committee looks for design, people-centred, technology, prototyping, visualisation, research and sustainability competences, plus clear motivation for the programme",
      "Portfolio: a digital portfolio following IPD's portfolio requirements. Capacity for non-EU/EFTA applicants is limited, and eligible applications go to a selection committee with results by mid-March",
      MSC_GENERAL,
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Applied Physics",
    slug: "delft-university-of-technology-msc-applied-physics",
    level: "Master",
    field: "Applied Physics",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "Applied Physics at TU Delft is about turning a deep understanding of physics into results society can use. You choose one of four tracks linked to the faculty's research departments: Physics for Energy and Climate, Physics for Health and Life, Physics for Instrumentation, or Physics for Quantum Devices and Quantum Computing. General physics courses, departmental courses and a wide choice of electives build on each other. You gain hands-on experience with experimental techniques, theory, simulation and modelling through research projects and a master's thesis, often with partners from industry and research institutes. TU Delft says around 80% of its applied physics graduates found work within three months, at employers ranging from ASML, Philips and Shell to TNO, McKinsey and Optiver.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/ap/msc-applied-physics",
    degree: "Master of Science Applied Physics",
    areaOfInterest: "Mathematics & Physical Sciences",
    careerOutcomes: [
      "R&D physicist or engineer",
      "Consultant",
      "Manager in a technology company",
      "Educator",
      "PhD researcher",
    ],
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_APR,
    admissionRequirements: [
      "Academic background: in most cases a BSc in Physics or Applied Physics, or a degree that meets the same standard",
      MSC_GENERAL,
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Robotics",
    slug: "delft-university-of-technology-msc-robotics",
    level: "Master",
    field: "Robotics",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "The Robotics master's sits where mechanical engineering meets artificial intelligence, for engineers who want to help industry robotise responsibly. The focus is on interaction between humans and machines. You learn to model, design and control robotic systems, and to analyse, evaluate and validate them in complex real-world environments. Along the way you draw on AI, embedded systems, control, human-machine systems, ethics and security, so you can judge both what a robot can do and how it affects people, privacy and safety. Industry partners work with the programme on internships and projects, and TU Delft names employers from Philips, Lely, TomTom and ABB to robotics start-ups.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/robotics/msc-robotics",
    degree: "Master of Science (MSc) in Robotics",
    areaOfInterest: "Engineering & Applied Sciences",
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_APR,
    admissionRequirements: [
      "Academic background (international BSc): a solid foundation in Python programming, linear algebra, statistics, control theory, mechatronics and rigid body dynamics, among others. Your motivation letter should show, with course codes and grades, how your bachelor's covered these topics, and all uploads must be text-searchable PDFs, transcripts included",
      MSC_GENERAL,
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Management of Technology",
    slug: "delft-university-of-technology-msc-management-of-technology",
    level: "Master",
    field: "Management of Technology",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "Management of Technology is a business-focused master's for engineers and scientists. It treats technology as a corporate resource: how firms decide which technologies they need and when, whether to develop them in-house, with partners or through licensing and acquisition, and how to turn technological opportunities into products, services and strategy. You learn to analyse technologies and their commercial impact, anticipate wider economic and social trends, and put your findings into practice inside an organisation. The programme prepares technology managers, market analysts, consultants and entrepreneurs, and TU Delft reports that 82% of graduates have a job within six months.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/mot/mot",
    degree: "Master of Science Management of Technology",
    areaOfInterest: "Business, Commerce & Management",
    careerOutcomes: [
      "Technological innovation manager",
      "Entrepreneur",
      "IT strategy consultant",
      "Project manager",
      "Business process developer",
      "Financial analyst",
    ],
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_JAN,
    admissionRequirements: [
      "Academic background: only a monodisciplinary bachelor's in engineering, technology or the natural sciences is admissible. Candidates are judged on the quality and level of their education, their individual performance, the quality of their institution and their motivation, and the motivation letter must include two examples of possible thesis projects",
      MSC_GENERAL,
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Sustainable Energy Technology",
    slug: "delft-university-of-technology-msc-sustainable-energy-technology",
    level: "Master",
    field: "Sustainable Energy",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "This master's trains the system integrators of the energy transition: engineers who understand the whole sustainable energy chain, from generation (solar PV or geothermal heat, for example) through conversion, transport and storage to consumption. You follow one of two tracks: Electrical Energy, or Heating and Cooling, which also covers how the electricity and heat sectors fit together. Depending on your background, profiles such as wind, power or biomass are recommended after admission. The programme leans heavily on technology and engineering, and TU Delft points to strong demand for these skills as governments and industry invest in clean energy.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/set/msc-sustainable-energy-technology",
    degree: "Master of Science Sustainable Energy Technology",
    areaOfInterest: "Sustainability & the Environment",
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_APR,
    admissionRequirements: [
      "Academic background: an engineering bachelor's in, or closely related to, Aerospace, Chemical, Electrical or Mechanical Engineering, (Applied) Physics or Applied Earth Sciences. You need at least 100 EC in key subjects, including at least 20 EC of mathematics (differential equations required) and 80 EC of engineering subjects in physics, chemistry or electrical engineering. TU Delft may cap places for non-EEA students if demand is high",
      MSC_GENERAL,
      MSC_ENGLISH,
    ],
  },

  {
    ...UNIVERSITY,
    name: "MSc Data Science and Artificial Intelligence Technology",
    slug: "delft-university-of-technology-msc-data-science-and-artificial-intelligence-technology",
    level: "Master",
    field: "Data Science and Artificial Intelligence",
    duration: "2 years full-time (120 ECTS)",
    campus: CAMPUS,
    tuitionNote: MSC_FEE,
    description:
      "This master's is about engineering whole AI systems, not just algorithms: intelligent software for applications from personal assistants and self-driving cars to smart cities and industry, built responsibly. It covers both AI and data science, including data management, because most AI components depend on data. You build your own programme by choosing two themes: Advanced Machine Learning, Bioinformatics, Data Information Management, Human-centred AI, Language and Speech Technology, Optimisation and Reasoning, Probabilistic Decision Making, Software Engineering for Data Science and AI, or Visual Computing.",
    officialProgramUrl:
      "https://www.tudelft.nl/en/education/programmes/masters/dsait/msc-data-science-and-artificial-intelligence-technology",
    degree: "Master of Data Science and Artificial Intelligence Technology (MSc)",
    areaOfInterest: "Data & Computer Science",
    intake: MSC_INTAKE,
    applicationDeadline: MSC_DEADLINE_JAN,
    admissionRequirements: [
      "Academic background: an engineering bachelor's in Computer Science or a closely related field, with at least 120 EC in computer science subjects and a CGPA of at least 75%. At least 100 EC must be spread across mathematics and modelling (15 EC), software development fundamentals (30 EC, of which 15 EC in a group software project), computer systems (10 EC), fundamental computer science (15 EC), data and information systems (15 EC) and an independent research project (15 EC)",
      MSC_GENERAL,
      GRE_NOTE,
      "Ranked batch admission for non-EU/EFTA applicants: after the 15 January deadline, applicants are ranked on key-subject performance, CGPA, GRE, English level, motivation and self-efficacy, with results in mid-March",
      MSC_ENGLISH,
    ],
  },
];
