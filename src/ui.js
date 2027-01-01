const $ = (id) => document.getElementById(id),
  cv = $("cv"),
  ctx = cv.getContext("2d"),
  dlg = $("dlg");
const paths = {
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1116 0M15 10a3 3 0 11-6 0 3 3 0 116 0",
  notice: "M5 3h14v18l-4-2-3 2-3-2-4 2zM9 8h6M9 12h6",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  help: "M22 12a10 10 0 11-20 0 10 10 0 1120 0M9 9a3 3 0 116 0q0 2-3 3v1M12 17h.1",
  lens: "M17 10a7 7 0 11-14 0 7 7 0 1114 0M15 15l6 6",
  gps: "M3 10L21 3l-7 18-3-8Z",
  focus: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M9 9h6v6H9Z",
  arrow: "M6 18L18 6H7m11 0v11",
  down: "M6 9l6 6 6-6",
  home: "M3 11l9-8 9 8v10h-6v-7H9v7H3Z",
  share: "M12 14V3m-5 5 5-5 5 5M4 12v9h16v-9",
  save: "M6 3h12v18l-6-5-6 5Z",
  tick: "M4 12l5 5L20 6",
  close: "M6 6l12 12M6 18 18 6",
  check: "M9 6h12M9 12h12M9 18h12M2 6l2 2 3-4M2 12l2 2 3-4M2 18l2 2 3-4",
  watch: "M22 12a10 10 0 11-20 0 10 10 0 1120 0M12 6v6l4 2",
  edit: "M3 21l5-1 13-13-4-4L4 16zM14 6l4 4",
};
const icon = (k) =>
  '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  paths[k] +
  '"/></svg>';
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const get = (k) => {
  try {
    return JSON.parse(localStorage.getItem("ws1" + k));
  } catch {}
};
function put(k, v) {
  try {
    localStorage.setItem("ws1" + k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}
let ru = get("ru") ?? navigator.language.startsWith("ru"),
  t = (en, rus) => (ru ? rus : en);
let home = get("home"),
  pin = home || { p: [1639, -994], name: "Гоголя 129", demo: true },
  notices = [...archive],
  n = notices[0],
  poly = zone(n.area),
  sync = "",
  timer;
let center = [1740, -890],
  z = 0.4,
  w = 0,
  h = 0;
const localDate = (d) =>
  new Date(d + "T12:00Z").toLocaleDateString(ru ? "ru-RU" : "en-GB", {
    timeZone: "Asia/Bishkek",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
const past = (n) => stamp(n, n.b) < Date.now(),
  status = (n) =>
    past(n)
      ? t("Archive", "Архив")
      : stamp(n, n.a) > Date.now()
        ? t("Scheduled", "По плану")
        : t("Planned window", "Период по плану");
function msg(s) {
  $("toast").textContent = s;
  $("toast").hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => ($("toast").hidden = true), 3100);
}
const btn = (id, i, s, c = "", only = false) =>
  '<button id="' +
  id +
  '" class="' +
  c +
  '" aria-label="' +
  s +
  '" title="' +
  s +
  '">' +
  (i ? icon(i) : "") +
  (only ? "" : "<span>" + s + "</span>") +
  "</button>";
const util = '<a class="link" href="tel:1533">1533 · Бишкекводоканал</a>';
const nameOf = (q) => q?.name || t("Map pin", "Точка на карте");
const uv = ([x, y]) => [
  (x - center[0]) * z + w / 2,
  (y - center[1]) * z + h / 2,
];
function frame() {
  if (!poly) {
    center = pin ? pin.p.slice() : [0, -780];
    z = 0.18;
    return;
  }
  let axes = [0, 1].map((i) =>
    poly.map((a) => a[i]).concat(pin ? [pin.p[i]] : []),
  );
  let dims = axes.map((q) => Math.max(...q) - Math.min(...q));
  center = axes.map((q) => (Math.max(...q) + Math.min(...q)) / 2);
  z = Math.min(
    (w - 112) / Math.max(dims[0], 10),
    (h - 154) / Math.max(dims[1], 10),
    1.4,
  );
  center[1] -= 14 / z;
}
function lines(p, closed = false) {
  p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (closed) ctx.closePath();
}
const mapLines = roads.map(([k, name, p]) => [
  k,
  name,
  p,
  Math.min(...p.map((q) => q[0])),
  Math.min(...p.map((q) => q[1])),
  Math.max(...p.map((q) => q[0])),
  Math.max(...p.map((q) => q[1])),
]);
function paint() {
  const ratio = cv.width / w;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.fillStyle = "#ebf0f6";
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(z, z);
  ctx.translate(-center[0], -center[1]);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  let x = center[0] - w / (2 * z) - 50,
    y = center[1] - h / (2 * z) - 50,
    X = x + w / z + 100,
    Y = y + h / z + 100;
  let vis = mapLines.filter(
    (q) => q[3] < X && q[5] > x && q[4] < Y && q[6] > y,
  );
  for (let j = 0; j < 2; j++) {
    ctx.beginPath();
    for (let [k, , p] of vis) if (k === j) lines(p, true);
    ctx.fillStyle = j ? "#a2d4f6" : "#c6e8d9";
    ctx.fill();
  }
  if (z > 0.105) {
    ctx.beginPath();
    for (let p of buildings)
      if (
        p[0][0] > x - 100 &&
        p[0][0] < X + 100 &&
        p[0][1] > y - 100 &&
        p[0][1] < Y + 100
      )
        lines(p, true);
    ctx.fillStyle = "#d9e2ef";
    ctx.fill();
  }
  let names = [];
  for (let j = 2; j <= 7; j++) {
    ctx.beginPath();
    for (let [k, name, p] of vis)
      if (k === j) {
        lines(p);
        if (name && j >= 5)
          for (let i = 1; i < p.length; i++) {
            let a = uv(p[i - 1]),
              b = uv(p[i]),
              L = Math.hypot(...sub(b, a));
            if (L > 48) names.push([name, a, b, L, j]);
          }
      }
    ctx.strokeStyle = j === 2 ? "#9bd2f6" : j === 3 ? "#bdcadc" : "#fff";
    ctx.lineWidth =
      Math.max(
        [0, 0, 6, 3, 5, 9, 13, 17][j] * z,
        [0, 0, 2, 1, 0.85, 2.1, 3.6, 5][j],
      ) / z;
    ctx.stroke();
  }
  if (poly) {
    ctx.beginPath();
    lines(poly, true);
    ctx.fillStyle = "#1258ff33";
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    for (let xx = x - (Y - y); xx < X; xx += 13 / z) {
      ctx.moveTo(xx, Y);
      ctx.lineTo(xx + (Y - y), y);
    }
    ctx.lineWidth = 1 / z;
    ctx.strokeStyle = "#1555ff24";
    ctx.stroke();
    ctx.restore();
    ctx.beginPath();
    lines(poly, true);
    ctx.lineWidth = 2.6 / z;
    ctx.strokeStyle = "#165afb";
    ctx.stroke();
  }
  ctx.restore();
  let used = [],
    labels = new Set();
  ctx.font = "12px Inter, Arial";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  for (let [s, a, b, L, j] of names.sort(
    (a, b) => b[4] - a[4] || b[3] - a[3],
  )) {
    let name = s
      .replace(
        /(улица|проспект|көчөсү|бульвар|имени|Михаила|Жусупа|Чынгыза|Ахматбека|Атая|Николая)/gi,
        "",
      )
      .trim();
    if (labels.has(name) || !name) continue;
    let u = Math.max(10, Math.min(w - 10, (a[0] + b[0]) / 2)),
      v = Math.max(10, Math.min(h - 10, (a[1] + b[1]) / 2));
    if (
      u <= 10 ||
      v <= 10 ||
      u >= w - 10 ||
      v >= h - 10 ||
      used.some(([m, l]) => Math.abs(u - m) < 85 && Math.abs(v - l) < 55)
    )
      continue;
    let theta = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (Math.abs(theta) > Math.PI / 2) theta += Math.PI;
    if (ctx.measureText(name).width > 1.4 * L) continue;
    used.push([u, v]);
    labels.add(name);
    ctx.save();
    ctx.translate(u, v);
    ctx.rotate(theta);
    ctx.strokeStyle = "#ffffffef";
    ctx.lineWidth = 3;
    ctx.strokeText(name, 0, 0);
    ctx.fillStyle = j >= 6 ? "#405674" : "#60738f";
    ctx.fillText(name, 0, 0);
    ctx.restore();
  }
  $("marker").hidden = !pin;
  if (pin) {
    let [a, b] = uv(pin.p);
    $("marker").style.left = a + "px";
    $("marker").style.top = b + "px";
    $("pinname").textContent = nameOf(pin);
  }
}
function resize() {
  w = cv.clientWidth;
  h = cv.clientHeight;
  let r = Math.min(devicePixelRatio, 2);
  cv.width = w * r;
  cv.height = h * r;
  frame();
  paint();
}
const valid = ([x, y]) => x > -9200 && x < 9250 && y > -6950 && y < 5800;
function choose(q, fit = true) {
  if (!valid(q.p)) {
    msg(t("Outside the Bishkek extract", "За пределами карты Бишкека"));
    return;
  }
  pin = q;
  hideSearch();
  if (fit) frame();
  panel();
  paint();
  $("marker").animate(
    [
      { opacity: 0, marginTop: "-13px" },
      { opacity: 1, marginTop: "0" },
    ],
    { duration: 280 },
  );
}
let drag = null,
  raf;
function schedule() {
  if (!raf)
    raf = requestAnimationFrame(() => {
      raf = null;
      paint();
    });
}
cv.onpointerdown = (e) => {
  if (drag) return;
  cv.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY, ...center, e.pointerId];
};
cv.onpointermove = (e) => {
  if (!drag || drag[4] !== e.pointerId) return;
  center = [
    drag[2] + (drag[0] - e.clientX) / z,
    drag[3] + (drag[1] - e.clientY) / z,
  ];
  schedule();
};
cv.onpointercancel = () => (drag = null);
cv.onpointerup = (e) => {
  if (!drag || drag[4] !== e.pointerId) return;
  if (Math.hypot(drag[0] - e.clientX, drag[1] - e.clientY) < 6) {
    let r = cv.getBoundingClientRect();
    choose(
      {
        p: [
          center[0] + (e.clientX - r.left - w / 2) / z,
          center[1] + (e.clientY - r.top - h / 2) / z,
        ].map(Math.round),
      },
      false,
    );
  }
  drag = null;
};
function zoom(m, x = w / 2, y = h / 2) {
  let a = z;
  z = Math.min(3, Math.max(0.013, z * m));
  center = [
    center[0] + (x - w / 2) * (1 / a - 1 / z),
    center[1] + (y - h / 2) * (1 / a - 1 / z),
  ];
  schedule();
}
cv.onwheel = (e) => {
  e.preventDefault();
  zoom(e.deltaY > 0 ? 0.8 : 1.25, e.offsetX, e.offsetY);
};
cv.onkeydown = (e) => {
  let d = {
    ArrowRight: [1, 0],
    ArrowLeft: [-1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[e.key];
  if (d) {
    e.preventDefault();
    choose(
      { p: (pin?.p || center).map((v, i) => Math.round(v + (20 * d[i]) / z)) },
      false,
    );
  }
};
const clean = (s) =>
  s
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/улица|проспект|ул\.|пр\./g, "")
    .replace(/[.,\s—-]+/g, " ")
    .trim();
let idx = Object.entries(addresses).map(([s, a]) => [clean(s), s, a]);
function lookup(q) {
  q = clean(q);
  if (!q) return [];
  if (q.length < 2) return [];
  let m = q.match(/^(.+?)\s+(\d+\S*)$/),
    street = m ? m[1] : q,
    num = m ? m[2] : "";
  let out = [];
  for (let [k, s, a] of idx)
    if (k.includes(street)) {
      for (let [no, x, y] of a) {
        if (num && !no.toLowerCase().startsWith(num)) continue;
        let name = s + " " + no;
        if (
          !out.some(
            (p) => p.name === name && Math.hypot(p.p[0] - x, p.p[1] - y) < 45,
          )
        )
          out.push({
            name,
            p: [x, y],
            rank:
              (k === street ? 0 : 1) +
              (num && no.toLowerCase() !== num ? 3 : 0),
          });
        if (out.length > 60 && !num) break;
      }
    }
  return out.sort((a, b) => a.rank - b.rank).slice(0, 7);
}
function hideSearch() {
  $("matches").hidden = true;
  $("address").blur();
  $("address").value = "";
  $("clear").hidden = true;
}
function find() {
  let q = $("address").value,
    r = $("matches");
  $("clear").hidden = !q;
  r.hidden = false;
  let found = q.trim()
    ? lookup(q)
    : [
        ...(home ? [home] : []),
        { name: "Гоголя 129", p: [1639, -994], demo: true },
        ...lookup("Киевская 100").slice(0, 1),
      ];
  r.innerHTML = found.length
    ? ""
    : "<p>" +
      t(
        "Try Cyrillic, e.g. Гоголя 129, or tap the map.",
        "Проверь написание или укажи точку на карте.",
      ) +
      "</p>";
  found.forEach((p) => {
    let b = document.createElement("button");
    b.innerHTML =
      icon("pin") +
      esc(nameOf(p)) +
      (p === home ? " · " + t("Saved", "Сохранено") : "");
    b.onclick = () => choose(p);
    r.append(b);
  });
}
$("address").onfocus = find;
$("address").onclick = find;
$("address").oninput = find;
$("address").onkeydown = (e) => {
  if (e.key === "Enter") $("matches").querySelector("button")?.click();
  if (e.key === "Escape") hideSearch();
};
$("clear").onclick = () => {
  hideSearch();
  $("address").focus();
  find();
};
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest(".search") && !$("matches").hidden) hideSearch();
});
$("gps").onclick = () => {
  if (!navigator.geolocation)
    return msg(t("Tap the map to place a pin", "Выбери место на карте"));
  navigator.geolocation.getCurrentPosition(
    ({ coords: c }) => {
      if (c.accuracy > 65)
        return msg(
          t(
            "Low accuracy. Tap the map instead.",
            "Низкая точность. Поставь точку вручную.",
          ),
        );
      choose({
        p: [
          Math.round((c.longitude - 74.6) * 81650),
          Math.round((42.87 - c.latitude) * 111100),
        ],
      });
    },
    () =>
      msg(
        t(
          "Location unavailable. Tap the map.",
          "Геолокация недоступна. Выбери место на карте.",
        ),
      ),
    { enableHighAccuracy: true, timeout: 9000 },
  );
};
const wave =
  '<svg class="waves" preserveAspectRatio="none" viewBox="0 0 340 175"><g>' +
  Array.from(
    { length: 23 },
    (_, i) =>
      '<path d="M' +
      (90 + 8 * i) +
      " 210 Q " +
      (140 + 7 * i) +
      " " +
      (165 - i * 3) +
      " 255 " +
      (135 - i * 4) +
      " T380 " +
      (33 - 4 * i) +
      '" fill="none" stroke="white" stroke-opacity=".19" stroke-width="1.2"/>',
  ).join("") +
  "</g></svg>";
function showNotice(next) {
  n = next;
  put("manual", n.id ? null : n);
  if (pin?.demo && next.id !== 34494) pin = null;
  poly = zone(n.area);
  dlg.close();
  hideSearch();
  frame();
  panel();
  paint();
  $("map").animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 380 });
}
function panel() {
  let k = classify(poly, pin?.p),
    same = home && pin && String(home.p) === String(pin.p);
  let states = {
    inside: [
      t("Inside the mapped area", "Точка внутри зоны"),
      t(
        "This pin lies within the estimated boundary. Confirm your building with the utility.",
        "По списку улиц точка внутри примерного контура. Уточни подключение дома у водоканала.",
      ),
    ],
    outside: [
      t("Outside the mapped area", "Точка за пределами зоны"),
      t(
        "This notice appears to cover another area. Other outages may apply.",
        "По этому объявлению точка вне контура. Возможны другие отключения.",
      ),
    ],
    edge: [
      t("Close to the boundary", "Рядом с границей"),
      t(
        "Within 65 m of an estimated edge. Check the side of the street with the utility.",
        "До расчётной границы менее 65 м. Уточни сторону улицы у водоканала.",
      ),
    ],
    unknown: [
      t("Boundary unclear", "Граница не определена"),
      t(
        "These streets do not form a supported four-sided area. Check the source or call 1533.",
        "Из списка улиц не удаётся построить поддерживаемый контур. Проверь источник или позвони 1533.",
      ),
    ],
    pick: [
      t("Check your address", "Проверь свой адрес"),
      t(
        "Tap the map or type an address in Cyrillic.",
        "Нажми на карту или введи адрес на кириллице.",
      ),
    ],
  };
  $("legend").innerHTML = poly
    ? "<i></i>" + t("Estimated outage area", "Примерная зона")
    : "? " + t("No reliable outline", "Нет точного контура");
  $("panel").innerHTML =
    '<div class="spread"><h1>' +
    t("Water outage", "Отключение воды") +
    "</h1>" +
    btn("change", "down", t("Change", "Выбрать"), "compact ice") +
    "</div>" +
    '<div class="hero">' +
    wave +
    '<div class="spread"><span class="tag"><i class="dot"></i>' +
    status(n) +
    '</span><span class="date">' +
    localDate(n.date) +
    '</span></div><div class="hours">' +
    n.a +
    " – " +
    n.b +
    '</div><div class="spread"><span class="row">' +
    icon("watch") +
    Number(duration(n).toFixed(2)) +
    t(" hrs", " ч") +
    "</span>" +
    (n.id
      ? '<a href="' +
        source(n) +
        '" target="_blank" rel="noopener">' +
        t("City notice", "Мэрия") +
        icon("arrow") +
        "</a>"
      : t("Pasted text", "Из текста")) +
    "</div></div>" +
    '<div class="result ' +
    k +
    '" role="status"><div class="spread"><span class="tag">' +
    icon("pin") +
    (pin?.demo
      ? t("Sample pin", "Пример")
      : same
        ? t("Saved pin", "Сохранено")
        : t("Your pin", "Твоя точка")) +
    "</span>" +
    (pin
      ? btn(
          "save",
          same ? "tick" : "save",
          same ? t("Forget", "Удалить") : t("Save pin", "Сохранить"),
          "mini",
        )
      : "") +
    "</div>" +
    (pin ? '<b class="who">' + esc(nameOf(pin)) + "</b>" : "") +
    "<h2>" +
    states[k][0] +
    "</h2><p>" +
    states[k][1] +
    "</p>" +
    (k === "unknown" || k === "edge" ? util : "") +
    (pin && !pin.name
      ? "<small>" +
        (42.87 - pin.p[1] / 111100).toFixed(5) +
        ", " +
        (74.6 + pin.p[0] / 81650).toFixed(5) +
        "</small>"
      : "") +
    "</div>" +
    '<div class="area sep pad"><div class="spread"><b>' +
    t("Boundary streets", "Улицы из объявления") +
    "</b>" +
    btn("paste", "edit", t("Paste notice", "Вставить текст"), "mini") +
    '</div><div style="margin-top:8px">' +
    esc(displayArea(n.area)) +
    "</div></div>" +
    '<div class="actions">' +
    btn(
      "plan",
      "check",
      t("Preparation checklist", "Как подготовиться"),
      "blue",
    ) +
    btn("share", "share", t("Share notice", "Поделиться"), "square", true) +
    "</div>";
  $("change").onclick = list;
  $("plan").onclick = plan;
  $("share").onclick = share;
  $("paste").onclick = insert;
  if (pin)
    $("save").onclick = () => {
      let q = same ? null : { p: pin.p, name: pin.name };
      if (!put("home", q))
        return msg(t("Storage unavailable", "Хранилище недоступно"));
      home = q;
      pin = q || (pin?.name === "Гоголя 129" ? { ...pin, demo: true } : pin);
      panel();
      msg(
        q
          ? t("Pin saved on this device", "Точка сохранена на этом устройстве")
          : t("Saved pin removed", "Точка удалена"),
      );
    };
}
function modal(title, body) {
  dlg.innerHTML =
    '<div class="stack"><div class="spread"><h2>' +
    title +
    "</h2>" +
    btn("x", "close", t("Close", "Закрыть"), "", true) +
    "</div>" +
    body +
    "</div>";
  $("x").onclick = () => dlg.close();
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
dlg.onclick = (e) => {
  if (e.target === dlg && e.clientX < dlg.getBoundingClientRect().left)
    dlg.close();
};
function list() {
  modal(
    t("City notices", "Объявления"),
    btn("add", "plus", t("Paste a notice", "Вставить объявление"), "blue") +
      "<p>" +
      t(
        "Bishkek time · Archive entries are past events.",
        "Время Бишкека · В архиве прошедшие события.",
      ) +
      "</p>" +
      notices
        .map(
          (v, i) =>
            '<button id="n' +
            i +
            '" class="noticeRow card ' +
            (n === v ? "ice" : "") +
            '"><span>' +
            status(v) +
            " · " +
            localDate(v.date) +
            "</span><b>" +
            v.a +
            " – " +
            v.b +
            "</b><small>" +
            esc(displayArea(v.area)) +
            "</small></button>",
        )
        .join("") +
      "<small>" +
      esc(
        sync ||
          t(
            "Offline examples. New notices can be pasted manually.",
            "Автономные примеры. Новые объявления можно вставить вручную.",
          ),
      ) +
      '</small><a class="link" href="https://www.bishkek.gov.kg/ru/post" target="_blank" rel="noopener">' +
      t("All city news ↗", "Все новости мэрии ↗") +
      "</a>",
  );
  notices.forEach((v, i) => ($("n" + i).onclick = () => showNotice(v)));
  $("add").onclick = insert;
}
function insert() {
  modal(
    t("Paste city text", "Текст объявления"),
    "<p>" +
      t(
        "Paste one Russian notice with a date, start and end times, and a single street boundary.",
        "Вставь одно объявление на русском с датой, двумя значениями времени и одним перечнем границ.",
      ) +
      '</p><textarea id="raw" rows="6" maxlength="6000" aria-label="Notice" placeholder="' +
      esc(template(archive[0])) +
      '"></textarea><div class="row">' +
      btn(
        "fill",
        "notice",
        t("Oct 7 example", "Пример 7 окт."),
        "ice compact",
      ) +
      btn(
        "unclear",
        "notice",
        t("Dec 15 example", "Пример 15 дек."),
        "ice compact",
      ) +
      '</div><p id="err" class="error" role="alert"></p>' +
      btn("run", "pin", t("Show on map", "Показать на карте"), "blue") +
      "<small>" +
      t(
        "Only four supported central street boundaries can be mapped. Check the parsed details against the original.",
        "Карта поддерживает четыре границы по улицам центра. Сверь результат с оригиналом.",
      ) +
      "</small>",
  );
  $("fill").onclick = () => ($("raw").value = template(archive[0]));
  $("unclear").onclick = () => ($("raw").value = template({...archive[1], area: displayArea(archive[1].area)}));
  $("run").onclick = () => {
    let v = parseNotice($("raw").value);
    if (!v) {
      $("err").textContent = t(
        "Cannot verify one same-day window. Check the official notice. Try the example format.",
        "Не удалось выделить один период в пределах дня. Сверься с мэрией. Попробуй формат примера.",
      );
      return;
    }
    let prev = notices.find((c) => template(c) === template(v) || (c.id === 34999 && template({...c, area: displayArea(c.area)}) === template(v)));
    if (!prev) notices.unshift(v);
    put("manual", prev?.id ? null : v);
    showNotice(prev || v);
  };
}
function plan() {
  let key =
      "list" +
      template(n)
        .split("")
        .reduce(
          (h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0,
          2166136261,
        ),
    a = get(key) || [],
    items = [
      t("Check the latest official notice", "Проверить свежие сообщения мэрии"),
      t(
        "Set aside drinking water for the household",
        "Запасти питьевую воду для семьи",
      ),
      t(
        "Plan water for meals and handwashing",
        "Предусмотреть воду для готовки и мытья рук",
      ),
      t(
        "Tell anyone who might miss the notice",
        "Предупредить соседей и близких",
      ),
    ];
  modal(
    t("Get ready", "Подготовка"),
    "<b>" +
      status(n) +
      " · " +
      localDate(n.date) +
      " · " +
      n.a +
      " – " +
      n.b +
      "</b><p>" +
      t(
        "A supply interruption by itself says nothing about water quality. Follow official instructions.",
        "Отключение само по себе не говорит о качестве воды. Следуй инструкциям городских служб.",
      ) +
      "</p>" +
      items
        .map(
          (s, i) =>
            '<label class="row card"><input id="ck' +
            i +
            '" type="checkbox" ' +
            (a[i] ? "checked" : "") +
            ">" +
            s +
            "</label>",
        )
        .join("") +
      '<div id="progress" role="status"></div>' +
      (past(n)
        ? "<small>" +
          t(
            "Archive example. Calendar export is available for upcoming notices.",
            "Архивный пример. Для будущих событий доступен экспорт в календарь.",
          ) +
          "</small>"
        : btn(
            "cal",
            "watch",
            t("Calendar · 2 hour reminder", "В календарь · за 2 часа"),
            "ice",
          )) +
      btn("tell", "share", t("Share notice", "Поделиться"), "blue"),
  );
  function count() {
    $("progress").textContent =
      a.filter(Boolean).length + " / 4 " + t("complete", "готово");
  }
  items.forEach(
    (s, i) =>
      ($("ck" + i).onchange = (e) => {
        a[i] = e.target.checked;
        if (!put(key, a))
          $("progress").textContent = t(
            "Session only",
            "Только на время сеанса",
          );
        else count();
      }),
  );
  count();
  if ($("cal")) $("cal").onclick = calendar;
  $("tell").onclick = share;
}
function calendar() {
  const iso = (x) =>
    new Date(x).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  let start = stamp(n, n.a),
    end = stamp(n, n.b);
  let txt = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Water Signal//Bishkek//EN",
    "BEGIN:VEVENT",
    "UID:" + start + "-" + end + "@watersignal.local",
    "DTSTAMP:" + iso(Date.now()),
    "DTSTART:" + iso(start),
    "DTEND:" + iso(end),
    "SUMMARY:" + t("Check planned water outage", "Проверить отключение воды"),
    ...(source(n) ? ["URL:" + source(n)] : []),
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Water Signal",
    "TRIGGER:-PT2H",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
  let a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([txt], { type: "text/calendar" }));
  a.download = "WaterSignal.ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function share() {
  let text =
    "Water Signal · " +
    status(n) +
    "\n" +
    localDate(n.date) +
    " · " +
    n.a +
    " – " +
    n.b +
    " · " +
    t("Bishkek", "Бишкек") +
    "\n" +
    displayArea(n.area) +
    "\n" +
    (source(n) || t("Unverified text", "Непроверенный текст")) +
    "\n" +
    t(
      "Check current details with the utility at 1533.",
      "Уточни актуальные данные по номеру 1533.",
    );
  modal(
    t("Share notice", "Поделиться"),
    "<p>" +
      t(
        "Includes the boundary text. Your pin is omitted. Review before sharing.",
        "Включён текст границ без сохранённой точки. Проверь перед отправкой.",
      ) +
      '</p><textarea rows="8" id="out" aria-label="Text">' +
      esc(text) +
      "</textarea>" +
      btn("copy", "share", t("Copy message", "Скопировать"), "blue") +
      '<small id="done" role="status"></small>',
  );
  $("copy").onclick = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText($("out").value);
      ok = true;
    } catch {
      $("out").select();
      ok = document.execCommand("copy");
    }
    $("done").textContent = ok
      ? t("Copied", "Скопировано")
      : t("Select and copy the text above", "Выдели и скопируй текст");
  };
}
function help() {
  modal(
    t("How it works", "Как это работает"),
    "<p>" +
      t(
        "Choose a dated example or paste a new notice. Tap the map to move the pin, type a Cyrillic address or use location. Save one pin for this browser. Arrow keys move the pin when the map has focus.",
        "Выбери дату или вставь текст. Нажми на карту, введи адрес или используй геолокацию. Сохрани одну точку в браузере. На карте также работают стрелки клавиатуры.",
      ) +
      "</p><p>" +
      t(
        "Estimates use two north–south and two east–west boundaries. Within 65 m, verify with the utility. This margin is a design choice. Addresses can be missing or duplicated. The pin does not establish service to a building.",
        "Модель использует две продольные и две поперечные границы. Буфер 65 м выбран для прототипа. Адреса могут отсутствовать или повторяться. Точное подключение дома знает водоканал.",
      ) +
      "</p><details><summary>" +
      t("Supported street sections", "Участки улиц в центре") +
      "</summary><p>" +
      H.concat(V)
        .map((q) => q[1])
        .join(" · ") +
      "</p></details><p>" +
      t(
        "The last pasted notice, checklist and saved pin stay in this browser. No account. No background push alerts. Check the city for changes.",
        "Последнее объявление, список и сохранённая точка хранятся в браузере. Без регистрации и фоновых уведомлений. Проверяй изменения у мэрии.",
      ) +
      "</p>" +
      util +
      '<a href="https://www.bishkek.gov.kg/ru/structures/object/7" target="_blank" rel="noopener">Бишкекводоканал ↗</a>' +
      btn(
        "reset",
        "close",
        t("Clear local Water Signal data", "Очистить данные Water Signal"),
        "ice",
      ),
  );
  $("reset").onclick = () => {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("ws1"))
        .forEach((k) => localStorage.removeItem(k));
    } catch {}
    location.reload();
  };
}
function render() {
  document.documentElement.lang = ru ? "ru" : "en";
  $("city").innerHTML = icon("pin") + t(" Bishkek", " Бишкек");
  $("nav").innerHTML =
    btn("news", "notice", t("Notices", "Объявления")) +
    btn("saved", "home", t("My home", "Мой дом")) +
    btn("info", "help", t("Help", "Помощь"));
  $("news").onclick = list;
  $("info").onclick = help;
  $("saved").onclick = () => {
    if (home) choose(home);
    else {
      $("address").focus();
      msg(
        t(
          "Choose a point, then press Save pin",
          "Выбери точку и нажми «Сохранить»",
        ),
      );
    }
  };
  $("langs").innerHTML =
    btn("en", null, "EN", ru ? "" : "on") +
    btn("ru", null, "RU", ru ? "on" : "");
  for (let id of ["ru", "en"])
    $(id).onclick = () => {
      ru = id === "ru";
      put("ru", ru);
      hideSearch();
      render();
    };
  $("address").placeholder = t("Search · Гоголя 129", "Адрес · Гоголя 129");
  $("address").ariaLabel = t("Search address", "Поиск адреса");
  $("lens").innerHTML = icon("lens");
  $("gps").innerHTML = icon("gps");
  $("gps").title = t("Locate me", "Где я");
  $("gps").ariaLabel = $("gps").title;
  $("zoom").innerHTML =
    btn("plus", "plus", t("Zoom in", "Приблизить"), "", true) +
    btn("minus", "minus", t("Zoom out", "Отдалить"), "", true) +
    btn("fit", "focus", t("Fit area", "Вся зона"), "", true);
  $("plus").onclick = () => zoom(1.45);
  $("minus").onclick = () => zoom(0.69);
  $("fit").onclick = () => {
    frame();
    paint();
  };
  cv.ariaLabel = t(
    "Map of Bishkek. Click to set pin.",
    "Карта Бишкека. Нажми для выбора точки.",
  );
  $("foot").innerHTML =
    "<span>" +
    t(
      "Bishkek pilot · Tap the map to check a location. Estimates only.",
      "Пилот в Бишкеке · Нажми на карту для проверки. Границы примерные.",
    ) +
    '</span><a target="_blank" rel="noopener" href="https://www.bishkek.gov.kg/ru/post">' +
    t("Latest city news ↗", "Новости мэрии ↗") +
    "</a>";
  panel();
  if (w) paint();
}
let manual = get("manual");
if (manual && manual.date && manual.area) {
  if (pin?.demo) pin = null;
  notices.unshift(manual);
  n = manual;
  poly = zone(n.area);
}
render();
resize();
new ResizeObserver(resize).observe(cv);
document.fonts.ready.then(paint);
if (/^https?:$/.test(location.protocol))
  fetch("feed.json", { cache: "no-store" })
    .then((r) => r.json())
    .then((f) => {
      sync =
        t("City index checked ", "Новости проверены ") +
        new Date(f.checked).toLocaleString(ru ? "ru" : "en", {
          timeZone: "Asia/Bishkek",
        }) +
        t(
          " · Partial coverage. Check city updates.",
          " · Охват неполный. Сверь с мэрией.",
        );
      let extra = f.news.filter(
        (q) =>
          /^\d+$/.test(q.id) &&
          !notices.some((v) => v.id == q.id) &&
          parseNotice(template(q)),
      );
      notices.unshift(...extra);
      let next =
        extra
          .filter((q) => !past(q))
          .sort((a, b) => stamp(a, a.a) - stamp(b, b.a))
          .find((q) =>
            home ? classify(zone(q.area), home.p) !== "outside" : true,
          ) || extra.filter((q) => !past(q)).at(-1);
      if (
        next &&
        n === archive[0] &&
        !dlg.open &&
        Date.now() - Date.parse(f.checked) < 36 * 3600000
      )
        showNotice(next);
      if (
        home &&
        next &&
        Date.now() - Date.parse(f.checked) < 36 * 3600000 &&
        classify(zone(next.area), home.p) !== "outside"
      )
        msg(
          t(
            "Check a new notice for your saved pin",
            "Проверь новое объявление для своего дома",
          ),
        );
    })
    .catch(() => {});
