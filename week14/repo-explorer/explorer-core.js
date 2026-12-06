/* GitHub Repository Explorer — the Week 14 practice challenge (video lecture,
   page 13). A username input fetches the 10 most recently updated public
   repositories, shows a spinner and friendly errors, and each card opens the
   repository on GitHub. The bonus language dropdown filters the result.
   The component is shared by the standalone app and the lesson-page demo. */
(function () {
  "use strict";

  if (!window.React) return;

  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var API = "https://api.github.com";

  function updatedText(iso) {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function RepoExplorer(props) {
    var initial = (props && props.initialUser) || "absalyut";

    var inputState = useState(initial);
    var input = inputState[0];
    var setInput = inputState[1];

    var queryState = useState({ name: initial });
    var query = queryState[0];
    var setQuery = queryState[1];

    var resultState = useState({ status: "idle", repos: [], name: "" });
    var result = resultState[0];
    var setResult = resultState[1];

    var languageState = useState("All");
    var language = languageState[0];
    var setLanguage = languageState[1];

    useEffect(
      function () {
        if (!query || !query.name) return;

        var controller = new AbortController();
        setResult({ status: "loading", repos: [], name: query.name });
        setLanguage("All");

        (async function () {
          try {
            var res = await fetch(
              API +
                "/users/" +
                encodeURIComponent(query.name) +
                "/repos?per_page=10&sort=updated",
              { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }
            );

            if (res.status === 404) {
              setResult({
                status: "error",
                repos: [],
                name: query.name,
                message:
                  "There is no GitHub user called “" + query.name + "” (404). Check the spelling."
              });
              return;
            }

            if (res.status === 403 || res.status === 429) {
              setResult({
                status: "error",
                repos: [],
                name: query.name,
                message:
                  "GitHub's anonymous request limit has been reached. Wait a few minutes, then try again."
              });
              return;
            }

            if (!res.ok) {
              setResult({
                status: "error",
                repos: [],
                name: query.name,
                message: "The request failed with HTTP " + res.status + "."
              });
              return;
            }

            var repos = await res.json();
            setResult({ status: "ready", repos: repos, name: query.name });
          } catch (err) {
            if (err.name === "AbortError") return; // a newer search cancelled this one
            setResult({
              status: "error",
              repos: [],
              name: query.name,
              message: "Network problem — check the connection and try again."
            });
          }
        })();

        return function () {
          controller.abort();
        };
      },
      [query]
    );

    function submit(e) {
      e.preventDefault();
      var name = input.trim().replace(/^@/, "");
      if (!name) {
        setResult({
          status: "error",
          repos: [],
          name: "",
          message: "Type a GitHub username first."
        });
        return;
      }
      setQuery({ name: name }); // a fresh object, so the same name can be retried
    }

    var repos = result.repos || [];
    var languages = [];
    repos.forEach(function (r) {
      if (r.language && languages.indexOf(r.language) === -1) languages.push(r.language);
    });
    languages.sort();

    var shown = repos.filter(function (r) {
      return language === "All" || r.language === language;
    });

    return h(
      "div",
      { className: "re-app" },
      h(
        "form",
        { className: "re-form", onSubmit: submit },
        h("label", { className: "re-label", htmlFor: "re-user" }, "GitHub username"),
        h(
          "div",
          { className: "re-form-row" },
          h("input", {
            id: "re-user",
            className: "re-input",
            type: "text",
            value: input,
            onChange: function (e) {
              setInput(e.target.value);
            },
            placeholder: "e.g. absalyut",
            autoComplete: "off",
            spellCheck: "false"
          }),
          h("button", { className: "re-btn", type: "submit" }, "Search")
        )
      ),
      h(
        "p",
        { className: "re-hint" },
        "Try ",
        h(
          "button",
          {
            type: "button",
            className: "re-hint-btn",
            onClick: function () {
              setInput("absalyut");
              setQuery({ name: "absalyut" });
            }
          },
          "absalyut"
        ),
        ", ",
        h(
          "button",
          {
            type: "button",
            className: "re-hint-btn",
            onClick: function () {
              setInput("octocat");
              setQuery({ name: "octocat" });
            }
          },
          "octocat"
        ),
        " or your own username."
      ),
      h(
        "div",
        { className: "re-live", "aria-live": "polite" },
        result.status === "loading"
          ? h(
              "p",
              { className: "re-loading" },
              h("span", { className: "re-spinner", "aria-hidden": "true" }),
              "Loading repositories for @" + result.name + "…"
            )
          : null,
        result.status === "error"
          ? h("p", { className: "re-error", role: "alert" }, result.message)
          : null,
        result.status === "ready" && repos.length === 0
          ? h("p", { className: "re-empty" }, "@" + result.name + " has no public repositories.")
          : null
      ),
      result.status === "ready" && repos.length > 0
        ? h(
            "div",
            { className: "re-toolbar" },
            h(
              "p",
              { className: "re-count" },
              "@" + result.name + " · " + repos.length + " most recently updated"
            ),
            h(
              "div",
              { className: "re-filter" },
              h("label", { htmlFor: "re-language" }, "Language"),
              h(
                "select",
                {
                  id: "re-language",
                  value: language,
                  onChange: function (e) {
                    setLanguage(e.target.value);
                  }
                },
                h("option", { value: "All" }, "All languages"),
                languages.map(function (l) {
                  return h("option", { key: l, value: l }, l);
                })
              )
            )
          )
        : null,
      result.status === "ready" && repos.length > 0
        ? h(
            "p",
            { className: "re-showing", role: "status" },
            "Showing " + shown.length + " of " + repos.length + " repositories"
          )
        : null,
      result.status === "ready" && repos.length > 0
        ? h(
            "ul",
            { className: "re-grid" },
            shown.map(function (repo) {
              return h(
                "li",
                { key: repo.id },
                h(
                  "a",
                  {
                    className: "re-card",
                    href: repo.html_url,
                    target: "_blank",
                    rel: "noopener noreferrer"
                  },
                  h(
                    "div",
                    { className: "re-card-top" },
                    h("span", { className: "re-lang" }, repo.language || "No language"),
                    h(
                      "span",
                      { className: "re-stars", title: repo.stargazers_count + " stars" },
                      "⭐ " + repo.stargazers_count
                    )
                  ),
                  h("h3", null, repo.name),
                  h("p", { className: "re-desc" }, repo.description || "No description."),
                  h(
                    "p",
                    { className: "re-meta" },
                    h("span", null, "Updated " + updatedText(repo.updated_at)),
                    h("span", { className: "re-open" }, "Open on GitHub ↗")
                  )
                )
              );
            })
          )
        : null,
      result.status === "ready" && repos.length > 0 && shown.length === 0
        ? h(
            "p",
            { className: "re-empty" },
            "No repository uses that language. ",
            h(
              "button",
              {
                type: "button",
                className: "re-hint-btn",
                onClick: function () {
                  setLanguage("All");
                }
              },
              "Show all languages"
            )
          )
        : null
    );
  }

  window.RepoExplorer = RepoExplorer;
})();
