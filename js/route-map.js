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
      profileNote: "Real profile of the draft route: 1,360 km, about 10,000 m of climbing, top at about 540 m",
      mapFallback: "The interactive map could not be loaded. The checkpoints are: Münster (start), Brussels, Schengen, Verdun, Strasbourg, Völklinger Hütte and Münster (finish, Historic Town Hall)."
    },
    de: {
      checkpoint: "Checkpoint",
      start: "Start",
      finish: "Ziel",
      finishTag: "Ziel",
      country: "Land",
      distance: "Distanz",
      elevation: "Höhe",
      tba: "TBA",
      placeholderAlt: "Platzhalterfoto für",
      altSuffix: "— bitte durch echte Fotografie ersetzen",
      startSuffix: "Start",
      finishSuffix: "Ziel",
      profileTitle: "Streckenprofil",
      profileNote: "Echtes Profil der Entwurfs-Route: 1.360 km, rund 10.000 Höhenmeter, höchster Punkt rund 540 m",
      mapFallback: "Die interaktive Karte konnte nicht geladen werden. Die Checkpoints sind: Münster (Start), Brüssel, Schengen, Verdun, Straßburg, Völklinger Hütte und Münster (Ziel, Historisches Rathaus)."
    }
  }[LANG];

  /* Real elevation profile from the draft Komoot reconnaissance track
     (European Epic Peace Route). points: [km, metres above sea level].
     cps: cumulative km + elevation at start, CP 01-05 and finish,
     in the same order as the POINTS array above. */
  var ROUTE_PROFILE = {
    totalKm: 1360.6,
    totalGain: 10000,
    points: [
      [0.0,59],[0.82,59],[2.11,59],[3.37,59],
      [4.9,61],[6.34,64],[8.96,65],[10.88,66],
      [12.82,66],[16.46,67],[17.98,69],[19.92,69],
      [22.32,68],[23.76,69],[26.48,75],[29.21,80],
      [31.88,78],[33.79,70],[36.53,61],[38.63,56],
      [41.87,60],[45.33,65],[47.26,72],[50.04,72],
      [51.29,74],[52.8,68],[55.53,65],[57.7,60],
      [59.7,56],[61.25,56],[65.46,57],[66.77,53],
      [70.84,46],[74.46,40],[77.28,34],[80.07,31],
      [84.37,29],[85.9,26],[87.57,26],[88.62,26],
      [90.01,24],[92.13,21],[94.6,21],[98.08,21],
      [100.07,27],[101.13,32],[103.49,33],[107.24,32],
      [110.66,26],[114.17,26],[115.59,26],[116.59,26],
      [118.81,29],[123.78,34],[125.85,35],[128.15,32],
      [133.1,27],[135.01,22],[135.98,21],[137.21,20],
      [138.36,18],[139.9,17],[141.54,18],[142.86,18],
      [144.19,17],[147.58,18],[150.24,20],[151.89,23],
      [154.11,24],[157.26,24],[159.21,24],[160.82,25],
      [162.92,27],[165.9,28],[169.17,28],[172.36,28],
      [173.35,29],[174.49,29],[177.5,30],[179.92,31],
      [182.55,33],[187.01,36],[189.32,41],[190.23,45],
      [190.98,50],[193.28,55],[196.61,58],[198.87,60],
      [200.55,61],[202.08,61],[204.52,63],[207.31,64],
      [209.92,63],[212.41,60],[213.66,54],[215.69,48],
      [217.62,41],[218.8,38],[220.46,35],[221.86,34],
      [223.32,34],[225.07,34],[226.15,36],[228.46,34],
      [231.09,30],[234.67,25],[235.9,23],[237.22,23],
      [238.38,26],[240.62,30],[242.74,36],[245.26,46],
      [249.29,50],[252.33,50],[253.96,50],[256.86,46],
      [259.83,44],[261.12,40],[262.66,33],[263.86,27],
      [264.48,24],[265.36,23],[266.44,28],[267.45,36],
      [268.38,43],[269.88,47],[271.75,50],[272.91,59],
      [277.62,64],[279.35,66],[280.78,58],[282.54,48],
      [283.93,44],[284.83,49],[285.68,60],[288.29,74],
      [289.26,79],[290.28,75],[291.13,67],[291.95,58],
      [292.61,61],[293.39,69],[294.52,79],[295.37,80],
      [296.52,78],[297.59,84],[300.91,92],[302.99,102],
      [304.87,92],[306.28,84],[307.7,77],[310.25,78],
      [312.61,72],[314.52,73],[315.74,77],[316.7,93],
      [317.61,115],[319.5,127],[319.96,135],[321.12,139],
      [322.28,141],[325.39,147],[329.05,148],[332.89,156],
      [334.2,163],[337.1,167],[341.28,170],[344.59,161],
      [347.55,136],[349.97,114],[351.07,92],[352.07,93],
      [353.27,119],[357.06,152],[359.77,203],[364.4,236],
      [366.26,260],[367.88,273],[370.29,265],[374.05,256],
      [375.39,251],[378.88,250],[381.65,266],[382.83,281],
      [385.67,303],[387.32,311],[389.17,316],[390.65,314],
      [391.55,286],[394.22,264],[397.11,225],[402.06,203],
      [403.44,221],[405.34,238],[408.74,254],[412.48,260],
      [413.96,274],[415.45,307],[416.51,366],[418.4,406],
      [420.8,438],[424.27,452],[426.11,454],[427.89,466],
      [431.43,472],[435.1,474],[437.11,485],[439.3,498],
      [440.97,496],[443.67,485],[445.15,463],[446.93,449],
      [448.61,454],[450.51,449],[453.91,440],[456.41,433],
      [458.05,425],[459.82,434],[463.13,420],[467.41,408],
      [469.1,395],[470.78,386],[472.67,383],[475.16,372],
      [476.54,359],[478.57,359],[481.54,362],[484.39,371],
      [485.59,381],[486.3,385],[487.56,375],[490.98,353],
      [495.1,329],[496.3,317],[497.62,318],[499.24,317],
      [501.41,314],[502.74,304],[505.21,300],[506.35,297],
      [508.48,293],[509.74,286],[511.24,277],[512.18,272],
      [513.04,272],[514.21,278],[515.35,282],[516.52,279],
      [518.14,277],[519.2,279],[521.79,288],[523.03,295],
      [524.74,299],[526.64,302],[528.64,293],[530.48,277],
      [531.98,259],[532.97,254],[535.36,247],[537.59,221],
      [538.7,187],[540.12,155],[541.08,157],[541.8,161],
      [543.84,167],[546.16,170],[547.81,161],[549.37,161],
      [551.21,156],[553.72,153],[556.01,155],[558.87,158],
      [560.46,161],[562.25,172],[564.52,189],[566.23,233],
      [568.57,288],[569.99,337],[571.95,358],[573.25,336],
      [575.77,300],[577.65,277],[578.57,271],[580.55,280],
      [582.81,287],[584.64,285],[586.26,284],[587.64,267],
      [589.77,260],[591.8,263],[594.15,272],[597.25,275],
      [600.93,269],[602.82,250],[605.82,238],[609.09,229],
      [611.22,220],[613.49,216],[614.82,213],[619.63,214],
      [622.15,221],[624.68,230],[626.44,249],[629.28,279],
      [631.59,308],[634.14,326],[637.07,318],[639.21,289],
      [641.69,258],[643.89,237],[645.51,224],[648.84,216],
      [653.58,208],[655.62,202],[658.77,197],[665.04,194],
      [670.88,193],[673.3,196],[674.96,199],[676.02,209],
      [678.11,224],[681.21,249],[683.38,278],[685.46,296],
      [686.78,309],[688.83,299],[691.57,274],[692.91,252],
      [694.08,231],[695.43,221],[696.75,203],[698.43,185],
      [699.48,172],[700.23,174],[701.12,175],[701.76,175],
      [702.47,180],[703.32,189],[703.89,197],[704.62,205],
      [706.08,208],[707.12,218],[708.98,227],[710.04,237],
      [712.64,237],[715.32,247],[718.34,255],[721.82,263],
      [724.69,264],[730.52,258],[735.15,247],[738.41,254],
      [742.96,262],[745.05,269],[747.1,274],[749.0,270],
      [750.94,263],[753.36,255],[755.43,248],[757.9,245],
      [759.57,257],[761.85,261],[764.3,254],[766.53,243],
      [768.99,233],[771.61,232],[773.83,235],[775.81,241],
      [778.08,243],[780.04,252],[782.85,251],[784.64,255],
      [786.31,253],[788.51,258],[791.1,266],[793.39,269],
      [794.74,277],[796.85,278],[798.99,283],[803.1,297],
      [804.9,312],[806.44,326],[807.52,348],[809.93,355],
      [813.13,338],[814.49,296],[815.45,242],[816.44,212],
      [817.38,200],[818.75,208],[821.61,212],[823.74,222],
      [825.5,231],[827.76,232],[829.92,224],[831.84,212],
      [833.5,206],[836.64,196],[839.72,190],[842.64,170],
      [845.02,165],[846.84,161],[848.76,158],[849.34,155],
      [851.0,147],[852.47,143],[853.51,141],[854.28,140],
      [855.12,138],[855.7,138],[857.43,137],[858.9,137],
      [859.91,138],[863.15,140],[864.99,143],[870.24,148],
      [876.03,153],[878.28,158],[880.86,161],[882.71,161],
      [885.89,163],[886.92,166],[888.92,169],[890.74,177],
      [892.21,180],[893.99,182],[895.69,184],[897.14,185],
      [898.18,187],[899.86,188],[902.39,190],[904.43,195],
      [906.81,202],[908.74,224],[911.23,257],[914.14,283],
      [917.35,300],[918.89,295],[919.98,304],[922.25,316],
      [925.05,327],[927.23,311],[929.77,279],[931.29,252],
      [933.57,228],[936.23,222],[938.91,217],[940.72,221],
      [941.83,226],[947.61,231],[951.26,232],[953.13,238],
      [955.58,252],[958.2,271],[960.06,269],[962.03,252],
      [963.86,229],[965.92,209],[968.36,205],[969.94,203],
      [972.0,200],[973.76,197],[976.02,193],[977.18,190],
      [978.57,187],[980.15,184],[982.88,183],[985.04,182],
      [987.8,181],[989.56,181],[991.02,181],[992.02,183],
      [993.7,184],[994.97,185],[996.27,184],[997.98,185],
      [1000.09,186],[1001.63,190],[1003.84,198],[1006.24,208],
      [1008.56,238],[1010.01,254],[1011.78,255],[1013.59,247],
      [1015.48,231],[1017.62,251],[1018.86,300],[1020.64,355],
      [1022.23,402],[1025.41,410],[1027.87,394],[1030.47,375],
      [1031.56,361],[1033.1,355],[1035.06,341],[1037.02,318],
      [1039.66,294],[1041.51,266],[1043.44,243],[1045.64,224],
      [1047.22,206],[1049.06,191],[1051.18,173],[1053.77,155],
      [1056.43,142],[1058.13,134],[1060.44,131],[1062.43,136],
      [1063.72,148],[1064.89,169],[1066.28,195],[1067.36,243],
      [1068.82,296],[1071.07,344],[1074.19,367],[1077.32,353],
      [1079.41,333],[1080.9,314],[1083.51,314],[1085.04,319],
      [1087.21,333],[1090.33,361],[1091.93,370],[1094.41,357],
      [1095.39,344],[1097.0,323],[1098.23,315],[1099.65,310],
      [1101.65,302],[1103.74,302],[1105.54,308],[1107.21,314],
      [1109.93,322],[1111.58,329],[1113.71,337],[1115.56,347],
      [1117.17,353],[1118.55,359],[1119.8,363],[1121.09,376],
      [1122.13,400],[1123.57,412],[1125.2,414],[1126.97,404],
      [1129.44,397],[1131.95,406],[1134.08,435],[1135.8,465],
      [1137.67,482],[1140.1,497],[1141.4,496],[1143.45,477],
      [1145.83,455],[1147.53,436],[1149.26,444],[1150.65,481],
      [1152.74,516],[1155.0,536],[1157.33,531],[1159.34,522],
      [1160.69,500],[1162.27,467],[1164.22,431],[1165.56,381],
      [1167.76,342],[1169.43,306],[1170.67,284],[1172.11,262],
      [1174.01,239],[1176.35,222],[1178.36,205],[1179.66,189],
      [1182.39,173],[1183.9,159],[1186.52,148],[1189.21,140],
      [1191.71,132],[1193.85,125],[1194.95,124],[1196.36,130],
      [1199.04,128],[1200.99,116],[1203.13,95],[1204.44,76],
      [1206.02,70],[1207.71,66],[1209.7,62],[1210.67,58],
      [1212.17,55],[1213.43,54],[1214.6,52],[1216.23,51],
      [1217.24,51],[1218.3,49],[1219.45,48],[1220.15,48],
      [1221.39,47],[1223.03,47],[1224.21,47],[1225.07,47],
      [1226.29,46],[1229.12,46],[1230.28,46],[1231.36,46],
      [1231.83,47],[1232.65,51],[1234.16,54],[1235.22,56],
      [1236.31,60],[1237.21,62],[1238.55,70],[1239.9,78],
      [1241.32,85],[1242.82,99],[1244.39,110],[1244.89,123],
      [1245.57,129],[1246.36,136],[1247.32,149],[1248.3,168],
      [1249.28,190],[1250.19,210],[1250.81,225],[1251.59,234],
      [1252.36,238],[1253.02,233],[1253.67,228],[1254.42,230],
      [1255.66,224],[1256.95,210],[1257.96,194],[1259.13,179],
      [1262.84,175],[1264.73,179],[1265.88,186],[1267.19,196],
      [1268.11,217],[1268.82,236],[1270.49,249],[1271.86,254],
      [1273.04,250],[1274.49,247],[1276.9,230],[1278.59,212],
      [1279.61,183],[1280.34,165],[1281.07,153],[1281.62,137],
      [1283.01,119],[1284.52,97],[1285.98,85],[1287.41,81],
      [1288.37,80],[1289.46,80],[1290.66,85],[1292.57,89],
      [1293.87,92],[1294.83,94],[1295.5,92],[1296.06,93],
      [1296.51,99],[1297.25,106],[1298.21,113],[1299.24,121],
      [1300.17,125],[1301.01,127],[1301.92,125],[1302.73,112],
      [1304.04,100],[1305.15,85],[1306.39,72],[1308.99,65],
      [1310.68,60],[1312.04,61],[1313.59,62],[1314.94,59],
      [1316.55,56],[1318.05,52],[1320.37,52],[1322.4,52],
      [1324.46,52],[1326.08,55],[1327.94,57],[1330.32,58],
      [1332.35,58],[1333.59,53],[1334.31,52],[1335.5,55],
      [1338.32,57],[1341.53,60],[1343.75,61],[1346.35,59],
      [1348.24,60],[1350.72,60],[1352.58,61],[1355.29,62],
      [1356.32,63],[1357.63,63],[1359.25,64],[1360.62,62]
    ],
    cps: [
      { km: 0.0, ele: 59 }, { km: 292.0, ele: 57 }, { km: 541.2, ele: 159 }, { km: 634.6, ele: 326 }, { km: 855.2, ele: 138 }, { km: 978.0, ele: 188 }, { km: 1360.6, ele: 62 }
    ]
  };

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
      distanceKm: 0.0,
      elevationM: 59,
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
      distanceKm: 292.0,
      elevationM: 57,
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
      distanceKm: 541.2,
      elevationM: 159,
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
      distanceKm: 634.6,
      elevationM: 326,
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
      distanceKm: 855.2,
      elevationM: 138,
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
      distanceKm: 978.0,
      elevationM: 188,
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
      distanceKm: 1360.6,
      elevationM: 62,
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

  /* ---------- Elevation profile (real data from the draft route) ---------- */

  var profileHost = document.querySelector("#route-profile");

  if (profileHost && document.createElementNS) {
    var NS = "http://www.w3.org/2000/svg";
    var W = 1000;
    var H = 320;
    var PAD_X = 26;
    var PAD_TOP = 64;
    var PAD_BOTTOM = 56;

    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("role", "img");
    svg.setAttribute(
      "aria-label",
      T.profileTitle + " — " + T.profileNote
    );

    var totalKm = ROUTE_PROFILE.totalKm;

    var minE = 0;
    var maxE = Math.max.apply(null, ROUTE_PROFILE.points.map(function (p) { return p[1]; }));
    var eleSpan = (maxE - minE) || 1;

    var baseline = H - PAD_BOTTOM;
    function xFor(km) { return PAD_X + (km / totalKm) * (W - 2 * PAD_X); }
    function yFor(ele) { return baseline - PAD_TOP - ((ele - minE) / eleSpan) * (H - PAD_TOP - PAD_BOTTOM); }

    var pts = ROUTE_PROFILE.points.map(function (p) {
      return { x: xFor(p[0]), y: yFor(p[1]), km: p[0], ele: p[1] };
    });

    function linePathD() {
      var d = "M " + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
      for (var q = 1; q < pts.length; q++) {
        d += " L " + pts[q].x.toFixed(1) + " " + pts[q].y.toFixed(1);
      }
      return d;
    }
    var linePath = linePathD();
    var areaPath = linePath +
      " L " + pts[pts.length - 1].x.toFixed(1) + " " + baseline +
      " L " + pts[0].x.toFixed(1) + " " + baseline + " Z";

    var defs = document.createElementNS(NS, "defs");
    defs.innerHTML =
      '<linearGradient id="rbbProfileFill" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#FF633E" stop-opacity="0.45"/>' +
      '<stop offset="100%" stop-color="#FF633E" stop-opacity="0.02"/>' +
      "</linearGradient>";
    svg.appendChild(defs);

    var baselineEl = document.createElementNS(NS, "line");
    baselineEl.setAttribute("class", "profile-baseline");
    baselineEl.setAttribute("x1", PAD_X);
    baselineEl.setAttribute("x2", W - PAD_X);
    baselineEl.setAttribute("y1", baseline);
    baselineEl.setAttribute("y2", baseline);
    svg.appendChild(baselineEl);

    var area = document.createElementNS(NS, "path");
    area.setAttribute("class", "profile-area");
    area.style.fill = "url(#rbbProfileFill)";
    area.setAttribute("d", areaPath);
    svg.appendChild(area);

    var path = document.createElementNS(NS, "path");
    path.setAttribute("class", "profile-path");
    path.setAttribute("d", linePath);
    svg.appendChild(path);

    /* Checkpoint pins at their real position along the route. */
    ROUTE_PROFILE.cps.forEach(function (cp, idx) {
      var p = POINTS[idx];
      var x = xFor(cp.km);
      var y = yFor(cp.ele);

      var pin = document.createElementNS(NS, "line");
      pin.setAttribute("x1", x.toFixed(1));
      pin.setAttribute("x2", x.toFixed(1));
      pin.setAttribute("y1", y.toFixed(1));
      pin.setAttribute("y2", baseline);
      pin.setAttribute("class", "profile-pin");
      svg.appendChild(pin);

      var isFlag = p.role !== "cp";
      var dot = document.createElementNS(NS, "circle");
      dot.setAttribute("class", "profile-dot" + (isFlag ? " is-flag" : ""));
      dot.setAttribute("cx", x.toFixed(1));
      dot.setAttribute("cy", y.toFixed(1));
      dot.setAttribute("r", isFlag ? 7 : 5);
      dot.setAttribute("tabindex", "0");
      dot.style.cursor = "pointer";
      dot.addEventListener("click", function () { activate(p); });
      svg.appendChild(dot);

      var label = document.createElementNS(NS, "text");
      label.setAttribute("class", "profile-label");
      label.setAttribute("x", x.toFixed(1));
      label.style.textAnchor = idx === 0 ? "start" : idx === ROUTE_PROFILE.cps.length - 1 ? "end" : "middle";
      var labelY = idx % 2 === 0 ? 18 : baseline + 20;
      label.setAttribute("y", String(labelY));
      var title = document.createElementNS(NS, "tspan");
      title.setAttribute("x", x.toFixed(1));
      title.textContent = p.role === "cp" ? p.num + " · " + p.name[LANG] : flagFor(p).toUpperCase();
      var meta = document.createElementNS(NS, "tspan");
      meta.setAttribute("x", x.toFixed(1));
      meta.setAttribute("dy", "14");
      meta.setAttribute("class", "profile-label__meta");
      meta.textContent = Math.round(cp.km) + " km";
      label.appendChild(title);
      label.appendChild(meta);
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
