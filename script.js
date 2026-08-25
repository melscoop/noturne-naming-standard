/* ============================================================
   The Nocturne Naming Standard — NNS 0.1, First Blood
   Minimal vanilla JavaScript. No dependencies, no build step.
   The page is fully readable and usable without this file.
   ============================================================ */

(function () {
    "use strict";

    /**
     * Split a phrase into lowercase component words.
     * Anything that is not a letter or digit is treated as a boundary,
     * and existing capital letters are treated as boundaries too, so
     * "childrenOfTheNight" and "children of the night" agree.
     */
    function words(phrase) {
        return String(phrase)
            .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
            .split(/[^A-Za-z0-9]+/)
            .filter(Boolean)
            .map(function (word) { return word.toLowerCase(); });
    }

    function capitalize(word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
    }

    var FORMATTERS = {
        impaler: function (w) { return w.join("-"); },
        snake:   function (w) { return w.join("_"); },
        batwing: function (w) {
            return w.map(function (word, i) { return i === 0 ? word : capitalize(word); }).join("");
        },
        count:   function (w) { return w.map(capitalize).join(""); },
        coffin:  function (w) { return w.join("_").toUpperCase(); },
        blood:   function (w) { return w.join("."); },
        bite:    function (w) { return w.join(":"); },
        stake:   function (w) { return w.join("/"); },
        ancient: function (w) { return w.join(""); },
        elder:   function (w) { return w.join("").toUpperCase(); }
    };

    var FALLBACK = "children of the night";

    var input = document.getElementById("phrase-input");
    var cards = Array.prototype.slice.call(
        document.querySelectorAll("#comparison-grid .card")
    );

    /* ---------------------------------------------------------- Converter */

    function render(phrase) {
        var parts = words(phrase);
        if (parts.length === 0) {
            parts = words(FALLBACK);
        }

        cards.forEach(function (card) {
            var format = FORMATTERS[card.getAttribute("data-case")];
            var target = card.querySelector("[data-example]");
            if (format && target) {
                target.textContent = format(parts);
            }
        });
    }

    if (input && cards.length > 0) {
        input.addEventListener("input", function () {
            render(input.value);
        });
        render(input.value);
    }

    /* -------------------------------------------------------- Copy buttons */

    if (navigator.clipboard && window.isSecureContext) {
        cards.forEach(function (card) {
            var example = card.querySelector("[data-example]");
            var term = card.querySelector(".card-term");
            if (!example) { return; }

            var button = document.createElement("button");
            button.type = "button";
            button.className = "copy-button";
            button.textContent = "Copy";
            button.setAttribute(
                "aria-label",
                "Copy " + (term ? term.textContent.trim() + " " : "") + "example to clipboard"
            );

            var resetTimer;

            button.addEventListener("click", function () {
                navigator.clipboard.writeText(example.textContent).then(function () {
                    button.textContent = "Copied";
                    button.setAttribute("data-copied", "true");
                    window.clearTimeout(resetTimer);
                    resetTimer = window.setTimeout(function () {
                        button.textContent = "Copy";
                        button.removeAttribute("data-copied");
                    }, 1600);
                }).catch(function () {
                    button.textContent = "Failed";
                    window.setTimeout(function () { button.textContent = "Copy"; }, 1600);
                });
            });

            card.appendChild(button);
        });
    }

    /* ------------------------------------------------ Current-section state */

    var navLinks = Array.prototype.slice.call(
        document.querySelectorAll(".nav-list a[href^='#']")
    );

    if (navLinks.length > 0 && "IntersectionObserver" in window) {
        var byId = {};
        navLinks.forEach(function (link) {
            byId[link.getAttribute("href").slice(1)] = link;
        });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var link = byId[entry.target.id];
                if (!link) { return; }
                if (entry.isIntersecting) {
                    navLinks.forEach(function (other) {
                        other.removeAttribute("aria-current");
                    });
                    link.setAttribute("aria-current", "true");
                }
            });
        }, { rootMargin: "-45% 0px -50% 0px" });

        Object.keys(byId).forEach(function (id) {
            var section = document.getElementById(id);
            if (section) { observer.observe(section); }
        });
    }
}());
