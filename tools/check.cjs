const assert = require("node:assert/strict");
const fs = require("node:fs");
const code = fs.readFileSync(__dirname + "/../src/engine.js", "utf8");
const run = new Function(
  code + ";return {archive,zone,parseNotice,template,classify,duration}",
);
const { archive, zone, parseNotice, template, classify, duration } = run();
let passed = 0;
function check(a, b) {
  assert.deepEqual(a, b);
  passed++;
}
for (const n of archive) {
  let { id, ...v } = n;
  check(parseNotice(template(n)), v);
}
const poly = zone(archive[0].area),
  s = template(archive[0]);
check(classify(poly, [1639, -994]), "inside");
check(classify(poly, [0, 0]), "outside");
check(classify(poly, [1400, -800]), "edge");
check(classify(poly, null), "pick");
check(zone(archive[1].area), null);
check(classify(zone(archive[2].area), [-520, -479]), "inside");
check(duration(archive[0]), 11);
check(duration(archive[1]), 13);
check(zone("Киевская – ул. Ибраимова – ул. Гоголя – ул. Фрунзе"), null);
for (let v of [
  "",
  "отменено " + s,
  s + "\n- улица Исанова",
  s + s,
  s.replace("7 октября", "31 февраля"),
  s.replace("20:00", "25:00"),
  s.replace("20:00", "08:00"),
  s.replace("20:00", "20:65"),
])
  check(parseNotice(v), null);
console.log(passed + " checks passed");
