/* Pages for the portfolio SPA. Every page is a plain function component. */
(function () {
  "use strict";

  if (!window.React || !window.ReactRouterDOM) return;

  var h = React.createElement;
  var RR = window.ReactRouterDOM;
  var Link = RR.Link;
  var useParams = RR.useParams;
  var useNavigate = RR.useNavigate;

  var DATA = window.PORTFOLIO_DATA;
  var P = DATA.profile;

  var Pages = {};

  /* ------------------------------------------------------------------ */
  /* Shared card                                                         */
  /* ------------------------------------------------------------------ */
  function ProjectCard(props) {
    var p = props.project;
    return h(
      "article",
      { className: "spa-card spa-project-card" },
      h(
        "div",
        { className: "spa-card-top" },
        h("span", { className: "spa-tag" }, p.group ? "Group" : "Solo"),
        h("span", { className: "spa-card-year" }, p.year)
      ),
      h("h3", null, h(Link, { to: "/projects/" + p.id }, p.title)),
      h("p", { className: "spa-card-text" }, p.summary),
      h(
        "ul",
        { className: "spa-tech-list" },
        p.tech.map(function (t) {
          return h("li", { key: t }, t);
        })
      ),
      h(
        Link,
        { className: "spa-card-link", to: "/projects/" + p.id },
        "Read the case →"
      )
    );
  }

  /* ------------------------------------------------------------------ */
  /* Home                                                                */
  /* ------------------------------------------------------------------ */
  Pages.Home = function Home() {
    var featured = DATA.projects.slice(0, 3);
    return h(
      "div",
      { className: "spa-page" },
      h(
        "section",
        { className: "spa-hero" },
        h(
          "div",
          { className: "spa-hero-copy" },
          h("p", { className: "spa-kicker" }, "Portfolio · React Router"),
          h("h1", null, "I build small things, then make them work."),
          h("p", { className: "spa-hero-text" }, P.bio),
          h(
            "div",
            { className: "spa-btn-row" },
            h(Link, { className: "spa-btn spa-btn--primary", to: "/projects" }, "See the projects"),
            h(Link, { className: "spa-btn", to: "/contact" }, "Write to me")
          )
        ),
        h(
          "div",
          { className: "spa-hero-side" },
          h(
            "div",
            { className: "spa-avatar-ring" },
            h("img", { src: P.avatar, width: "180", height: "180", alt: "Avatar of " + P.name })
          ),
          h(
            "p",
            { className: "spa-hero-meta" },
            P.name,
            h("span", null, "Student ID " + P.id)
          )
        )
      ),
      h(
        "section",
        { className: "spa-stats", "aria-label": "Quick facts" },
        DATA.stats.map(function (s) {
          return h(
            "div",
            { className: "spa-stat", key: s.label },
            h("p", { className: "spa-stat-value" }, s.value),
            h("p", { className: "spa-stat-label" }, s.label),
            h("p", { className: "spa-stat-note" }, s.note)
          );
        })
      ),
      h(
        "section",
        { className: "spa-block" },
        h(
          "div",
          { className: "spa-block-head" },
          h("h2", null, "Recent work"),
          h(Link, { className: "spa-block-link", to: "/projects" }, "All projects →")
        ),
        h(
          "div",
          { className: "spa-card-grid" },
          featured.map(function (p) {
            return h(ProjectCard, { key: p.id, project: p });
          })
        )
      )
    );
  };

  /* ------------------------------------------------------------------ */
  /* About                                                               */
  /* ------------------------------------------------------------------ */
  Pages.About = function About() {
    return h(
      "div",
      { className: "spa-page" },
      h("p", { className: "spa-kicker" }, "About"),
      h("h1", null, "A short version of me."),
      h(
        "div",
        { className: "spa-about-grid" },
        h("img", { className: "spa-about-photo", src: P.avatar, alt: "Avatar of " + P.name }),
        h(
          "div",
          { className: "spa-about-copy" },
          h("p", null, P.bio),
          h(
            "p",
            null,
            "I study " +
              P.course.split("·")[0].trim() +
              " and spend the rest of the week turning class exercises into pages I would actually open twice."
          ),
          h("p", { className: "spa-muted" }, P.role + " · ID " + P.id)
        )
      ),
      h(
        "section",
        { className: "spa-block" },
        h("h2", null, "Education"),
        h(
          "ul",
          { className: "spa-timeline" },
          P.education.map(function (e) {
            return h(
              "li",
              { key: e.place + e.year },
              h("span", { className: "spa-timeline-year" }, e.year),
              h("span", { className: "spa-timeline-place" }, e.place),
              h("span", { className: "spa-timeline-detail" }, e.detail)
            );
          })
        )
      ),
      h(
        "section",
        { className: "spa-block" },
        h("h2", null, "Skills"),
        h(
          "ul",
          { className: "spa-skill-list" },
          P.skills.map(function (s) {
            return h(
              "li",
              { key: s.name },
              h("strong", null, s.name),
              h("span", null, s.level)
            );
          })
        )
      ),
      h(
        "section",
        { className: "spa-block" },
        h("h2", null, "Journey"),
        h(
          "ul",
          { className: "spa-timeline spa-timeline--journey" },
          DATA.journey.map(function (j) {
            return h(
              "li",
              { key: j.when },
              h("span", { className: "spa-timeline-year" }, j.when),
              h("span", { className: "spa-timeline-place" }, j.title),
              h("span", { className: "spa-timeline-detail" }, j.text)
            );
          })
        )
      )
    );
  };

  /* ------------------------------------------------------------------ */
  /* Projects (filter + search)                                          */
  /* ------------------------------------------------------------------ */
  Pages.Projects = function Projects() {
    var filterState = React.useState("All");
    var filter = filterState[0];
    var setFilter = filterState[1];
    var queryState = React.useState("");
    var query = queryState[0];
    var setQuery = queryState[1];

    var techs = ["All"];
    DATA.projects.forEach(function (p) {
      p.tech.forEach(function (t) {
        if (techs.indexOf(t) === -1) techs.push(t);
      });
    });

    var shown = DATA.projects.filter(function (p) {
      var byTech = filter === "All" || p.tech.indexOf(filter) !== -1;
      var haystack = (p.title + " " + p.summary + " " + p.tech.join(" ")).toLowerCase();
      var byText = !query.trim() || haystack.indexOf(query.trim().toLowerCase()) !== -1;
      return byTech && byText;
    });

    return h(
      "div",
      { className: "spa-page" },
      h("p", { className: "spa-kicker" }, "Projects"),
      h("h1", null, "Ten builds, ten lessons."),
      h(
        "div",
        { className: "spa-filter-row" },
        h("input", {
          className: "spa-input",
          type: "search",
          value: query,
          placeholder: "Search projects…",
          "aria-label": "Search projects",
          onChange: function (e) { setQuery(e.target.value); }
        })
      ),
      h(
        "div",
        { className: "spa-filter-row", role: "group", "aria-label": "Filter projects by technology" },
        techs.map(function (t) {
          return h(
            "button",
            {
              key: t,
              type: "button",
              className: "spa-chip",
              "aria-pressed": filter === t,
              onClick: function () { setFilter(t); }
            },
            t
          );
        })
      ),
      h(
        "p",
        { className: "spa-muted spa-small", role: "status" },
        shown.length + " of " + DATA.projects.length + " projects shown"
      ),
      shown.length
        ? h(
            "div",
            { className: "spa-card-grid" },
            shown.map(function (p) {
              return h(ProjectCard, { key: p.id, project: p });
            })
          )
        : h(
            "div",
            { className: "spa-empty" },
            h("p", null, "No project matches that filter and search."),
            h(
              "button",
              {
                type: "button",
                className: "spa-btn",
                onClick: function () {
                  setFilter("All");
                  setQuery("");
                }
              },
              "Clear filters"
            )
          )
    );
  };

  /* ------------------------------------------------------------------ */
  /* Project detail (useParams + useNavigate)                            */
  /* ------------------------------------------------------------------ */
  Pages.ProjectDetail = function ProjectDetail() {
    var params = useParams();
    var navigate = useNavigate();
    var project = DATA.projects.filter(function (p) {
      return p.id === params.id;
    })[0];

    if (!project) {
      return h(
        "div",
        { className: "spa-page" },
        h("p", { className: "spa-kicker" }, "Project"),
        h("h1", null, "No project with id “" + params.id + "”."),
        h(
          "p",
          { className: "spa-hero-text" },
          "The URL parameter did not match anything in data.js."
        ),
        h(
          "div",
          { className: "spa-btn-row" },
          h(
            "button",
            { type: "button", className: "spa-btn", onClick: function () { navigate(-1); } },
            "← Back"
          ),
          h(Link, { className: "spa-btn spa-btn--primary", to: "/projects" }, "All projects")
        )
      );
    }

    return h(
      "div",
      { className: "spa-page" },
      h(
        "div",
        { className: "spa-btn-row spa-detail-back" },
        h(
          "button",
          { type: "button", className: "spa-btn", onClick: function () { navigate(-1); } },
          "← Back"
        ),
        h(Link, { className: "spa-btn--text", to: "/projects" }, "All projects")
      ),
      h(
        "p",
        { className: "spa-kicker" },
        project.year + " · " + (project.group ? "Group project" : "Solo project")
      ),
      h("h1", null, project.title),
      h("p", { className: "spa-hero-text" }, project.summary),
      h(
        "ul",
        { className: "spa-tech-list" },
        project.tech.map(function (t) {
          return h("li", { key: t }, t);
        })
      ),
      h("p", { className: "spa-detail-text" }, project.detail),
      h(
        "section",
        { className: "spa-block" },
        h("h2", null, "What I actually learned"),
        h(
          "ul",
          { className: "spa-point-list" },
          project.highlights.map(function (point) {
            return h("li", { key: point }, point);
          })
        )
      ),
      h(
        "div",
        { className: "spa-btn-row" },
        project.links.map(function (l) {
          return h("a", { key: l.href, className: "spa-btn", href: l.href }, l.label);
        })
      ),
      h("p", { className: "spa-muted spa-small" }, "Route: /projects/:id → id = “" + params.id + "”")
    );
  };

  /* ------------------------------------------------------------------ */
  /* Contact (controlled form, logs to the console)                      */
  /* ------------------------------------------------------------------ */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var MAX = 500;
  var EMPTY = { name: "", email: "", message: "" };

  Pages.Contact = function Contact() {
    var formState = React.useState(EMPTY);
    var form = formState[0];
    var setForm = formState[1];
    var errorState = React.useState({});
    var errors = errorState[0];
    var setErrors = errorState[1];
    var sentState = React.useState("");
    var sent = sentState[0];
    var setSent = sentState[1];

    function handleChange(e) {
      var name = e.target.name;
      var value = e.target.value;
      if (name === "message") value = value.slice(0, MAX);
      setForm(function (prev) {
        var next = Object.assign({}, prev);
        next[name] = value;
        return next;
      });
      setErrors(function (prev) {
        var next = Object.assign({}, prev);
        next[name] = "";
        return next;
      });
      setSent("");
    }

    function handleSubmit(e) {
      e.preventDefault();
      var found = {};
      if (!form.name.trim()) found.name = "Please add your name.";
      else if (form.name.trim().length < 2) found.name = "Your name needs at least 2 characters.";
      if (!form.email.trim()) found.email = "Please add an email address.";
      else if (!EMAIL.test(form.email.trim())) found.email = "That email address looks incomplete.";
      if (!form.message.trim()) found.message = "Please write a message.";
      else if (form.message.trim().length < 10) found.message = "A little more detail helps — at least 10 characters.";
      setErrors(found);
      if (Object.keys(found).length > 0) return;
      console.log("[portfolio] contact form submitted", form);
      setSent("Thanks, " + form.name.trim() + ". The message was logged to the console.");
      setForm(EMPTY);
    }

    var mailto =
      "mailto:" +
      P.contact.email +
      "?subject=" +
      encodeURIComponent("Portfolio message from " + form.name) +
      "&body=" +
      encodeURIComponent(form.message);

    return h(
      "div",
      { className: "spa-page" },
      h("p", { className: "spa-kicker" }, "Contact"),
      h("h1", null, "Send a note."),
      h(
        "p",
        { className: "spa-hero-text" },
        "This is a controlled React form. There is no server on GitHub Pages, so a valid submit " +
          "writes the message to the browser console instead of sending it."
      ),
      h(
        "div",
        { className: "spa-contact-grid" },
        h(
          "form",
          { className: "spa-contact-form", onSubmit: handleSubmit, noValidate: true },
          h(
            "div",
            { className: "spa-field" },
            h("label", { htmlFor: "c-name" }, "Name"),
            h("input", {
              id: "c-name",
              name: "name",
              type: "text",
              value: form.name,
              onChange: handleChange,
              autoComplete: "name",
              "aria-invalid": errors.name ? "true" : "false",
              "aria-describedby": errors.name ? "c-name-error" : undefined
            }),
            errors.name && h("p", { className: "spa-error", id: "c-name-error", role: "alert" }, errors.name)
          ),
          h(
            "div",
            { className: "spa-field" },
            h("label", { htmlFor: "c-email" }, "Email"),
            h("input", {
              id: "c-email",
              name: "email",
              type: "email",
              value: form.email,
              onChange: handleChange,
              autoComplete: "email",
              "aria-invalid": errors.email ? "true" : "false",
              "aria-describedby": errors.email ? "c-email-error" : undefined
            }),
            errors.email && h("p", { className: "spa-error", id: "c-email-error", role: "alert" }, errors.email)
          ),
          h(
            "div",
            { className: "spa-field" },
            h("label", { htmlFor: "c-message" }, "Message"),
            h("textarea", {
              id: "c-message",
              name: "message",
              rows: 5,
              value: form.message,
              onChange: handleChange,
              maxLength: MAX,
              "aria-invalid": errors.message ? "true" : "false",
              "aria-describedby": errors.message ? "c-message-error" : "c-message-count"
            }),
            errors.message && h("p", { className: "spa-error", id: "c-message-error", role: "alert" }, errors.message),
            h("p", { className: "spa-counter", id: "c-message-count" }, form.message.length + " / " + MAX)
          ),
          h(
            "div",
            { className: "spa-btn-row" },
            h("button", { type: "submit", className: "spa-btn spa-btn--primary" }, "Send"),
            h("a", { className: "spa-btn spa-btn--ghost", href: mailto }, "Open email app")
          ),
          h("p", { className: "spa-form-status", role: "status" }, sent)
        ),
        h(
          "aside",
          { className: "spa-contact-card" },
          h("p", { className: "spa-kicker" }, "Direct"),
          h("p", null, h("strong", null, P.name), " · " + P.id),
          h("p", null, P.role),
          h("p", null, h("a", { href: "mailto:" + P.contact.email }, P.contact.email)),
          h("p", null, h("a", { href: P.contact.github }, "github.com/absalyut")),
          h("p", null, h("a", { href: P.contact.site }, "absalyut.github.io/web_programming")),
          h(
            "p",
            { className: "spa-muted spa-small" },
            "The form validates on submit, clears each error as you type, and logs a valid message with console.log."
          )
        )
      )
    );
  };

  /* ------------------------------------------------------------------ */
  /* 404                                                                 */
  /* ------------------------------------------------------------------ */
  Pages.NotFound = function NotFound() {
    return h(
      "div",
      { className: "spa-page spa-page-center" },
      h("p", { className: "spa-kicker" }, "404"),
      h("h1", null, "This route does not exist."),
      h(
        "p",
        { className: "spa-hero-text" },
        "The catch-all route matched, so this page is the fallback for any unknown path."
      ),
      h(
        "div",
        { className: "spa-btn-row" },
        h(Link, { className: "spa-btn spa-btn--primary", to: "/" }, "Back home"),
        h(Link, { className: "spa-btn", to: "/projects" }, "Projects")
      )
    );
  };

  window.Pages = Pages;
})();
