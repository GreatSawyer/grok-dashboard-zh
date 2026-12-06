/**
 * Runs in the page's main world so client-side navigations are visible.
 * Content scripts cannot see the page's own history.pushState otherwise.
 * grok.com is a SPA: /dashboard and /dashboard/* must activate, other routes deactivate.
 */
(function () {
  if (window.__grokZhPageHook) return;
  window.__grokZhPageHook = true;

  const SOURCE = "grok-dashboard-zh";

  function publish() {
    const root = document.documentElement;
    if (root) root.dataset.grokZhHref = location.href;
  }

  function fire() {
    publish();
    try {
      document.dispatchEvent(new CustomEvent("grok-zh-navigate"));
    } catch (err) {
      /* ignore */
    }
    try {
      window.postMessage({ source: SOURCE, type: "navigation", href: location.href }, window.location.origin);
    } catch (err) {
      /* ignore */
    }
  }

  publish();
  document.addEventListener("DOMContentLoaded", publish);

  function wrap(name) {
    const original = history[name];
    if (typeof original !== "function") return;
    history[name] = function () {
      const result = original.apply(this, arguments);
      fire();
      return result;
    };
  }

  wrap("pushState");
  wrap("replaceState");
  window.addEventListener("popstate", fire);
  window.addEventListener("hashchange", fire);
})();
