/* Standalone shell for the GitHub Repository Explorer. */
(function () {
  "use strict";

  if (!window.React || !window.ReactDOM || !window.RepoExplorer) return;

  var h = React.createElement;

  function Page() {
    return h(
      "div",
      { className: "re-shell" },
      h(
        "header",
        { className: "re-header" },
        h(
          "div",
          { className: "re-header-inner" },
          h(
            "a",
            { className: "re-brand", href: "../../index.html" },
            h("span", { className: "re-brand-mark", "aria-hidden": "true" }, "GH"),
            h(
              "span",
              { className: "re-brand-text" },
              h("strong", null, "GitHub Repository Explorer"),
              h("span", null, "Week 14 · Practice challenge")
            )
          ),
          h(
            "nav",
            { className: "re-nav", "aria-label": "App navigation" },
            h("a", { href: "../task1.html" }, "Week 14 lesson"),
            h("a", { href: "../../index.html" }, "All weeks"),
            h(
              "a",
              { href: "https://github.com/absalyut/web_programming", target: "_blank", rel: "noopener" },
              "GitHub"
            )
          )
        )
      ),
      h(
        "main",
        { className: "re-main", id: "main" },
        h("p", { className: "re-kicker" }, "Video lecture · page 13 · 30%"),
        h("h1", null, "GitHub Repository Explorer"),
        h(
          "p",
          { className: "re-lead" },
          "Type a GitHub username and the app fetches that person's ten most recently updated " +
            "public repositories: a loading spinner, real repository cards, a clear message for an " +
            "unknown user, and a language filter as the bonus."
        ),
        h(window.RepoExplorer, { initialUser: "absalyut" })
      ),
      h(
        "footer",
        { className: "re-footer" },
        h("p", null, "Xasanov Elbek · 202537363 · Web Programming"),
        h(
          "p",
          null,
          "React 18 · GitHub REST API · ",
          h("a", { href: "../task1.html" }, "Back to the Week 14 lesson")
        )
      )
    );
  }

  var root = document.getElementById("root");
  if (root) {
    ReactDOM.createRoot(root).render(h(Page));
  }
})();
