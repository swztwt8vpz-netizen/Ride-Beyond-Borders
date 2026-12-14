/* ============================================================
   Route map + checkpoint gallery — bilingual (EN/DE).
   Single source of truth: the CHECKPOINTS array below.
   Coordinates are SVG units in the stylised Europe map
   (viewBox 0 0 1000 780). Distances/elevation stay null
   until the final GPX route is fixed — they render as "TBA".
   ============================================================ */

(function () {
  "use strict";

  var LANG = document.documentElement.lang === "de" ? "de" : "en";
  var PATH_PREFIX = LANG === "de" ? "../" : "";

  var I18N = {
    en: {
      checkpoint: "Checkpoint",
      start: "Start",
      finish: "Finish",
      country: "Country",
      distance: "Distance",
      elevation: "Elevation",
      tba: "TBA",
      placeholderAlt: "Placeholder photograph for",
      altSuffix: "— replace with real photography",
      startSuffix: "Start",
      finishSuffix: "Finish"
    },
    de: {
      checkpoint: "Checkpoint",
      start: "Start",
      finish: "Ziel",
      country: "Land",
      distance: "Distanz",
      elevation: "Höhenmeter",
      tba: "TBA",
      placeholderAlt: "Platzhalterfoto für",
      altSuffix: "— bitte durch echte Fotografie ersetzen",
      startSuffix: "Start",
      finishSuffix: "Ziel"
    }
  };

  var T = I18N[LANG];

  var CHECKPOINTS = [
    {
      num: "01",
      name: { en: "Münster", de: "Münster" },
      subtitle: {
        en: "The Start — Schlossplatz",
        de: "Der Start — Schlossplatz"
      },
      country: { en: "Germany", de: "Deutschland" },
      x: 640,
      y: 250,
      labelPos: "right",
      start: true,
      image: "assets/checkpoints/cp-01.svg",
      text: {
        en: "The journey begins on Münster's Schlossplatz. The route leads west out of Westphalia — and will one day return to close the circle where the Peace of Westphalia was signed.",
        de: "Die Reise beginnt auf Münsters Schlossplatz. Die Strecke führt nach Westen aus Westfalen hinaus — und wird eines Tages dorthin zurückkehren, wo der Westfälische Friede geschlossen wurde."
      }
    },
    {
      num: "02",
      name: { en: "Brussels", de: "Brüssel" },
      subtitle: {
        en: "Heart of Europe",
        de: "Herz Europas"
      },
      country: { en: "Belgium", de: "Belgien" },
      x: 545,
      y: 300,
      labelPos: "left",
      image: "assets/checkpoints/cp-02.svg",
      text: {
        en: "Home to the institutions of the European Union. Riders roll through the quarter where European decisions are made — a reminder that crossing this continent together is itself a political achievement.",
        de: "Heimat der Institutionen der Europäischen Union. Die Rider rollen durch das Viertel, in dem europäische Entscheidungen fallen — eine Erinnerung daran, dass das gemeinsame Überqueren dieses Kontinents selbst eine politische Leistung ist."
      }
    },
    {
      num: "03",
      name: { en: "Schengen", de: "Schengen" },
      subtitle: {
        en: "Where Borders Opened",
        de: "Wo Grenzen sich öffneten"
      },
      country: { en: "Luxembourg", de: "Luxemburg" },
      x: 585,
      y: 395,
      labelPos: "right",
      image: "assets/checkpoints/cp-03.svg",
      text: {
        en: "A small wine village on the Moselle where the Schengen Agreement was signed in 1985 — the moment internal border controls across much of Europe began to disappear. For a self-supported rider, this is the ride's quiet heart.",
        de: "Ein kleines Weindorf an der Mosel, wo 1985 das Schengener Abkommen unterzeichnet wurde — der Moment, in dem die inneren Grenzkontrollen in weiten Teilen Europas zu verschwinden begannen. Für einen Self-supported-Rider ist das der stille Kern der Fahrt."
      }
    },
    {
      num: "04",
      name: { en: "Verdun", de: "Verdun" },
      subtitle: {
        en: "Memory of the Great War",
        de: "Erinnerung an den Ersten Weltkrieg"
      },
      country: { en: "France", de: "Frankreich" },
      x: 540,
      y: 440,
      labelPos: "left",
      image: "assets/checkpoints/cp-04.svg",
      text: {
        en: "Site of the 1916 battle that became a symbol of Franco-German reconciliation. The memorial landscape around Verdun asks riders to slow down for a moment and remember why an open Europe matters.",
        de: "Schauplatz der Schlacht von 1916, die zum Symbol der deutsch-französischen Aussöhnung wurde. Die Gedenklandschaft rund um Verdun bittet die Rider, einen Moment innezuhalten und sich zu erinnern, warum ein offenes Europa zählt."
      }
    },
    {
      num: "05",
      name: { en: "Strasbourg", de: "Straßburg" },
      subtitle: {
        en: "Seat of the Parliament",
        de: "Sitz des Parlaments"
      },
      country: { en: "France", de: "Frankreich" },
      x: 615,
      y: 460,
      labelPos: "right",
      image: "assets/checkpoints/cp-05.svg",
      text: {
        en: "Strasbourg hosts the European Parliament — built in a city that changed hands four times in less than a century, and became a capital of reconciliation instead.",
        de: "Straßburg beherbergt das Europäische Parlament — gebaut in einer Stadt, die in weniger als einem Jahrhundert viermal die Hoheit wechselte und stattdessen eine Hauptstadt der Versöhnung wurde."
      }
    },
    {
      num: "06",
      name: { en: "Völklinger Hütte", de: "Völklinger Hütte" },
      subtitle: {
        en: "Iron & Industry",
        de: "Eisen & Industrie"
      },
      country: { en: "Germany", de: "Deutschland" },
      x: 575,
      y: 425,
      labelPos: "left",
      image: "assets/checkpoints/cp-06.svg",
      text: {
        en: "A UNESCO World Heritage ironworks in the Saarland, monument to the coal and steel industry on which the first European community was founded in 1951.",
        de: "Ein UNESCO-Welterbe-Hüttenwerk im Saarland, Denkmal der Kohle- und Stahlindustrie, auf der 1951 die erste europäische Gemeinschaft gegründet wurde."
      }
    },
    {
      num: "07",
      name: { en: "Münster", de: "Münster" },
      subtitle: {
        en: "The Finish — Historic Town Hall",
        de: "Das Ziel — Historisches Rathaus"
      },
      country: { en: "Germany", de: "Deutschland" },
      x: 640,
      y: 250,
      labelPos: "right",
      finish: true,
      image: "assets/checkpoints/cp-07.svg",
      text: {
        en: "The route closes at the Historic Town Hall of Münster, where the Peace of Westphalia ended the Thirty Years' War in 1648. Beyond Borders. United by the Journey.",
        de: "Die Strecke endet am Historischen Rathaus von Münster, wo 1648 der Westfälische Friede den Dreißigjährigen Krieg beendete. Beyond Borders. United by the Journey."
      }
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
    var dist = cp.distanceKm ? cp.distanceKm + " km" : T.tba;
    var elev = cp.elevationM ? cp.elevationM.toLocaleString(LANG === "de" ? "de-DE" : "en-US") + " m" : T.tba;
    var flags = [];
    if (cp.start) flags.push(T.start);
    if (cp.finish) flags.push(T.finish);
    var flagLabel = flags.length ? " · " + flags.join(" / ") : "";
    return (
      '<p class="map-panel__num">' + T.checkpoint + " " + cp.num + flagLabel + "</p>" +
      '<h3 class="map-panel__title">' + cp.name[LANG] + "</h3>" +
      '<p class="map-panel__subtitle">' + cp.subtitle[LANG] + "</p>" +
      "<p>" + cp.text[LANG] + "</p>" +
      '<dl class="map-panel__stats">' +
      "<div><dt>" + T.country + "</dt><dd>" + cp.country[LANG] + "</dd></div>" +
      "<div><dt>" + T.distance + "</dt><dd>" + dist + "</dd></div>" +
      "<div><dt>" + T.elevation + "</dt><dd>" + elev + "</dd></div>" +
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
          "aria-label": T.checkpoint + " " + cp.num + " " + cp.name[LANG] + " — " + cp.subtitle[LANG]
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
        text.textContent = cp.name[LANG];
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

      var flag = cp.start ? T.startSuffix : cp.finish ? T.finishSuffix : "";
      var numLabel = flag ? cp.num + " / " + cp.name[LANG] + " — " + flag : cp.num + " / " + cp.name[LANG];

      card.innerHTML =
        '<img class="cp-card__img" src="' + PATH_PREFIX + cp.image + '" alt="' + T.placeholderAlt + " " + cp.name[LANG] + " " + T.altSuffix + '" loading="lazy">' +
        '<div class="cp-card__scrim" aria-hidden="true"></div>' +
        '<div class="cp-card__body">' +
        '<p class="cp-card__num">' + numLabel + "</p>" +
        "<h3>" + cp.name[LANG] + "</h3>" +
        '<p class="cp-card__subtitle">' + cp.subtitle[LANG] + "</p>" +
        '<p class="cp-card__text">' + cp.text[LANG] + "</p>" +
        "</div>";

      gallery.appendChild(card);

      if ("IntersectionObserver" in window) {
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
