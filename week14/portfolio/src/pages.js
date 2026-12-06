/* Pages for the Week 14 portfolio. The repository list, the profile and the
   commits are real GitHub API data; everything else comes from data.js. */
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
  var API = "https://api.github.com";
  var REPOS_URL = API + "/users/" + P.githubUser + "/repos?sort=updated&per_page=100";

  var Pages = {};

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                       */
  /* ------------------------------------------------------------------ */
  function dateText(iso) {
    if (!iso) return "—";
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function noteFor(repo) {
    return DATA.repoNotes[repo.name] || {};
  }

  function repoDescription(repo) {
    return repo.description || noteFor(repo).description || "No description on GitHub yet.";
  }

  function repoTopics(repo) {
    if (repo.topics && repo.topics.length) return repo.topics;
    return noteFor(repo).topics || [];
  }

  function Spinner(props) {
    return h(
      "p",
      { className: "spa-loading", role: "status" },
      h("span", { className: "spa-spinner", "aria-hidden": "true" }),
      props.label || "Loading from GitHub…"
    );
  }

  function ErrorBox(props) {
    return h(
      "div",
      { className: "spa-error-box", role: "alert" },
      h("p", null, window.useFetchErrorText(props.code)),
      props.retry
        ? h(
            "button",
            { type: "button", className: "spa-btn", onClick: props.retry },
            "Try again"
          )
        : null,
      h(
        "p",
        { className: "spa-muted spa-small" },
        "The app talks to api.github.com directly; GitHub allows 60 anonymous requests an hour."
      )
    );
  }

  /* ------------------------------------------------------------------ */
  /* Cards                                                               */
  /* ------------------------------------------------------------------ */
  function RepoCard(props) {
    var repo = props.repo;
    var topics = repoTopics(repo);
    return h(
      "article",
      { className: "spa-card spa-repo-card" },
      h(
        "div",
        { className: "spa-card-top" },
        h(
          "span",
          { className: "spa-tag" },
          repo.language || "No language"
        ),
        h("span", { className: "spa-card-stars", title: repo.stargazers_count + " stars" }, "★ " + repo.stargazers_count)
      ),
      h("h3", null, h(Link, { to: "/projects/" + repo.name }, repo.name)),
      h("p", { className: "spa-card-text" }, repoDescription(repo)),
      topics.length
        ? h(
            "ul",
            { className: "spa-tech-list" },
            topics.slice(0, 4).map(function (t) {
              return h("li", { key: t }, t);
            })
          )
        : null,
      h(
        "p",
        { className: "spa-repo-meta" },
        h("span", null, "Forks " + repo.forks_count),
        h("span", null, "Updated " + dateText(repo.updated_at))
      ),
      h(
        Link,
        { className: "spa-card-link", to: "/projects/" + repo.name },
        "Repository details →"
      )
    );
  }

  function MiniRepo(props) {
    var repo = props.repo;
    return h(
      Link,
      { className: "spa-mini-repo", to: "/projects/" + repo.name },
      h("strong", null, repo.name),
      h("span", null, repoDescription(repo)),
      h(
        "span",
        { className: "spa-mini-meta" },
        (repo.language || "No language") + " · ★ " + repo.stargazers_count + " · updated " + dateText(repo.updated_at)
      )
    );
  }

  /* ------------------------------------------------------------------ */
  /* Home                                                                */
  /* ------------------------------------------------------------------ */
  Pages.Home = function Home() {
    var reposState = window.useFetch(REPOS_URL);
    var repos = reposState.data || [];

    return h(
      "div",
      { className: "spa-page" },
      h(
        "section",
        { className: "spa-hero" },
        h(
          "div",
          { className: "spa-hero-copy" },
          h("p", { className: "spa-kicker" }, "Portfolio · Week 14 · GitHub API"),
          h("h1", null, "I build small things, then make them work."),
          h("p", { className: "spa-hero-text" }, P.bio),
          h(
            "div",
            { className: "spa-btn-row" },
            h(Link, { className: "spa-btn spa-btn--primary", to: "/projects" }, "See the projects"),
            h(Link, { className: "spa-btn", to: "/about" }, "About me")
          )
        ),
        h(
          "div",
          { className: "spa-hero-side" },
          h(
            "div",
            { className: "spa-avatar-ring" },
            h("img", {
              src: P.avatar,
              width: "180",
              height: "180",
              alt: "Avatar of " + P.name
            })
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
          h("h2", null, "Featured work"),
          h(Link, { className: "spa-block-link", to: "/projects" }, "All projects →")
        ),
        h(
          "div",
          { className: "spa-card-grid spa-card-grid--three" },
          DATA.featured.map(function (item) {
            return h(
              "article",
              { className: "spa-card spa-featured-card", key: item.title },
              h(
                "div",
                { className: "spa-card-top" },
                h("span", { className: "spa-tag" }, item.tech[0]),
                h("span", { className: "spa-card-year" }, item.year)
              ),
              h("h3", null, item.title),
              h("p", { className: "spa-card-text" }, item.summary),
              h(
                "ul",
                { className: "spa-tech-list" },
                item.tech.map(function (t) {
                  return h("li", { key: t }, t);
                })
              ),
              h(
                "div",
                { className: "spa-card-links" },
                item.links.map(function (l) {
                  return h("a", { key: l.href, href: l.href }, l.label);
                })
              )
            );
          })
        )
      ),
      h(
        "section",
        { className: "spa-block" },
        h(
          "div",
          { className: "spa-block-head" },
          h("h2", null, "Latest on GitHub"),
          h("a", { className: "spa-block-link", href: P.contact.github }, "github.com/absalyut →")
        ),
        reposState.loading
          ? h(Spinner, { label: "Loading the newest repositories…" })
          : null,
        reposState.error
          ? h(ErrorBox, { code: reposState.error, retry: reposState.refetch })
          : null,
        !reposState.loading && !reposState.error
          ? h(
              "div",
              { className: "spa-mini-repo-list" },
              repos.slice(0, 3).map(function (repo) {
                return h(MiniRepo, { key: repo.id, repo: repo });
              })
            )
          : null
      )
    );
  };

  /* ------------------------------------------------------------------ */
  /* About (profile from the GitHub API)                                 */
  /* ------------------------------------------------------------------ */
  Pages.About = function About() {
    var profileState = window.useFetch(API + "/users/" + P.githubUser);
    var api = profileState.data;
    var bio = (api && api.bio) || P.bio;
    var avatar = (api && api.avatar_url) || P.avatar;

    return h(
      "div",
      { className: "spa-page" },
      h("p", { className: "spa-kicker" }, "About"),
      h("h1", null, "A short version of me."),
      h(
        "section",
        { className: "spa-profile-card", "aria-busy": profileState.loading ? "true" : "false" },
        h("img", {
          className: "spa-profile-avatar",
          src: avatar,
          alt: "GitHub avatar of " + P.name,
          width: "120",
          height: "120"
        }),
        h(
          "div",
          { className: "spa-profile-body" },
          h(
            "p",
            { className: "spa-profile-name" },
            (api && api.name) || P.name,
            h("span", null, "@" + P.githubUser)
          ),
          h("p", { className: "spa-profile-bio" }, bio),
          profileState.loading ? h(Spinner, { label: "Loading the GitHub profile…" }) : null,
          profileState.error
            ? h(ErrorBox, { code: profileState.error, retry: profileState.refetch })
            : null,
          api
            ? h(
                "dl",
                { className: "spa-profile-stats" },
                h(
                  "div",
                  null,
                  h("dt", null, "Followers"),
                  h("dd", null, api.followers)
                ),
                h(
                  "div",
                  null,
                  h("dt", null, "Following"),
                  h("dd", null, api.following)
                ),
                h(
                  "div",
                  null,
                  h("dt", null, "Public repos"),
                  h("dd", null, api.public_repos)
                ),
                h(
                  "div",
                  null,
                  h("dt", null, "Joined"),
                  h("dd", null, dateText(api.created_at))
                )
              )
            : null
        )
      ),
      h(
        "div",
        { className: "spa-about-grid" },
        h("img", { className: "spa-about-photo", src: P.avatar, alt: "Avatar of " + P.name }),
        h(
          "div",
          { className: "spa-about-copy" },
          h(
            "p",
            null,
            "I study " +
              P.course.split("·")[0].trim() +
              " and spend the rest of the week turning class exercises into pages I would actually open twice."
          ),
          h("p", { className: "spa-muted" }, P.role + " · ID " + P.id),
          h(
            "p",
            { className: "spa-muted spa-small" },
            "This page calls /users/" + P.githubUser + " and renders the avatar, bio, follower count and public repository count that GitHub returns."
          )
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
  /* Projects (GitHub repositories + language filter)                    */
  /* ------------------------------------------------------------------ */
  Pages.Projects = function Projects() {
    var reposState = window.useFetch(REPOS_URL);
    var repos = reposState.data || [];

    var filterState = React.useState("All");
    var filter = filterState[0];
    var setFilter = filterState[1];

    var queryState = React.useState("");
    var query = queryState[0];
    var setQuery = queryState[1];

    var languages = ["All"];
    repos.forEach(function (r) {
      if (r.language && languages.indexOf(r.language) === -1) languages.push(r.language);
    });

    var shown = repos.filter(function (repo) {
      var byLanguage = filter === "All" || repo.language === filter;
      var haystack = (
        repo.name +
        " " +
        repoDescription(repo) +
        " " +
        repoTopics(repo).join(" ")
      ).toLowerCase();
      var byText = !query.trim() || haystack.indexOf(query.trim().toLowerCase()) !== -1;
      return byLanguage && byText;
    });

    return h(
      "div",
      { className: "spa-page" },
      h("p", { className: "spa-kicker" }, "Projects"),
      h("h1", null, "Real code, straight from GitHub."),
      h(
        "p",
        { className: "spa-hero-text" },
        "The list below is the response from ",
        h("code", null, "api.github.com/users/" + P.githubUser + "/repos"),
        " — name, description, language, stars and the last update. Pick a language, then open a repository for its latest commits."
      ),
      reposState.loading ? h(Spinner, { label: "Loading repositories…" }) : null,
      reposState.error
        ? h(ErrorBox, { code: reposState.error, retry: reposState.refetch })
        : null,
      !reposState.loading && !reposState.error
        ? h(
            "div",
            { className: "spa-projects-filters" },
            h("input", {
              className: "spa-input",
              type: "search",
              value: query,
              placeholder: "Search repositories…",
              "aria-label": "Search repositories",
              onChange: function (e) {
                setQuery(e.target.value);
              }
            }),
            h(
              "div",
              {
                className: "spa-filter-row",
                role: "group",
                "aria-label": "Filter repositories by language"
              },
              languages.map(function (lang) {
                return h(
                  "button",
                  {
                    key: lang,
                    type: "button",
                    className: "spa-chip",
                    "aria-pressed": filter === lang,
                    onClick: function () {
                      setFilter(lang);
                    }
                  },
                  lang
                );
              })
            )
          )
        : null,
      !reposState.loading && !reposState.error
        ? h(
            "p",
            { className: "spa-muted spa-small", role: "status" },
            shown.length + " of " + repos.length + " repositories shown"
          )
        : null,
      !reposState.loading && !reposState.error
        ? shown.length
          ? h(
              "div",
              { className: "spa-card-grid" },
              shown.map(function (repo) {
                return h(RepoCard, { key: repo.id, repo: repo });
              })
            )
          : h(
              "div",
              { className: "spa-empty" },
              h("p", null, "No repository matches that language and search."),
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
        : null,
      h(
        "section",
        { className: "spa-block spa-course-builds" },
        h(
          "div",
          { className: "spa-block-head" },
          h("h2", null, "Course builds"),
          h("p", { className: "spa-muted spa-small" }, "Live pages inside this repository")
        ),
        h(
          "div",
          { className: "spa-card-grid" },
          DATA.courseBuilds.map(function (item) {
            return h(
              "article",
              { className: "spa-card spa-build-card", key: item.title },
              h("h3", null, h("a", { href: item.href }, item.title)),
              h("p", { className: "spa-card-text" }, item.summary),
              h(
                "ul",
                { className: "spa-tech-list" },
                item.tech.map(function (t) {
                  return h("li", { key: t }, t);
                })
              ),
              h("a", { className: "spa-card-link", href: item.href }, "Open page →")
            );
          })
        )
      )
    );
  };

  /* ------------------------------------------------------------------ */
  /* Repository detail (useParams + useFetch + commits)                  */
  /* ------------------------------------------------------------------ */
  Pages.ProjectDetail = function ProjectDetail() {
    var params = useParams();
    var navigate = useNavigate();
    var name = params.name;

    var repoState = window.useFetch(
      name ? API + "/repos/" + P.githubUser + "/" + encodeURIComponent(name) : null
    );
    var commitsState = window.useFetch(
      name
        ? API + "/repos/" + P.githubUser + "/" + encodeURIComponent(name) + "/commits?per_page=3"
        : null
    );

    var repo = repoState.data;

    if (repoState.loading) {
      return h(
        "div",
        { className: "spa-page" },
        h("p", { className: "spa-kicker" }, "Repository"),
        h(Spinner, { label: "Loading " + name + " from GitHub…" })
      );
    }

    if (repoState.error) {
      return h(
        "div",
        { className: "spa-page" },
        h("p", { className: "spa-kicker" }, "Repository"),
        h("h1", null, "That repository is not available."),
        h(ErrorBox, { code: repoState.error, retry: repoState.refetch }),
        h(
          "div",
          { className: "spa-btn-row" },
          h(
            "button",
            { type: "button", className: "spa-btn", onClick: function () { navigate(-1); } },
            "← Back"
          ),
          h(Link, { className: "spa-btn spa-btn--primary", to: "/projects" }, "All repositories")
        )
      );
    }

    var commits = commitsState.data || [];
    var commitsError = commitsState.error;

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
        h(Link, { className: "spa-btn--text", to: "/projects" }, "All repositories")
      ),
      h("p", { className: "spa-kicker" }, "GitHub repository · " + P.githubUser),
      h("h1", null, repo.name),
      h("p", { className: "spa-hero-text" }, repoDescription(repo)),
      repoTopics(repo).length
        ? h(
            "ul",
            { className: "spa-tech-list" },
            repoTopics(repo).map(function (t) {
              return h("li", { key: t }, t);
            })
          )
        : null,
      h(
        "dl",
        { className: "spa-repo-stats" },
        h("div", null, h("dt", null, "Stars"), h("dd", null, "★ " + repo.stargazers_count)),
        h("div", null, h("dt", null, "Forks"), h("dd", null, repo.forks_count)),
        h("div", null, h("dt", null, "Watchers"), h("dd", null, repo.watchers_count)),
        h("div", null, h("dt", null, "Open issues"), h("dd", null, repo.open_issues_count))
      ),
      h(
        "p",
        { className: "spa-repo-meta spa-repo-meta--wide" },
        h("span", null, "Language " + (repo.language || "—")),
        h("span", null, "Branch " + repo.default_branch),
        h("span", null, "Updated " + dateText(repo.updated_at)),
        h("span", null, repo.license && repo.license.name ? repo.license.name : "No licence")
      ),
      h(
        "div",
        { className: "spa-btn-row" },
        h(
          "a",
          { className: "spa-btn spa-btn--primary", href: repo.html_url },
          "Open on GitHub"
        ),
        repo.homepage
          ? h("a", { className: "spa-btn", href: repo.homepage }, "Live demo")
          : null,
        noteFor(repo).homepage
          ? h("a", { className: "spa-btn", href: noteFor(repo).homepage }, "Project page")
          : null
      ),
      h(
        "section",
        { className: "spa-block" },
        h(
          "div",
          { className: "spa-block-head" },
          h("h2", null, "Last 3 commits"),
          h(
            "a",
            { className: "spa-block-link", href: repo.html_url + "/commits" },
            "All commits →"
          )
        ),
        commitsState.loading ? h(Spinner, { label: "Loading the latest commits…" }) : null,
        commitsError
          ? h(
              "p",
              { className: "spa-muted spa-small" },
              commitsError === "HTTP 409"
                ? "This repository has no commits yet."
                : window.useFetchErrorText(commitsError)
            )
          : null,
        !commitsState.loading && !commitsError
          ? h(
              "ul",
              { className: "spa-commit-list" },
              commits.map(function (c) {
                var message = (c.commit && c.commit.message ? c.commit.message : "").split("\n")[0];
                var author =
                  (c.author && c.author.login) ||
                  (c.commit && c.commit.author ? c.commit.author.name : "unknown");
                return h(
                  "li",
                  { key: c.sha },
                  h(
                    "a",
                    { className: "spa-commit-sha", href: c.html_url },
                    c.sha.slice(0, 7)
                  ),
                  h("span", { className: "spa-commit-message" }, message),
                  h(
                    "span",
                    { className: "spa-commit-meta" },
                    author + " · " + dateText(c.commit && c.commit.author ? c.commit.author.date : null)
                  )
                );
              })
            )
          : null
      ),
      h(
        "p",
        { className: "spa-muted spa-small" },
        "Data: /repos/" + P.githubUser + "/" + name + " and /commits?per_page=3"
      )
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
      else if (form.message.trim().length < 10)
        found.message = "A little more detail helps — at least 10 characters.";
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
        "A controlled React form with the same validation as Week 13. GitHub Pages has no server, so a valid submit writes the message to the browser console instead of sending it."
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
            "The Projects and About pages call the GitHub API directly; the form itself never leaves the browser."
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
