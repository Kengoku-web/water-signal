// Local coordinates in metres east and south of 74.6, 42.87.
// Simplified central street axes from OSM. Sections outside these ranges are unsupported.
const H = [
  [
    "чуй",
    "Чуй",
    "Chuy Ave",
    [-2800, -843],
    [-950, -731],
    [0, -672],
    [1395, -617],
    [2040, -591],
    [2870, -532],
  ],
  [
    "фрунзе",
    "Фрунзе",
    "Frunze",
    [-2120, -1377],
    [-298, -1254],
    [960, -1179],
    [2063, -1193],
    [2700, -1120],
  ],
  [
    "жибек жолу",
    "Жибек Жолу",
    "Zhibek Zholu",
    [-2520, -1676],
    [-960, -1557],
    [500, -1565],
    [1360, -1675],
    [2440, -1825],
  ],
  [
    "московская",
    "Московская",
    "Moskovskaya",
    [-2700, -98],
    [-1004, -29],
    [327, 50],
    [1400, 102],
    [2020, 141],
  ],
  [
    "киевская",
    "Киевская",
    "Kievskaya",
    [-2690, -655],
    [-960, -589],
    [0, -538],
    [1420, -463],
  ],
  [
    "токтогула",
    "Токтогула",
    "Toktogul",
    [-2689, -419],
    [-983, -325],
    [0, -252],
    [1390, -187],
    [2170, -146],
  ],
  [
    "боконбаева",
    "Боконбаева",
    "Bokonbaev",
    [-2500, 150],
    [-1028, 254],
    [0, 314],
    [1800, 412],
  ],
  [
    "железная дорога",
    "Железная дорога",
    "Railway",
    [-1060, 548],
    [-660, 615],
    [20, 682],
    [825, 720],
    [1300, 730],
  ],
];
const V = [
  [
    "ибраимова",
    "Ибраимова",
    "Ibraimov",
    [1356, -1675],
    [1393, -1168],
    [1408, -612],
    [1373, -187],
    [1345, 387],
    [1340, 695],
  ],
  [
    "осмонкула",
    "Осмонкула",
    "Osmonkul",
    [2020, -1510],
    [2032, -1043],
    [1988, -872],
    [2058, -654],
    [2060, 195],
  ],
  [
    "панфилова",
    "Панфилова",
    "Panfilov",
    [142, -1730],
    [140, -1150],
    [85, -650],
    [46, 0],
    [0, 720],
  ],
  [
    "манаса",
    "Манаса / Айтматова",
    "Manas / Aitmatov",
    [-970, -1642],
    [-955, -732],
    [-1004, -29],
    [-1050, 784],
  ],
  [
    "абдрахманова",
    "Абдрахманова",
    "Abdrakhmanov",
    [959, -1680],
    [952, -651],
    [928, 0],
    [907, 550],
  ],
  ["исанова", "Исанова", "Isanov", [-614, -1700], [-684, -650], [-766, 563]],
  ["раззакова", "Раззакова", "Razzakov", [407, -1670], [370, -650], [291, 618]],
  [
    "турусбекова",
    "Турусбекова",
    "Turusbekov",
    [-1200, -1680],
    [-1243, -650],
    [-1320, 364],
  ],
  [
    "гоголя",
    "Гоголя",
    "Gogol",
    [1530, -1690],
    [1604, -1150],
    [1634, -650],
    [1708, 604],
  ],
  [
    "шопокова",
    "Шопокова",
    "Shopokov",
    [1236, -1689],
    [1241, -650],
    [1187, 685],
  ],
  [
    "тыныстанова",
    "Тыныстанова",
    "Tynystanov",
    [791, -1700],
    [758, -650],
    [694, 550],
  ],
];
const archive = [
  {
    id: 34494,
    date: "2026-10-07",
    a: "09:00",
    b: "20:00",
    area: "Пр. Чуй – ул. Ибраимова – ул. Фрунзе – ул. Осмонкула",
  },
  {
    id: 34999,
    date: "2026-12-15",
    a: "09:00",
    b: "22:00",
    area: "проспект Жибек-Жолу – улица Ж. Абдрахманова – бульвар Эркиндик – проспект Жибек-Жолу",
  },
  {
    id: 33227,
    date: "2026-03-26",
    a: "09:00",
    b: "15:00",
    area: "ул. Панфилова – пр. Манаса – ул. Фрунзе – линия железной дороги",
  },
];
const source = (n) =>
  n.id ? "https://www.bishkek.gov.kg/ru/post/" + n.id : "";
const aliases = {
  осмонкул: "осмонкула",
  чуйский: "чуй",
  айтматова: "манаса",
  "ч айтматова": "манаса",
  "линия железной дороги": "железная дорога",
  "линия ж д": "железная дорога",
  "м фрунзе": "фрунзе",
  "ж абдрахманова": "абдрахманова",
  "жусупа абдрахманова": "абдрахманова",
  "михаила фрунзе": "фрунзе",
  ибраимов: "ибраимова",
  панфилов: "панфилова",
  манас: "манаса",
};
function axisName(str) {
  let s = str
    .toLowerCase()
    .replace(/жибек[\s–-]+жолу/g, "жибек жолу")
    .replace(/(^|\s)(улица|ул|проспект|просп|пр|бульвар|пер)(?=[.\s])/g, " ")
    .replace(/[.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return aliases[s] || s;
}
const cross = (a, b) => a[0] * b[1] - a[1] * b[0],
  sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
function meet(a, b) {
  for (let i = 3; i < a.length - 1; i++)
    for (let j = 3; j < b.length - 1; j++) {
      let u = sub(a[i + 1], a[i]),
        v = sub(b[j + 1], b[j]),
        r = sub(b[j], a[i]),
        d = cross(u, v);
      let m = cross(r, v) / d,
        k = cross(r, u) / d;
      if (m >= 0 && m <= 1 && k >= 0 && k <= 1)
        return [a[i][0] + u[0] * m, a[i][1] + u[1] * m];
    }
}
function zone(area) {
  let names = area
    .toLowerCase()
    .replace(/жибек[\s–-]+жолу/g, "жибек жолу")
    .split(/[-–—,;]/)
    .map(axisName);
  if (names.length === 5 && names[4] === names[0]) names.pop();
  if (names.length !== 4 || new Set(names).size !== 4) return null;
  let h = H.filter((x) => names.includes(x[0])),
    v = V.filter((x) => names.includes(x[0]));
  if (h.length !== 2 || v.length !== 2) return null;
  let corners = [
    meet(h[0], v[0]),
    meet(h[0], v[1]),
    meet(h[1], v[1]),
    meet(h[1], v[0]),
  ];
  if (corners.includes(undefined)) return null;
  // Include intermediate bends along each side.
  let poly = [];
  [h[0], v[1], h[1], v[0]].forEach((line, i) => {
    let a = corners[i],
      b = corners[(i + 1) % 4],
      j = i % 2;
    poly.push(
      a,
      ...line
        .slice(3)
        .filter((p) => (p[j] - a[j]) * (p[j] - b[j]) < 0)
        .sort((p, q) => (p[j] - q[j]) * (b[j] - a[j])),
    );
  });
  return poly;
}
function classify(poly, p) {
  if (!poly) return "unknown";
  if (!p) return "pick";
  let inside = false;
  for (let i = 0; i < poly.length; i++) {
    let a = poly[i],
      b = poly[(i + 1) % poly.length],
      d = sub(b, a),
      r = sub(p, a);
    let t = Math.max(
      0,
      Math.min(1, (r[0] * d[0] + r[1] * d[1]) / (d[0] ** 2 + d[1] ** 2 || 1)),
    );
    if (Math.hypot(r[0] - t * d[0], r[1] - t * d[1]) <= 65) return "edge";
    if (a[1] > p[1] !== b[1] > p[1] && p[0] < a[0] + (r[1] * d[0]) / d[1])
      inside = !inside;
  }
  return inside ? "inside" : "outside";
}
const months =
  "января февраля марта апреля мая июня июля августа сентября октября ноября декабря".split(
    " ",
  );
const pad = (n) => String(n).padStart(2, "0");
function parseNotice(s) {
  s = s
    .replace(/\u00a0/g, " ")
    .replace(/\r/g, "")
    .trim();
  if (
    /отмен|перенос|перенес|перенёс|возобнов|восстанов|не состо|исключ|кроме|не будет отключ|отлож/i.test(
      s,
    )
  )
    return null;
  let d = [...s.matchAll(/(?:^|\D)(\d{1,2})\s+([а-я]+)\s+(20\d\d)/gi)].filter(
    (x) => months.includes(x[2].toLowerCase()),
  );
  let times = [...s.matchAll(/(?:^|[^\d])(\d{1,2})[:.](\d{2})(?!\d)/g)];
  let areas = [
    ...s.matchAll(
      /(?:район отключения|зона отключения|квадрат улиц)[^:\n]{0,45}:\s*([^\n]+)/gi,
    ),
  ];
  if (
    d.length !== 1 ||
    times.length !== 2 ||
    areas.length !== 1 ||
    times.some((t) => +t[1] > 23 || +t[2] > 59)
  )
    return null;
  const [, day, m, y] = d[0],
    date = y + "-" + pad(months.indexOf(m.toLowerCase()) + 1) + "-" + pad(day);
  if (!+day || +day > 31 || new Date(date).toISOString().slice(0, 10) !== date)
    return null;
  let [a, b] = times.map((t) => pad(t[1]) + ":" + t[2]),
    area = areas[0][1].trim().replace(/[.]+$/, "");
  if (a >= b || !area || area.length > 240) return null;
  let tail = s.slice(areas[0].index + areas[0][0].length).trim();
  if (
    tail &&
    !/^(временное отключение|отключение связано|мп |уважаемые|напоминаем|причин)/i.test(
      tail,
    )
  )
    return null;
  return { date, a, b, area };
}
const template = (n) =>
  Number(n.date.slice(8)) +
  " " +
  months[Number(n.date.slice(5, 7)) - 1] +
  " " +
  n.date.slice(0, 4) +
  " года с " +
  n.a +
  " до " +
  n.b +
  " — отключение питьевой воды.\nРайон отключения: " +
  n.area +
  ".";
const stamp = (n, t) => Date.parse(n.date + "T" + t + ":00+06:00");
const duration = (n) => (stamp(n, n.b) - stamp(n, n.a)) / 3600000;

// A municipality may list the first street again at the end of a boundary.
// Preserve original input for geometry checks, collapse repeats only for display.
function displayArea(area) {
  const parts = area.split(/\s+[–—-]\s+/);
  const seen = new Set();
  return parts.filter(line => {
    const key = line.trim().toLowerCase().replace(/\s+/g, " ");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).join(" – ");
}
