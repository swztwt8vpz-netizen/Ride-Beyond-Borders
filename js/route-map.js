/* ============================================================
   Live route map (Leaflet), schematic elevation profile and
   checkpoint gallery — bilingual (EN/DE).
   Single source of truth: the POINTS array below.
   Distances/elevation stay null until the final GPX route is
   fixed — they render as "TBA". The profile is schematic.
   ============================================================ */

(function () {
  "use strict";

  var LANG = document.documentElement.lang === "de" ? "de" : "en";
  var PATH_PREFIX = LANG === "de" ? "../" : "";

  var komootLink = document.querySelector(".route-komoot");
  if (komootLink && (komootLink.getAttribute("href") || "").indexOf("komoot.com") === -1) {
    komootLink.style.display = "none";
  }

  var T = {
    en: {
      checkpoint: "Checkpoint",
      start: "Start",
      finish: "Finish",
      finishTag: "Finish",
      country: "Country",
      distance: "Distance",
      elevation: "Elevation",
      tba: "TBA",
      placeholderAlt: "Placeholder photograph for",
      altSuffix: "— replace with real photography",
      startSuffix: "Start",
      finishSuffix: "Finish",
      profileTitle: "Route profile",
      profileNote: "Schematic — real distance & elevation follow with the final GPX route",
      mapFallback: "The interactive map could not be loaded. The checkpoints are: Münster (start), Brussels, Schengen, Verdun, Strasbourg, Völklinger Hütte and Münster (finish, Historic Town Hall)."
    },
    de: {
      checkpoint: "Checkpoint",
      start: "Start",
      finish: "Ziel",
      finishTag: "Ziel",
      country: "Land",
      distance: "Distanz",
      elevation: "Höhenmeter",
      tba: "TBA",
      placeholderAlt: "Platzhalterfoto für",
      altSuffix: "— bitte durch echte Fotografie ersetzen",
      startSuffix: "Start",
      finishSuffix: "Ziel",
      profileTitle: "Streckenprofil",
      profileNote: "Schematisch — echte Distanz & Höhenmeter folgen mit der finalen GPX-Route",
      mapFallback: "Die interaktive Karte konnte nicht geladen werden. Die Checkpoints sind: Münster (Start), Brüssel, Schengen, Verdun, Straßburg, Völklinger Hütte und Münster (Ziel, Historisches Rathaus)."
    }
  }[LANG];

  /*
   role: "start" | "cp" | "finish"
   num: gallery/map numbering, only for role "cp" (01–05)
   elev: schematic relative height for the profile (metres, approximate)
   */
  var POINTS = [
    {
      role: "start",
      name: { en: "Münster", de: "Münster" },
      subtitle: { en: "The Start — Schlossplatz", de: "Der Start — Schlossplatz" },
      country: { en: "Germany", de: "Deutschland" },
      lat: 51.963499, lng: 7.615639,
      elev: 60,
      image: "assets/checkpoints/cp-01.svg",
      hook: {
        en: "Where the Peace of Westphalia was signed in 1648, your circle begins.",
        de: "Wo 1648 der Westfälische Friede geschlossen wurde, beginnt dein Kreis."
      },
      text: {
        en: "The journey begins on Münster's Schlossplatz. The route leads west out of Westphalia — and will one day return to close the circle where the Peace of Westphalia was signed.",
        de: "Die Reise beginnt auf Münsters Schlossplatz. Die Strecke führt nach Westen aus Westfalen hinaus — und wird eines Tages dorthin zurückkehren, wo der Westfälische Friede geschlossen wurde."
      }
    },
    {
      role: "cp", num: "01",
      name: { en: "Brussels", de: "Brüssel" },
      subtitle: { en: "Heart of Europe", de: "Herz Europas" },
      country: { en: "Belgium", de: "Belgien" },
      lat: 50.839776, lng: 4.376261,
      elev: 110,
      image: "assets/checkpoints/cp-02.svg",
      hook: {
        en: "Here, 27 countries decide on a continent — you only decide on your pace.",
        de: "Hier entscheiden 27 Länder über einen Kontinent — du entscheidest nur über dein Tempo."
      },
      text: {
        en: "Home to the institutions of the European Union. Riders roll through the quarter where European decisions are made — a reminder that crossing this continent together is itself a political achievement.",
        de: "Heimat der Institutionen der Europäischen Union. Die Rider rollen durch das Viertel, in dem europäische Entscheidungen fallen — eine Erinnerung daran, dass das gemeinsame Überqueren dieses Kontinents selbst eine politische Leistung ist."
      }
    },
    {
      role: "cp", num: "02",
      name: { en: "Schengen", de: "Schengen" },
      subtitle: { en: "Where Borders Opened", de: "Wo Grenzen sich öffneten" },
      country: { en: "Luxembourg", de: "Luxemburg" },
      lat: 49.471072, lng: 6.366738,
      elev: 150,
      image: "assets/checkpoints/cp-03.svg",
      hook: {
        en: "In 1985, five countries signed an agreement here. Today you ride through without stopping once.",
        de: "1985 unterschrieben hier fünf Länder ein Abkommen. Heute fährst du ohne einmal anzuhalten durch."
      },
      text: {
        en: "A small wine village on the Moselle where the Schengen Agreement was signed in 1985 — the moment internal border controls across much of Europe began to disappear. For a self-supported rider, this is the ride's quiet heart.",
        de: "Ein kleines Weindorf an der Mosel, wo 1985 das Schengener Abkommen unterzeichnet wurde — der Moment, in dem die inneren Grenzkontrollen in weiten Teilen Europas zu verschwinden begannen. Für einen Self-supported-Rider ist das der stille Kern der Fahrt."
      }
    },
    {
      role: "cp", num: "03",
      name: { en: "Verdun", de: "Verdun" },
      subtitle: { en: "Memory of the Great War", de: "Erinnerung an den Ersten Weltkrieg" },
      country: { en: "France", de: "Frankreich" },
      lat: 49.206817, lng: 5.426588,
      elev: 220,
      image: "assets/checkpoints/cp-04.svg",
      hook: {
        en: "Around this ridge, 1916 was a front line. Today, crossing this border is the most natural thing in the world.",
        de: "Um diesen Hügel war 1916 Front. Heute ist es die selbstverständlichste Sache der Welt, diese Grenze zu überqueren."
      },
      text: {
        en: "Site of the 1916 battle that became a symbol of Franco-German reconciliation. The memorial landscape around Verdun asks riders to slow down for a moment and remember why an open Europe matters.",
        de: "Schauplatz der Schlacht von 1916, die zum Symbol der deutsch-französischen Aussöhnung wurde. Die Gedenklandschaft rund um Verdun bittet die Rider, einen Moment innezuhalten und sich zu erinnern, warum ein offenes Europa zählt."
      }
    },
    {
      role: "cp", num: "04",
      name: { en: "Strasbourg", de: "Straßburg" },
      subtitle: { en: "Seat of the Parliament", de: "Sitz des Parlaments" },
      country: { en: "France", de: "Frankreich" },
      lat: 48.598847, lng: 7.767853,
      elev: 140,
      image: "assets/checkpoints/cp-05.svg",
      hook: {
        en: "Four times this city changed hands in under a century — today it gathers Europe.",
        de: "Viermal wechselte diese Stadt in weniger als 100 Jahren die Hoheit — heute versammelt sie Europa."
      },
      text: {
        en: "Strasbourg hosts the European Parliament — built in a city that changed hands four times in less than a century, and became a capital of reconciliation instead.",
        de: "Straßburg beherbergt das Europäische Parlament — gebaut in einer Stadt, die in weniger als einem Jahrhundert viermal die Hoheit wechselte und stattdessen eine Hauptstadt der Versöhnung wurde."
      }
    },
    {
      role: "cp", num: "05",
      name: { en: "Völklinger Hütte", de: "Völklinger Hütte" },
      subtitle: { en: "Iron & Industry", de: "Eisen & Industrie" },
      country: { en: "Germany", de: "Deutschland" },
      lat: 49.247248, lng: 6.843088,
      elev: 180,
      image: "assets/checkpoints/cp-06.svg",
      hook: {
        en: "Iron from these furnaces helped build the first European community — born 1951.",
        de: "Eisen aus dieser Hütte baute die erste europäische Gemeinschaft mit — geboren 1951."
      },
      text: {
        en: "A UNESCO World Heritage ironworks in the Saarland, monument to the coal and steel industry on which the first European community was founded in 1951.",
        de: "Ein UNESCO-Welterbe-Hüttenwerk im Saarland, Denkmal der Kohle- und Stahlindustrie, auf der 1951 die erste europäische Gemeinschaft gegründet wurde."
      }
    },
    {
      role: "finish",
      name: { en: "Münster", de: "Münster" },
      subtitle: { en: "The Finish — Historic Town Hall", de: "Das Ziel — Historisches Rathaus" },
      country: { en: "Germany", de: "Deutschland" },
      lat: 51.961592, lng: 7.628189,
      elev: 60,
      image: "assets/checkpoints/cp-07.svg",
      hook: {
        en: "1648: the war ended. One day: your journey does.",
        de: "1648 endete hier ein Krieg. Eines Tages endet hier deine Fahrt."
      },
      text: {
        en: "The route closes at the Historic Town Hall of Münster, where the Peace of Westphalia ended the Thirty Years' War in 1648. Beyond Borders. United by the Journey.",
        de: "Die Strecke endet am Historischen Rathaus von Münster, wo 1648 der Westfälische Friede den Dreißigjährigen Krieg beendete. Beyond Borders. United by the Journey."
      }
    }
  ];

  function flagFor(p) {
    if (p.role === "start") return T.start;
    if (p.role === "finish") return T.finish;
    return "";
  }

  function numLabelFor(p) {
    var flag = flagFor(p);
    if (p.role === "cp") return T.checkpoint + " " + p.num + (flag ? " · " + flag : "");
    return flag;
  }

  /* ---------- Panel ---------- */

  var panel = document.querySelector("#route-panel");

  function panelTemplate(p) {
    var dist = p.distanceKm ? p.distanceKm + " km" : T.tba;
    var elev = p.elevationM ? p.elevationM.toLocaleString(LANG === "de" ? "de-DE" : "en-US") + " m" : T.tba;
    var flag = flagFor(p);
    var numLine = p.role === "cp" ? T.checkpoint + " " + p.num + (flag ? " · " + flag : "") : flag;
    return (
      '<p class="map-panel__num">' + numLine + "</p>" +
      '<h3 class="map-panel__title">' + p.name[LANG] + "</h3>" +
      '<p class="map-panel__subtitle">' + p.subtitle[LANG] + "</p>" +
      '<p class="map-panel__hook">' + p.hook[LANG] + "</p>" +
      "<p>" + p.text[LANG] + "</p>" +
      '<dl class="map-panel__stats">' +
      "<div><dt>" + T.country + "</dt><dd>" + p.country[LANG] + "</dd></div>" +
      "<div><dt>" + T.distance + "</dt><dd>" + dist + "</dd></div>" +
      "<div><dt>" + T.elevation + "</dt><dd>" + elev + "</dd></div>" +
      "</dl>"
    );
  }

  var activePoint = null;

  function activate(p) {
    activePoint = p;
    if (panel) panel.innerHTML = panelTemplate(p);
    document.querySelectorAll(".rbb-marker").forEach(function (node) {
      var isActive = node.__point === p;
      node.classList.toggle("is-active", isActive);
      node.setAttribute("aria-pressed", String(isActive));
    });
  }

  /* ---------- Live map ---------- */

  var mapHost = document.querySelector("#route-map");

  function initMap() {
    var map = L.map(mapHost, {
      scrollWheelZoom: false,
      zoomSnap: 0.25,
      attributionControl: true
    });
    map.attributionControl.setPrefix(false);
    mapHost.classList.add("rbb-map");

    L.tileLayer("https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png", {
      maxZoom: 20,
      subdomains: "abc",
      className: "rbb-tiles",
      attribution: '<a href="https://www.cyclosm.org/">CyclOSM</a> | Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    var bounds = L.latLngBounds(POINTS.map(function (p) { return [p.lat, p.lng]; }));
    map.fitBounds(bounds, { padding: [42, 42] });

    POINTS.forEach(function (p) {
      var roleClass = p.role === "start" ? " is-start" : p.role === "finish" ? " is-finish" : "";
      var label = p.role === "cp" ? p.name[LANG] : T.start + " · " + p.name[LANG];
      if (p.role === "finish") label = T.finish + " · " + p.name[LANG];
      var icon = L.divIcon({
        className: "rbb-marker" + roleClass,
        html:
          '<span class="rbb-marker__inner">' +
          '<span class="rbb-dot"></span>' +
          '<span class="rbb-label">' + label + "</span>" +
          "</span>",
        iconSize: [0, 0],
        iconAnchor: [0, 0]
      });
      var marker = L.marker([p.lat, p.lng], { icon: icon, keyboard: true, title: p.name[LANG] }).addTo(map);
      marker.__point = p;
      var el = marker.getElement();
      el.__point = p;
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.setAttribute("aria-pressed", "false");
      el.setAttribute("aria-label", numLabelFor(p) + " — " + p.subtitle[LANG]);
      el.addEventListener("click", function () { activate(p); });
      el.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate(p);
        }
      });
      if (p.role === "cp") {
        var pulse = document.createElement("span");
        pulse.className = "rbb-pulse";
        el.querySelector(".rbb-dot").parentElement.appendChild(pulse);
      }
    });

    /* Rider dot: travels the route in a slow loop, only while visible. */
    var riderIcon = L.divIcon({
      className: "rbb-rider",
      html: '<span class="rbb-rider__inner"><span class="rbb-rider__pulse"></span><span class="rbb-rider__dot"></span></span>',
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });
    var rider = L.marker([POINTS[0].lat, POINTS[0].lng], {
      icon: riderIcon,
      interactive: false,
      keyboard: false,
      zIndexOffset: 500
    }).addTo(map);

    /* Route path: loaded from the rough GPX track, with a
       straight-line fallback between the checkpoints. */
    var fallbackLatLngs = POINTS.map(function (p) { return [p.lat, p.lng]; });

    function measurePath(latlngs) {
      var lens = [];
      var total = 0;
      for (var i = 0; i < latlngs.length - 1; i++) {
        var a = map.project(L.latLng(latlngs[i][0], latlngs[i][1]), 6);
        var b = map.project(L.latLng(latlngs[i + 1][0], latlngs[i + 1][1]), 6);
        var len = Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));
        lens.push(len);
        total += len;
      }
      return { lens: lens, total: total };
    }

    function pointAt(latlngs, lens, total, lenTarget) {
      var target = Math.max(0, Math.min(total, lenTarget));
      var acc = 0;
      for (var j = 0; j < lens.length; j++) {
        if (target <= acc + lens[j] || j === lens.length - 1) {
          var local = lens[j] ? (target - acc) / lens[j] : 0;
          return {
            lat: latlngs[j][0] + (latlngs[j + 1][0] - latlngs[j][0]) * local,
            lng: latlngs[j][1] + (latlngs[j + 1][1] - latlngs[j][1]) * local
          };
        }
        acc += lens[j];
      }
      var last = latlngs[latlngs.length - 1];
      return { lat: last[0], lng: last[1] };
    }

    function trailLatLngs(latlngs, lens, total, lenTarget) {
      var target = Math.max(0, Math.min(total, lenTarget));
      var acc = 0;
      var pts = [];
      for (var j = 0; j < lens.length; j++) {
        if (target <= acc + lens[j] || j === lens.length - 1) {
          var local = lens[j] ? (target - acc) / lens[j] : 0;
          for (var m = 0; m <= j; m++) pts.push(latlngs[m]);
          pts.push([
            latlngs[j][0] + (latlngs[j + 1][0] - latlngs[j][0]) * local,
            latlngs[j][1] + (latlngs[j + 1][1] - latlngs[j][1]) * local
          ]);
          return pts;
        }
        acc += lens[j];
      }
      return pts;
    }

    /* Self-drawing route: the rider rides the GPX track once,
       from the moment the map scrolls into view, and stops at
       the finish so the rough course stays visible. */
    var DRAW_SECONDS = 16;

    function startPath(latlngs) {
      var lineRenderer = L.canvas({ padding: 0.3 });

      L.polyline(latlngs, {
        renderer: lineRenderer,
        color: "#FF633E",
        weight: 3,
        opacity: 0.5,
        dashArray: "7 9",
        lineCap: "round",
        lineJoin: "round"
      }).addTo(map);

      var trailGlow = L.polyline([latlngs[0], latlngs[1] || latlngs[0]], {
        renderer: lineRenderer,
        color: "#FF633E", weight: 12, opacity: 0.22, lineCap: "round", lineJoin: "round"
      }).addTo(map);
      var trail = L.polyline([latlngs[0], latlngs[1] || latlngs[0]], {
        renderer: lineRenderer,
        color: "#FF633E", weight: 5, opacity: 0.95, lineCap: "round", lineJoin: "round"
      }).addTo(map);

      var measured = measurePath(latlngs);
      var lens = measured.lens;
      var totalLen = measured.total || 1;

      var started = false;
      var inView = false;
      var done = false;
      var drawT = 0;
      var lastTs = null;

      function applyProgress(lenTarget) {
        var pos = pointAt(latlngs, lens, totalLen, lenTarget);
        rider.setLatLng([pos.lat, pos.lng]);
        var tLatLngs = trailLatLngs(latlngs, lens, totalLen, lenTarget);
        trail.setLatLngs(tLatLngs);
        trailGlow.setLatLngs(tLatLngs);
      }

      function drawState(ts) {
        if (!done) requestAnimationFrame(drawState);
        if (!started || done) { lastTs = null; return; }
        if (!inView || document.hidden) { lastTs = null; return; }
        if (lastTs === null) { lastTs = ts; return; }
        var dt = (ts - lastTs) / 1000;
        lastTs = ts;
        drawT += dt;
        var t = Math.min(1, drawT / DRAW_SECONDS);
        var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        applyProgress(eased * totalLen);
        if (t >= 1) done = true;
      }
      requestAnimationFrame(drawState);

      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            inView = entry.isIntersecting;
            if (inView && !started) {
              started = true;
              drawT = -0.4;
            }
          });
        }, { threshold: 0.25 }).observe(mapHost);
      } else {
        started = true;
        inView = true;
      }
    }

    function parseGpx(xml) {
      var doc = new DOMParser().parseFromString(xml, "application/xml");
      var nodes = doc.getElementsByTagName("trkpt");
      var latlngs = [];
      for (var i = 0; i < nodes.length; i++) {
        latlngs.push([
          parseFloat(nodes[i].getAttribute("lat")),
          parseFloat(nodes[i].getAttribute("lon"))
        ]);
      }
      return latlngs.length > 1 ? latlngs : null;
    }

    var gpxRequested = false;
    (function loadGpx() {
      if (gpxRequested) return;
      gpxRequested = true;
      fetch(PATH_PREFIX + "assets/route.gpx?v=2")
        .then(function (res) {
          return res.ok ? res.text() : Promise.reject(new Error("http " + res.status));
        })
        .then(function (text) {
          var latlngs = parseGpx(text);
          startPath(latlngs || fallbackLatLngs);
        })
        .catch(function () { startPath(fallbackLatLngs); });
    })();

  }

  if (mapHost) {
    if (typeof L !== "undefined") {
      initMap();
    } else {
      var fallback = document.createElement("p");
      fallback.className = "map-fallback";
      fallback.textContent = T.mapFallback;
      mapHost.appendChild(fallback);
    }
  }

  /* ---------- Schematic elevation profile ---------- */

  var profileHost = document.querySelector("#route-profile");

  if (profileHost && document.createElementNS) {
    var NS = "http://www.w3.org/2000/svg";
    var W = 1000;
    var H = 240;
    var PAD_X = 30;
    var PAD_TOP = 40;
    var PAD_BOTTOM = 40;

    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("role", "img");
    svg.setAttribute(
      "aria-label",
      T.profileTitle + " — " + T.profileNote
    );

    var cum = [0];
    for (var k = 1; k < POINTS.length; k++) {
      var dx = (POINTS[k].lng - POINTS[k - 1].lng) * 62.5;
      var dy = (POINTS[k].lat - POINTS[k - 1].lat) * 111;
      cum.push(cum[k - 1] + Math.sqrt(dx * dx + dy * dy));
    }
    var total = cum[cum.length - 1];

    var minE = Math.min.apply(null, POINTS.map(function (p) { return p.elev; }));
    var maxE = Math.max.apply(null, POINTS.map(function (p) { return p.elev; }));
    var span = maxE - minE || 1;

    var baseline = H - PAD_BOTTOM;
    var pts = POINTS.map(function (p, idx) {
      var x = PAD_X + (cum[idx] / total) * (W - 2 * PAD_X);
      var y = baseline - PAD_TOP - ((p.elev - minE) / span) * (H - PAD_TOP - PAD_BOTTOM);
      return { x: x, y: y, p: p, idx: idx };
    });

    function smoothPath(points) {
      var d = "M " + points[0].x + " " + points[0].y;
      for (var q = 0; q < points.length - 1; q++) {
        var p0 = points[Math.max(0, q - 1)];
        var p1 = points[q];
        var p2 = points[q + 1];
        var p3 = points[Math.min(points.length - 1, q + 2)];
        var c1x = p1.x + (p2.x - p0.x) / 6;
        var c1y = p1.y + (p2.y - p0.y) / 6;
        var c2x = p2.x - (p3.x - p1.x) / 6;
        var c2y = p2.y - (p3.y - p1.y) / 6;
        d += " C " + c1x.toFixed(1) + " " + c1y.toFixed(1) + ", " + c2x.toFixed(1) + " " + c2y.toFixed(1) + ", " + p2.x.toFixed(1) + " " + p2.y.toFixed(1);
      }
      return d;
    }

    var linePath = smoothPath(pts);
    var areaPath = linePath +
      " L " + pts[pts.length - 1].x.toFixed(1) + " " + baseline +
      " L " + pts[0].x.toFixed(1) + " " + baseline + " Z";

    var baselineEl = document.createElementNS(NS, "line");
    baselineEl.setAttribute("class", "profile-baseline");
    baselineEl.setAttribute("x1", PAD_X);
    baselineEl.setAttribute("x2", W - PAD_X);
    baselineEl.setAttribute("y1", baseline);
    baselineEl.setAttribute("y2", baseline);
    svg.appendChild(baselineEl);

    var area = document.createElementNS(NS, "path");
    area.setAttribute("class", "profile-area");
    area.setAttribute("d", areaPath);
    svg.appendChild(area);

    var path = document.createElementNS(NS, "path");
    path.setAttribute("class", "profile-path");
    path.setAttribute("d", linePath);
    svg.appendChild(path);

    pts.forEach(function (pt) {
      var isFlag = pt.p.role !== "cp";
      var dot = document.createElementNS(NS, "circle");
      dot.setAttribute("class", "profile-dot" + (isFlag ? " is-flag" : ""));
      dot.setAttribute("cx", pt.x.toFixed(1));
      dot.setAttribute("cy", pt.y.toFixed(1));
      dot.setAttribute("r", isFlag ? 7 : 5);
      dot.setAttribute("tabindex", "0");
      dot.style.cursor = "pointer";
      dot.addEventListener("click", function () { activate(pt.p); });
      svg.appendChild(dot);

      var label = document.createElementNS(NS, "text");
      label.setAttribute("class", "profile-label");
      label.setAttribute("x", pt.x.toFixed(1));
      label.setAttribute("y", Math.min(baseline - 8, pt.y + 26));
      label.textContent = pt.p.role === "cp" ? pt.p.name[LANG] : flagFor(pt.p).toUpperCase();
      svg.appendChild(label);
    });

    profileHost.innerHTML =
      '<div class="route-profile__head">' +
      '<span class="route-profile__title">' + T.profileTitle + "</span>" +
      '<span class="route-profile__note">' + T.profileNote + "</span>" +
      "</div>";
    profileHost.appendChild(svg);

    if ("IntersectionObserver" in window) {
      var profObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            profileHost.classList.add("is-visible");
            var len = path.getTotalLength();
            profileHost.style.setProperty("--profile-len", Math.ceil(len));
            profObserver.disconnect();
          }
        });
      }, { threshold: 0.3 });
      profObserver.observe(profileHost);
    } else {
      profileHost.classList.add("is-visible");
      profileHost.style.setProperty("--profile-len", Math.ceil(path.getTotalLength()));
    }
  }

  /* ---------- Checkpoint gallery: 5 CPs + finish = 2 x 3 ---------- */

  var gallery = document.querySelector("#checkpoint-gallery");

  if (gallery) {
    var galleryPoints = POINTS.filter(function (p) { return p.role === "cp"; });
    galleryPoints.push(POINTS[POINTS.length - 1]);

    galleryPoints.forEach(function (cp) {
      var card = document.createElement("article");
      card.className = "cp-card reveal";

      var isFinish = cp.role === "finish";
      var numLabel = isFinish
        ? T.finishTag + " / " + cp.name[LANG]
        : cp.num + " / " + cp.name[LANG];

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
