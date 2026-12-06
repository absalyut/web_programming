/* Week 14 lesson demos: the GitHub Repository Explorer plus the four study-guide
   exercises. Each demo is a real React component mounted into its card. */
(function () {
  "use strict";

  if (!window.React || !window.ReactDOM) return;

  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;

  function mount(name, Component) {
    var node = document.querySelector('[data-demo="' + name + '"]');
    if (!node) return;
    ReactDOM.createRoot(node).render(h(Component));
  }

  function DemoNote(props) {
    return h("p", { className: "demo-note" }, props.children);
  }

  /* ------------------------------------------------------------------ */
  /* Exercise 1 — async work inside an effect                            */
  /* ------------------------------------------------------------------ */
  function Clock(props) {
    var log = props.log;
    var statusPair = useState("waiting…");
    var status = statusPair[0];
    var setStatus = statusPair[1];

    useEffect(
      function () {
        var controller = new AbortController();
        log("effect started");

        (async function () {
          try {
            await fetch("https://jsonplaceholder.typicode.com/posts/1", {
              signal: controller.signal
            });
            setStatus("loaded");
            log("request finished");
          } catch (err) {
            if (err.name === "AbortError") {
              log("request aborted by the cleanup");
            } else {
              setStatus("network problem");
              log("network error");
            }
          }
        })();

        return function () {
          controller.abort();
          log("cleanup ran");
        };
      },
      [log]
    );

    return h("p", { className: "demo-status" }, "Component on screen: ", h("strong", null, status));
  }

  function EffectAsyncDemo() {
    var shownPair = useState(false);
    var shown = shownPair[0];
    var setShown = shownPair[1];

    var linesPair = useState([]);
    var lines = linesPair[0];
    var setLines = linesPair[1];

    var logPair = useState(function () {
      return function (text) {
        setLines(function (prev) {
          return prev.concat(text).slice(-6);
        });
      };
    });
    var log = logPair[0];

    return h(
      "div",
      { className: "demo-inner" },
      h(
        "div",
        { className: "btn-row" },
        h(
          "button",
          {
            type: "button",
            className: "btn btn-primary",
            onClick: function () {
              setShown(function (s) {
                return !s;
              });
            }
          },
          shown ? "Remove the component" : "Mount the component"
        ),
        h(
          "button",
          {
            type: "button",
            className: "btn-text",
            onClick: function () {
              setLines([]);
            }
          },
          "Clear log"
        )
      ),
      shown ? h(Clock, { log: log }) : null,
      h(
        "pre",
        { className: "demo-log", "aria-live": "polite" },
        lines.length
          ? lines.join("\n")
          : "Mount it, then remove it, and watch the order of the effect and the cleanup."
      )
    );
  }

  /* ------------------------------------------------------------------ */
  /* Exercise 2 — fetch post #1 on mount                                 */
  /* ------------------------------------------------------------------ */
  function PostDetail(props) {
    var postPair = useState(null);
    var post = postPair[0];
    var setPost = postPair[1];

    var loadingPair = useState(true);
    var loading = loadingPair[0];
    var setLoading = loadingPair[1];

    var errorPair = useState(null);
    var error = errorPair[0];
    var setError = errorPair[1];

    useEffect(
      function () {
        var controller = new AbortController();

        (async function () {
          try {
            var res = await fetch("https://jsonplaceholder.typicode.com/posts/" + props.id, {
              signal: controller.signal
            });
            if (!res.ok) throw new Error("HTTP " + res.status); // fetch does not throw on 404
            setPost(await res.json());
          } catch (err) {
            if (err.name !== "AbortError") setError(err.message);
          } finally {
            if (!controller.signal.aborted) setLoading(false);
          }
        })();

        return function () {
          controller.abort();
        };
      },
      [props.id]
    );

    if (loading) return h("p", { className: "demo-status" }, "Loading…");
    if (error) return h("p", { className: "demo-error" }, "Error: " + error);
    return h("h4", { className: "demo-post-title" }, post.title);
  }

  function PostDetailDemo() {
    var idPair = useState(1);
    var id = idPair[0];
    var setId = idPair[1];

    var options = [
      { id: 1, label: "Post 1" },
      { id: 2, label: "Post 2" },
      { id: 9999, label: "A missing post" }
    ];

    return h(
      "div",
      { className: "demo-inner" },
      h(
        "div",
        { className: "btn-row", role: "group", "aria-label": "Choose a post" },
        options.map(function (o) {
          return h(
            "button",
            {
              key: o.id,
              type: "button",
              className: o.id === id ? "btn btn-primary" : "btn",
              "aria-pressed": o.id === id,
              onClick: function () {
                setId(o.id);
              }
            },
            o.label
          );
        })
      ),
      h(
        "div",
        { "aria-live": "polite" },
        h(PostDetail, { key: id, id: id })
      )
    );
  }

  /* ------------------------------------------------------------------ */
  /* Exercise 3 — response.json() vs JSON.parse                          */
  /* ------------------------------------------------------------------ */
  function ParseVsJsonDemo() {
    var outputPair = useState("Press a button to compare the two routes.");
    var output = outputPair[0];
    var setOutput = outputPair[1];

    var url = "https://jsonplaceholder.typicode.com/users/1";

    async function withResponseJson() {
      setOutput("Loading…");
      try {
        var res = await fetch(url);
        var pending = res.json(); // a Promise: the body is still being read
        var user = await pending;
        setOutput(
          "res.json() returned a Promise: " +
            (pending instanceof Promise) +
            "\nafter await: " +
            user.name +
            " (" +
            user.email +
            ")"
        );
      } catch (err) {
        setOutput("Error: " + err.message);
      }
    }

    async function withJsonParse() {
      setOutput("Loading…");
      try {
        var res = await fetch(url);
        var text = await res.text(); // a string, already in memory
        var user = JSON.parse(text); // synchronous, no await
        setOutput(
          "typeof text: " +
            typeof text +
            " (" +
            text.length +
            " characters)\nJSON.parse(text) gives at once: " +
            user.name +
            " (" +
            user.email +
            ")"
        );
      } catch (err) {
        setOutput("Error: " + err.message);
      }
    }

    return h(
      "div",
      { className: "demo-inner" },
      h(
        "div",
        { className: "btn-row" },
        h(
          "button",
          { type: "button", className: "btn", onClick: withResponseJson },
          "await res.json()"
        ),
        h(
          "button",
          { type: "button", className: "btn", onClick: withJsonParse },
          "JSON.parse(await res.text())"
        )
      ),
      h("pre", { className: "demo-log", "aria-live": "polite" }, output)
    );
  }

  /* ------------------------------------------------------------------ */
  /* Exercise 4 — status code and content type                           */
  /* ------------------------------------------------------------------ */
  function StatusCheckDemo() {
    var outputPair = useState("Pick a request.");
    var output = outputPair[0];
    var setOutput = outputPair[1];

    var targets = [
      { label: "A post (JSON)", url: "https://jsonplaceholder.typicode.com/posts/1" },
      { label: "A missing post", url: "https://jsonplaceholder.typicode.com/posts/9999" },
      { label: "A web page (HTML)", url: "https://jsonplaceholder.typicode.com/" }
    ];

    async function check(url) {
      setOutput("Loading…");
      try {
        var res = await fetch(url);
        var type = res.headers.get("content-type") || "unknown";
        var lines = [
          "status: " + res.status,
          "ok: " + res.ok,
          "content-type: " + type
        ];

        if (!res.ok) {
          lines.push("→ an error status: do not use the body as data");
        } else if (type.indexOf("application/json") === -1) {
          lines.push("→ not JSON: res.json() would fail");
        } else {
          var data = await res.json();
          lines.push('→ safe to parse: "' + data.title + '"');
        }
        setOutput(lines.join("\n"));
      } catch (err) {
        setOutput("Request failed: " + err.message);
      }
    }

    return h(
      "div",
      { className: "demo-inner" },
      h(
        "div",
        { className: "btn-row" },
        targets.map(function (t) {
          return h(
            "button",
            { key: t.url, type: "button", className: "btn", onClick: function () { check(t.url); } },
            t.label
          );
        })
      ),
      h("pre", { className: "demo-log", "aria-live": "polite" }, output)
    );
  }

  /* ------------------------------------------------------------------ */
  /* Mount                                                               */
  /* ------------------------------------------------------------------ */
  if (window.RepoExplorer) {
    mount("explorer", function () {
      return h(window.RepoExplorer, { initialUser: "absalyut" });
    });
  }
  mount("ex1-async", EffectAsyncDemo);
  mount("ex2-post", PostDetailDemo);
  mount("ex3-parse", ParseVsJsonDemo);
  mount("ex4-status", StatusCheckDemo);
})();
