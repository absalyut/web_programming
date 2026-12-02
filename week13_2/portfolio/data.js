/* All portfolio content lives here — no project text is hardcoded in the page
   components. The React Router SPA reads this object at runtime. */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Xasanov Elbek",
    id: "202537363",
    course: "Web Programming · K0126002",
    role: "Computer science student at Gachon University",
    avatar: "../../assets/favicon.svg",
    bio:
      "I build small, honest web apps and then keep fixing them. Most of what I know " +
      "comes from breaking a page, reading the console, and rebuilding it smaller. " +
      "This site is the React Router version of my portfolio: one layout, five routes, " +
      "and no page reloads.",
    education: [
      { year: "2025 — now", place: "Gachon University", detail: "Computer Science, K0126002" },
      { year: "2024 — 2025", place: "Self-study", detail: "HTML, CSS, JavaScript, then React" }
    ],
    skills: [
      { name: "HTML & CSS", level: "Semantic markup, flexbox, grid, responsive layouts" },
      { name: "JavaScript", level: "DOM, events, fetch, async / await, modules" },
      { name: "React", level: "Components, props, state, effects, forms, router" },
      { name: "Quality", level: "Accessibility, performance, Lighthouse, Git and Pages" }
    ],
    contact: {
      email: "xasanove879@gmail.com",
      github: "https://github.com/absalyut",
      site: "https://absalyut.github.io/web_programming/"
    }
  },

  stats: [
    { label: "Course tasks", value: "70+", note: "built week by week" },
    { label: "Lighthouse", value: "100", note: "accessibility and performance" },
    { label: "Weeks", value: "13", note: "of web programming" }
  ],

  journey: [
    { when: "Weeks 2–3", title: "HTML and CSS", text: "Semantic pages, the box model, flexbox, grid and responsive layouts." },
    { when: "Weeks 4–5", title: "JavaScript and the DOM", text: "Selecting elements, handling events and building small interactive tools." },
    { when: "Weeks 6–7", title: "APIs", text: "Fetching real data with async / await and showing loading and error states." },
    { when: "Weeks 8–9", title: "Forms, accessibility and speed", text: "Validation, ARIA, Lighthouse audits and performance optimisation." },
    { when: "Week 10", title: "Git and deployment", text: "Branches, merges, commits and publishing with GitHub Pages." },
    { when: "Week 11", title: "React", text: "Components, props, lists, conditional rendering and a filterable gallery." },
    { when: "Week 12", title: "State and effects", text: "useState and useEffect, immutable updates, API data fetching and cleanup." },
    { when: "Week 13", title: "React forms", text: "Controlled inputs, one handler for every field, validation and accessible errors." },
    { when: "Week 13.2", title: "React Router", text: "One shared layout, five routes, URL parameters, programmatic navigation and a 404." }
  ],

  projects: [
    {
      id: "portfolio-spa",
      title: "Portfolio SPA",
      tech: ["React", "React Router", "CSS"],
      year: "2026",
      group: false,
      summary:
        "This portfolio, rebuilt as a React Router single-page app with a shared layout and five routes.",
      detail:
        "The static portfolio became one React tree: a layout with a NavLink navbar, a home page, " +
        "an about page, a filterable project list, a detail page per project and a controlled contact " +
        "form. A HashRouter keeps every deep link working on GitHub Pages, where there is no server to " +
        "rewrite URLs.",
      highlights: [
        "One layout with NavLink; only the Outlet changes between pages",
        "Project content lives in data.js, not in the components",
        "useParams reads /projects/:id and useNavigate(-1) goes back",
        "Unknown URLs fall through to the 404 route inside the layout"
      ],
      links: [
        { label: "Live app", href: "https://absalyut.github.io/web_programming/week13_2/portfolio/" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/tree/main/week13_2/portfolio" },
        { label: "Static version", href: "../../portfolio/" }
      ]
    },
    {
      id: "course-catalog",
      title: "Course Catalog",
      tech: ["React", "React Router", "CSS"],
      year: "2026",
      group: false,
      summary:
        "The Week 13.2 practice challenge: five courses, a detail page for each, an about page and a 404.",
      detail:
        "A small catalog with a home page, a course list, a detail route at /courses/:id, an about " +
        "page and a catch-all 404. The navbar uses NavLink so the active page is always marked, and " +
        "the whole app is one array plus a route table.",
      highlights: [
        "Five courses rendered from one data array",
        "useParams reads the :id segment on the detail page",
        "NavLink highlights the current page",
        "path=\"*\" catches every unknown URL"
      ],
      links: [
        { label: "Live app", href: "https://absalyut.github.io/web_programming/week13_2/course-catalog/" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/tree/main/week13_2/course-catalog" }
      ]
    },
    {
      id: "weather",
      title: "Open-Meteo Weather Dashboard",
      tech: ["React", "useEffect", "API"],
      year: "2026",
      group: false,
      summary:
        "Real-time weather with city geocoding, a seven-day forecast and a cleanup function for stale requests.",
      detail:
        "The first version forgot the cleanup function, so a slow request could land after the " +
        "user had already searched again. An abort flag in the effect cleanup fixed it, and the " +
        "loading state stopped flickering.",
      highlights: [
        "Loading, error and empty states handled separately",
        "Effect cleanup cancels stale requests",
        "City search waits for a pause before fetching"
      ],
      links: [
        { label: "Live demo", href: "../../week12_2/task1.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week12_2/task1.html" }
      ]
    },
    {
      id: "github-lookup",
      title: "GitHub User Lookup",
      tech: ["React", "useEffect", "API"],
      year: "2026",
      group: false,
      summary:
        "Search any GitHub user and show their profile, repositories and follower statistics.",
      detail:
        "The exercise was mostly about race conditions: typing two names quickly could show the " +
        "first result under the second name. An AbortController in the effect cleanup makes the " +
        "last search the only one that can update the screen.",
      highlights: [
        "AbortController prevents out-of-order responses",
        "Separate loading and error states",
        "Profile card built from the GitHub REST API"
      ],
      links: [
        { label: "Live demo", href: "../../week12_2/task2.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week12_2/task2.html" }
      ]
    },
    {
      id: "shopping-cart",
      title: "Interactive Shopping Cart",
      tech: ["React", "State"],
      year: "2026",
      group: false,
      summary:
        "Quantity controls, live totals and a promo code, all derived from one state object.",
      detail:
        "The cart stores items and quantities, never the total. Every render recalculates the " +
        "subtotal, discount and shipping from that state, so the numbers cannot drift apart.",
      highlights: [
        "Totals derived from state instead of stored twice",
        "Quantity controls update one item immutably",
        "Promo code changes the discount without touching the cart"
      ],
      links: [
        { label: "Live demo", href: "../../week12/task1.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week12/task1.html" }
      ]
    },
    {
      id: "student-directory",
      title: "Student Directory",
      tech: ["React", "Props"],
      year: "2026",
      group: false,
      summary:
        "A reusable StudentProfileCard component rendered from an array of student records.",
      detail:
        "The first React exercise: one component, many props. The card knows nothing about the " +
        "data source, which made it easy to reuse in the list and in the featured slot.",
      highlights: [
        "One card component reused for every student",
        "Props carry name, major, skills and contact links",
        "Custom CSS keeps the card readable at any width"
      ],
      links: [
        { label: "Live demo", href: "../../week11/task1.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week11/task1.html" }
      ]
    },
    {
      id: "project-gallery",
      title: "Project Gallery",
      tech: ["React", "State"],
      year: "2026",
      group: false,
      summary:
        "ProjectCard, ProjectList and a FilterBar that narrows the gallery by technology.",
      detail:
        "The gallery separates the data, the card and the filter. The filter lives in one " +
        "component and passes a plain string down, so the list only has to decide what to render.",
      highlights: [
        "Filter state owned by one parent",
        "Empty state when no project matches",
        "Cards and filters share the same tech labels"
      ],
      links: [
        { label: "Live demo", href: "../../week11/task4.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week11/task4.html" }
      ]
    },
    {
      id: "joke-fetcher",
      title: "Random Joke Generator",
      tech: ["JavaScript", "API"],
      year: "2026",
      group: false,
      summary:
        "Loads a two-part joke from a public API with a spinner, error handling and favourites.",
      detail:
        "A plain JavaScript API exercise: fetch, await, render, and handle the unhappy path. " +
        "Favourites are kept in localStorage so they survive a reload.",
      highlights: [
        "Loading and error states in plain DOM code",
        "Favourites stored in localStorage",
        "One button, one request, no duplicate clicks"
      ],
      links: [
        { label: "Live demo", href: "../../week6/task1-random-joke-fetcher.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week6/task1-random-joke-fetcher.html" }
      ]
    },
    {
      id: "book-search",
      title: "Book Search",
      tech: ["JavaScript", "API"],
      year: "2026",
      group: false,
      summary:
        "Search the Open Library API and render the results as responsive cards.",
      detail:
        "The search input is debounced, the results are normalised into one shape, and missing " +
        "covers fall back to a styled placeholder instead of a broken image.",
      highlights: [
        "Debounced search input",
        "Missing cover images handled gracefully",
        "Responsive card grid with no layout shift"
      ],
      links: [
        { label: "Live demo", href: "../../week7/book-search.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week7/book-search.html" }
      ]
    },
    {
      id: "form-validation",
      title: "Accessible Form Validation",
      tech: ["JavaScript", "Accessibility"],
      year: "2026",
      group: false,
      summary:
        "Live validation with ARIA messages, password confirmation and a submit button that knows when it can fire.",
      detail:
        "Every error is tied to its input with aria-describedby, the first invalid field gets " +
        "focus on submit, and the button stays disabled until the form is actually valid.",
      highlights: [
        "Errors announced through ARIA live regions",
        "Focus moves to the first invalid field",
        "Keyboard-only flow tested end to end"
      ],
      links: [
        { label: "Live demo", href: "../../week9/task1.html" },
        { label: "Source", href: "https://github.com/absalyut/web_programming/blob/main/week9/task1.html" }
      ]
    }
  ]
};
