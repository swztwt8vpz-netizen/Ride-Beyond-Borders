/* ============================================================
   Route map + checkpoint gallery.
   Single source of truth: the CHECKPOINTS array below.
   Coordinates are SVG units in the stylised Europe map
   (viewBox 0 0 1000 780). Distances/elevation stay null
   until the final GPX route is fixed — they render as "TBA".
   ============================================================ */

(function () {
  "use strict";

  var CHECKPOINTS = [
    {
      num: "01",
      name: "Münster",
      subtitle: "The Start — Schlossplatz",
      country: "Germany",
      x: 640,
      y: 250,
      labelPos: "right",
      start: true,
      image: "assets/checkpoints/cp-01.svg",
      text:
        "The journey begins on Münster's Schlossplatz. The route leads west out of Westphalia — and will one day return to close the circle where the Peace of Westphalia was signed."
    },
    {
      num: "02",
      name: "Brüssel",
      subtitle: "Heart of Europe",
      country: "Belgium",
      x: 545,
      y: 300,
      labelPos: "left",
      image: "assets/checkpoints/cp-02.svg",
      text:
        "Home to the institutions of the European Union. Riders roll through the quarter where European decisions are made — a reminder that crossing this continent together is itself a political achievement."
    },
    {
      num: "03",
      name: "Schengen",
      subtitle: "Where Borders Opened",
      country: "Luxembourg",
      x: 585,
      y: 395,
      labelPos: "right",
      image: "assets/checkpoints/cp-03.svg",
      text:
        "A small wine village on the Moselle where the Schengen Agreement was signed in 1985 — the moment internal border controls across much of Europe began to disappear. For a self-supported rider, this is the ride's quiet heart."
    },
    {
      num: "04",
      name: "Verdun",
      subtitle: "Memory of the Great War",
      country: "France",
      x: 540,
      y: 440,
      labelPos: "left",
      image: "assets/checkpoints/cp-04.svg",
      text:
        "Site of the 1916 battle that became a symbol of Franco-German reconciliation. The memorial landscape around Verdun asks riders to slow down for a moment and remember why an open Europe matters."
    },
    {
      num: "05",
      name: "Straßburg",
      subtitle: "Seat of the Parliament",
      country: "France",
      x: 615,
      y: 460,
      labelPos: "right",
      image: "assets/checkpoints/cp-05.svg",
      text:
        "Strasbourg hosts the European Parliament — built in a city that changed hands four times in less than a century, and became a capital of reconciliation instead."
    },
    {
      num: "06",
      name: "Völklinger Hütte",
      subtitle: "Iron & Industry",
      country: "Germany",
      x: 575,
      y: 425,
      labelPos: "left",
      image: "assets/checkpoints/cp-06.svg",
      text:
        "A UNESCO World Heritage ironworks in the Saarland, monument to the coal and steel industry on which the first European community was founded in 1951."
    },
    {
      num: "07",
      name: "Münster",
      subtitle: "The Finish — Historisches Rathaus",
      country: "Germany",
      x: 640,
      y: 250,
      labelPos: "right",
      finish: true,
      image: "assets/checkpoints/cp-07.svg",
      text:
        "The route closes at the Historic Town Hall of Münster, where the Peace of Westphalia ended the Thirty Years' War in 1648. Beyond Borders. United by the Journey."
    }
  ];

  var SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    for (var key in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, key)) {
        node.setAttribute(key, attrs[key]);
      }
    }
    return node;
  }

  /* ---------- Interactive map ---------- */

  var map = document.querySelector("#route-map-svg");
  var panel = document.querySelector("#route-panel");

  function panelTemplate(cp) {
    var dist = cp.distanceKm ? cp.distanceKm + " km" : "TBA";
    var elev = cp.elevationM ? cp.elevationM.toLocaleString("en-US") + " m" : "TBA";
    return (
      '<p class="map-panel__num">Checkpoint ' + cp.num + (cp.start ? " · Start" : "") + (cp.finish ? " · Finish" : "") + "</p>" +
      '<h3 class="map-panel__title">' + cp.name + "</h3>" +
      '<p class="map-panel__subtitle">' + cp.subtitle + "</p>" +
      "<p>" + cp.text + "</p>" +
      '<dl class="map-panel__stats">' +
      "<div><dt>Country</dt><dd>" + cp.country + "</dd></div>" +
      "<div><dt>Distance</dt><dd>" + dist + "</dd></div>" +
      "<div><dt>Elevation</dt><dd>" + elev + "</dd></div>" +
      "</dl>"
    );
  }

  function activate(cp, marker) {
    if (!panel) return;
    panel.innerHTML = panelTemplate(cp);
    map.querySelectorAll(".checkpoint").forEach(function (node) {
      var isActive = node === marker;
      node.classList.toggle("is-active", isActive);
      node.setAttribute("aria-pressed", String(isActive));
    });
  }

  if (map) {
    var markerLayer = map.querySelector("#route-markers");
    var start = CHECKPOINTS[0];

    var polylinePoints = CHECKPOINTS.map(function (cp) {
      return cp.x + "," + cp.y;
    }).join(" ");

    if (markerLayer) {
      var route = el("polyline", {
        class: "route-line",
        points: polylinePoints
      });
      markerLayer.appendChild(route);

      CHECKPOINTS.forEach(function (cp) {
        var g = el("g", {
          class: "checkpoint",
          tabindex: "0",
          role: "button",
          "aria-pressed": "false",
          "aria-label": "Checkpoint " + cp.num + " " + cp.name + " — " + cp.subtitle
        });

        g.appendChild(el("circle", { class: "hit", cx: cp.x, cy: cp.y, r: 20 }));

        g.appendChild(
          el("circle", { class: "dot", cx: cp.x, cy: cp.y, r: cp.start || cp.finish ? 8 : 6 })
        );

        var text = el("text", {
          x: cp.labelPos === "left" ? cp.x - 16 : cp.x + 16,
          y: cp.y + 5,
          "text-anchor": cp.labelPos === "left" ? "end" : "start"
        });
        text.textContent = cp.name;
        g.appendChild(text);

        g.addEventListener("click", function () {
          activate(cp, g);
        });

        g.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activate(cp, g);
          }
        });

        markerLayer.appendChild(g);
      });

      var firstMarker = markerLayer.querySelector(".checkpoint");
      if (firstMarker) {
        activate(start, firstMarker);
      }
    }
  }

  /* ---------- Checkpoint gallery ---------- */

  var gallery = document.querySelector("#checkpoint-gallery");

  if (gallery) {
    CHECKPOINTS.forEach(function (cp) {
      var card = document.createElement("article");
      card.className = "cp-card reveal";

      var flag = cp.start ? "Start" : cp.finish ? "Finish" : "";
      var numLabel = flag ? cp.num + " / " + cp.name + " — " + flag : cp.num + " / " + cp.name;

      card.innerHTML =
        '<img class="cp-card__img" src="' + cp.image + '" alt="Placeholder photograph for ' + cp.name + ' — replace with real photography" loading="lazy">' +
        '<div class="cp-card__scrim" aria-hidden="true"></div>' +
        '<div class="cp-card__body">' +
        '<p class="cp-card__num">' + numLabel + "</p>" +
        '<h3>' + cp.name + "</h3>" +
        '<p class="cp-card__subtitle">' + cp.subtitle + "</p>" +
        '<p class="cp-card__text">' + cp.text + "</p>" +
        "</div>";

      gallery.appendChild(card);

      if ("IntersectionObserver" in window) {
        card.classList.add("reveal");
        var observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1 }
        );
        observer.observe(card);
      } else {
        card.classList.add("is-visible");
      }
    });
  }
})();
