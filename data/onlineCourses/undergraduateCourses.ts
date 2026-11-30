export type UndergraduateCourse = {
  title: string;
  provider: string;
  subject: string;
  description: string;
  url: string;
  isFree: boolean;
  certificate?: string;
};

export const undergraduateCourses: UndergraduateCourse[] = [
  {
    title: "Single Variable Calculus",
    provider: "MIT OpenCourseWare",
    subject: "Mathematics",
    description:
      "A foundational undergraduate calculus course covering differentiation, integration, applications, and infinite series. Designed for independent study with lectures, problem sets, exams, and supporting materials.",
    url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Fundamentals of Biology",
    provider: "MIT OpenCourseWare",
    subject: "Biology",
    description:
      "An introductory undergraduate biology course covering fundamental concepts in biology and providing a foundation for further study in the life sciences.",
    url: "https://ocw.mit.edu/courses/7-01sc-fundamentals-of-biology-fall-2011/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Principles of Microeconomics",
    provider: "MIT OpenCourseWare",
    subject: "Economics",
    description:
      "An introductory undergraduate course covering supply and demand, consumer behavior, firms, market structures, international trade, and economic policy.",
    url: "https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Introduction to Solid-State Chemistry",
    provider: "MIT OpenCourseWare",
    subject: "Chemistry",
    description:
      "An undergraduate introduction to solid-state chemistry emphasizing the relationship between chemical structure, properties, and materials.",
    url: "https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Classical Mechanics",
    provider: "MIT OpenCourseWare",
    subject: "Physics",
    description:
      "An undergraduate physics course introducing the principles of classical mechanics and the mathematical tools used to analyze physical systems.",
    url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Multivariable Calculus",
    provider: "MIT OpenCourseWare",
    subject: "Mathematics",
    description:
      "An undergraduate course in differential, integral, and vector calculus for functions of more than one variable. Organized for independent study, with lecture and recitation videos, problems, and exams.",
    url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Differential Equations",
    provider: "MIT OpenCourseWare",
    subject: "Mathematics",
    description:
      "An undergraduate course on modeling and solving the differential equations most useful in science and engineering. Designed for independent study, with lecture videos by Prof. Arthur Mattuck and course notes.",
    url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Linear Algebra",
    provider: "MIT OpenCourseWare",
    subject: "Mathematics",
    description:
      "An undergraduate course in matrix theory and linear algebra, emphasizing applications in physics, economics, the social and natural sciences, and engineering. It includes Prof. Gilbert Strang's lecture videos and is designed for independent study.",
    url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Introduction to Probability and Statistics",
    provider: "MIT OpenCourseWare",
    subject: "Mathematics",
    description:
      "An undergraduate course in elementary probability and statistics covering combinatorics, random variables, distributions, Bayesian inference, hypothesis testing, confidence intervals, and linear regression.",
    url: "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Probability and Random Variables",
    provider: "MIT OpenCourseWare",
    subject: "Mathematics",
    description:
      "An undergraduate course covering distribution functions, the binomial, geometric, hypergeometric, and Poisson distributions, and the uniform, exponential, normal, gamma, and beta distributions. It also covers conditional probability, Bayes theorem, and joint distributions.",
    url: "https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Mathematics for Computer Science",
    provider: "MIT OpenCourseWare",
    subject: "Mathematics",
    description:
      "An interactive introduction to discrete mathematics for computer science and engineering, covering proofs, sets, functions, and relations. It also covers graphs, state machines, modular arithmetic, counting, and discrete probability.",
    url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },

  {
    title: "Complex Variables with Applications",
    provider: "MIT OpenCourseWare",
    subject: "Mathematics",
    description:
      "An undergraduate course on complex analysis and complex analytic functions as a practical tool for solving physical problems.",
    url: "https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/",
    isFree: true,
    certificate:
      "MIT OpenCourseWare provides free course materials but does not issue academic credit or certificates.",
  },
];