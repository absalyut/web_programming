/* useFetch — one hook for every GitHub API call in the portfolio.
   It models the three states from the Week 14 study guide (loading, error,
   data), checks res.ok, cancels stale requests with AbortController, and keeps
   a five-minute in-memory cache so moving between pages does not burn through
   GitHub's 60 requests per hour limit for anonymous visitors. */
(function () {
  "use strict";

  var CACHE_TTL = 5 * 60 * 1000;
  var cache = new Map();

  function readCache(url) {
    var hit = cache.get(url);
    if (!hit) return null;
    if (Date.now() - hit.time > CACHE_TTL) {
      cache.delete(url);
      return null;
    }
    return hit.data;
  }

  function useFetch(url) {
    var cached = url ? readCache(url) : null;

    var statePair = React.useState(function () {
      return cached
        ? { data: cached, loading: false, error: null }
        : { data: null, loading: Boolean(url), error: null };
    });
    var state = statePair[0];
    var setState = statePair[1];

    var attemptPair = React.useState(0);
    var attempt = attemptPair[0];
    var setAttempt = attemptPair[1];

    React.useEffect(
      function () {
        if (!url) return;

        var alreadyCached = readCache(url);
        if (alreadyCached && attempt === 0) {
          setState({ data: alreadyCached, loading: false, error: null });
          return;
        }

        var controller = new AbortController();
        var alive = true;
        setState({ data: null, loading: true, error: null });

        (async function () {
          try {
            var res = await fetch(url, {
              signal: controller.signal,
              headers: { Accept: "application/vnd.github+json" }
            });

            if (res.status === 404) throw new Error("not-found");
            if (res.status === 403 || res.status === 429) throw new Error("rate-limit");
            if (!res.ok) throw new Error("HTTP " + res.status);

            var data = await res.json();
            cache.set(url, { time: Date.now(), data: data });
            if (alive) setState({ data: data, loading: false, error: null });
          } catch (err) {
            if (err.name === "AbortError") return;
            if (!alive) return;
            setState({
              data: null,
              loading: false,
              error: err.message || "network"
            });
          }
        })();

        return function () {
          alive = false;
          controller.abort();
        };
      },
      [url, attempt]
    );

    return {
      data: state.data,
      loading: state.loading,
      error: state.error,
      refetch: function () {
        if (url) cache.delete(url);
        setAttempt(function (n) {
          return n + 1;
        });
      }
    };
  }

  window.useFetch = useFetch;
  window.useFetchErrorText = function (code) {
    if (code === "not-found") return "GitHub could not find that resource (404).";
    if (code === "rate-limit")
      return "GitHub's anonymous request limit is used up. Wait a few minutes, then try again.";
    if (code === "network") return "Network problem — check the connection and retry.";
    return "The request failed (" + code + ").";
  };
})();
