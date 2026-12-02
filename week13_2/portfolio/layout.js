/* Shared layout for the portfolio SPA: brand, NavLink menu, Outlet, footer.
   Rendered once for every route; only the Outlet changes. */
(function () {
  "use strict";

  if (!window.React || !window.ReactRouterDOM) return;

  var h = React.createElement;
  var RR = window.ReactRouterDOM;
  var NavLink = RR.NavLink;
  var Link = RR.Link;
  var Outlet = RR.Outlet;
  var useLocation = RR.useLocation;

  var P = window.PORTFOLIO_DATA.profile;

  var NAV = [
    { to: "/", label: "Home", end: true },
    { to: "/about", label: "About" },
    { to: "/projects", label: "Projects" },
    { to: "/contact", label: "Contact" }
  ];

  var TITLES = {
    "/": "Home",
    "/about": "About",
    "/projects": "Projects",
    "/contact": "Contact"
  };

  function Layout() {
    var location = useLocation();

    React.useEffect(function () {
      window.scrollTo(0, 0);
      var base = TITLES[location.pathname] || "Project";
      document.title = base + " · " + P.name + " · Portfolio";
    }, [location.pathname]);

    return h(
      "div",
      { className: "spa-shell" },
      h("a", { className: "skip-link", href: "#main" }, "Skip to main content"),
      h(
        "header",
        { className: "spa-header" },
        h(
          "div",
          { className: "spa-header-inner" },
          h(
            Link,
            { className: "spa-brand", to: "/" },
            h("span", { className: "spa-brand-mark", "aria-hidden": "true" }, "XE"),
            h(
              "span",
              { className: "spa-brand-text" },
              h("strong", null, P.name),
              h("span", null, "Portfolio · React Router SPA")
            )
          ),
          h(
            "nav",
            { className: "spa-nav", "aria-label": "Main" },
            NAV.map(function (item) {
              return h(
                NavLink,
                {
                  key: item.to,
                  to: item.to,
                  end: item.end,
                  className: function (state) {
                    return state.isActive ? "spa-nav-link is-active" : "spa-nav-link";
                  }
                },
                item.label
              );
            })
          )
        )
      ),
      h("main", { id: "main", className: "spa-main" }, h(Outlet)),
      h(
        "footer",
        { className: "spa-footer" },
        h(
          "div",
          { className: "spa-footer-inner" },
          h(
            "p",
            null,
            P.name + " · Student ID " + P.id + " · " + P.course
          ),
          h(
            "p",
            { className: "spa-footer-note" },
            "Built with React 18 and React Router 6 — one layout, five routes, no page reloads."
          ),
          h(
            "p",
            { className: "spa-footer-links" },
            h("a", { href: "../../index.html" }, "All weeks"),
            h("a", { href: "../../portfolio/" }, "Static portfolio"),
            h("a", { href: P.contact.github }, "GitHub")
          )
        )
      )
    );
  }

  window.Layout = Layout;
})();
