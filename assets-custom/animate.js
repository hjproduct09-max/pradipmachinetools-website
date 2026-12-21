(function () {
    "use strict";

    var SECTION_SELECTOR = "main > *";
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var observer = null;
    function getObserver() {
          if (observer) return observer;
          observer = new IntersectionObserver(
                  function (entries) {
                            entries.forEach(function (entry) {
                                        if (entry.isIntersecting) {
                                                      entry.target.classList.add("is-visible");
                                                      observer.unobserve(entry.target);
                                        }
                            });
                  },
            { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
                );
          return observer;
    }

    function markAndObserve(root) {
          if (reduceMotion) return;
          var nodes = (root || document).querySelectorAll(SECTION_SELECTOR);
          nodes.forEach(function (el) {
                  if (el.hasAttribute("data-reveal")) return;
                  var rect = el.getBoundingClientRect();
                  if (rect.width === 0 && rect.height === 0) return;
                  el.setAttribute("data-reveal", "");
                  if (rect.top < window.innerHeight && rect.bottom > 0) {
                            el.classList.add("is-visible");
                            return;
                  }
                  getObserver().observe(el);
          });
    }

    function init() {
          markAndObserve(document);
          var root = document.querySelector("main") || document.body;
          var mo = new MutationObserver(function () {
                  markAndObserve(document);
          });
          mo.observe(root.parentNode || document.body, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", init);
    } else {
          init();
    }
})();
