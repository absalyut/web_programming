/* All portfolio content lives here. The GitHub API supplies the repository
   list, the profile and the commits; this file supplies the parts GitHub does
   not know about: the course, the skills, the journey and a short description
   for each repository (my repos have no descriptions on GitHub yet). */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Xasanov Elbek",
    id: "202537363",
    course: "Web Programming · K0126002",
    role: "Computer science student at Gachon University",
    githubUser: "absalyut",
    avatar: "../../assets/favicon.svg",
    bio:
      "I build small, honest web apps and then keep fixing them. Most of what I know " +
      "comes from breaking a page, reading the console, and rebuilding it smaller. " +
      "This is the Week 14 portfolio: the same layout as before, but the projects, " +
      "the commits and the profile now come from the GitHub API through one useFetch hook.",
    education: [
      { year: "2025 — now", place: "Gachon University", detail: "Computer Science, K0126002" },
      { year: "2024 — 2025", place: "Self-study", detail: "HTML, CSS, JavaScript, then React" }
    ],
    skills: [
      { name: "HTML & CSS", level: "Semantic markup, flexbox, grid, responsive layouts" },
      { name: "JavaScript", level: "DOM, events, fetch, async / await, modules" },
      { name: "React", level: "Components, state, effects, forms, router, custom hooks" },
      { name: "APIs", level: "REST, loading and error states, AbortController, caching" }
    ],
    contact: {
      email: "xasanove879@gmail.com",
      github: "https://github.com/absalyut",
      site: "https://absalyut.github.io/web_programming/"
    }
  },

  stats: [
    { label: "Course tasks", value: "80+", note: "built week by week" },
    { label: "Lighthouse", value: "100", note: "accessibility and performance" },
    { label: "Weeks", value: "14", note: "of web programming" }
  ],

  journey: [
    { when: "Weeks 2–3", title: "HTML and CSS", text: "Semantic pages, the box model, flexbox, grid and responsive layouts." },
    { when: "Weeks 4–5", title: "JavaScript and the DOM", text: "Selecting elements, handling events and building small interactive tools." },
    { when: "Weeks 6–7", title: "APIs", text: "Fetching real data with async / await and showing loading and error states." },
    { when: "Weeks 8–9", title: "Forms, accessibility and speed", text: "Validation, ARIA, Lighthouse audits and performance optimisation." },
    { when: "Week 10", title: "Git and deployment", text: "Branches, merges, commits and publishing with GitHub Pages." },
    { when: "Week 11", title: "React", text: "Components, props, lists, conditional rendering and a filterable gallery." },
    { when: "Week 12", title: "State and effects", text: "useState and useEffect, immutable updates and cleaned-up API requests." },
    { when: "Week 13", title: "React forms", text: "Controlled inputs, one handler for every field, validation and accessible errors." },
    { when: "Week 13.2", title: "React Router", text: "One shared layout, five routes, URL parameters and a 404 catch-all." },
    { when: "Week 14", title: "API integration", text: "A custom useFetch hook, loading and error states, AbortController and real GitHub data." },
    { when: "Week 14.2", title: "Node.js", text: "An HTTP server, fs and path modules, CommonJS, a grades script and JSON reports." }
  ],

  /* Shown on the home page and in the “Course builds” section of Projects. */
  featured: [
    {
      title: "Course Catalog",
      tech: ["React", "React Router"],
      year: "2026",
      summary:
        "Five courses and five routes: a list, a detail page per course, an about page and a catch-all 404.",
      links: [
        { label: "Live app", href: "../../week13_2/course-catalog/" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/tree/main/week13_2/course-catalog" }
      ]
    },
    {
      title: "Open-Meteo Weather",
      tech: ["React", "useEffect", "API"],
      year: "2026",
      summary:
        "City search, a seven-day forecast and a cleanup function so a slow request cannot overwrite a newer one.",
      links: [
        { label: "Live demo", href: "../../week12_2/task1.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week12_2/task1.html" }
      ]
    },
    {
      title: "Book Search",
      tech: ["JavaScript", "API"],
      year: "2026",
      summary:
        "A debounced search over the Open Library API, with responsive cards and a graceful missing-cover state.",
      links: [
        { label: "Live demo", href: "../../week7/book-search.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week7/book-search.html" }
      ]
    }
  ],

  /* The Projects page lists GitHub repositories first, then these builds that
     live inside the course repository rather than in their own repo. */
  courseBuilds: [
    {
      title: "Node Grades Lab",
      tech: ["Node.js", "http", "JSON"],
      summary: "An HTTP server, an editable grades calculator and four command-line exercises.",
      href: "../../week14_2/task1.html"
    },
    {
      title: "Course Catalog",
      tech: ["React", "Router"],
      summary: "Five courses, detail routes, an active navbar and a 404.",
      href: "../../week13_2/course-catalog/"
    },
    {
      title: "Portfolio SPA",
      tech: ["React", "Router"],
      summary: "The Week 13.2 portfolio: one layout and five routes.",
      href: "../../week13_2/portfolio/"
    },
    {
      title: "Project Gallery",
      tech: ["React", "State"],
      summary: "Cards and a filter bar that narrow the gallery by technology.",
      href: "../../week11/task4.html"
    },
    {
      title: "Accessible Form",
      tech: ["JavaScript", "ARIA"],
      summary: "Live validation, error messages tied to inputs and keyboard support.",
      href: "../../week9/task1.html"
    },
    {
      title: "Book Search",
      tech: ["JavaScript", "API"],
      summary: "Debounced Open Library search with loading and empty states.",
      href: "../../week7/book-search.html"
    }
  ],

  /* My repositories have no description on GitHub yet, so the Projects page
     falls back to these notes. Real stars, forks, language and dates still
     come from the API. */
  repoNotes: {
    web_programming: {
      description:
        "The full course site: every week from 2 to 14.2, with tasks, live demos, the Week 14 GitHub-powered portfolio and the Week 14.2 Node.js lab.",
      topics: ["HTML", "CSS", "JavaScript", "React", "API"],
      homepage: "../../index.html"
    },
    "Week2_web-programming": {
      description:
        "Week 2 exercises: semantic HTML, links, images and a first responsive layout.",
      topics: ["HTML", "CSS"]
    },
    week_1: {
      description:
        "First week: the box model, typography and a small personal page built from scratch.",
      topics: ["HTML", "CSS"]
    }
  }
};
