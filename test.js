const { step, periods } = require("./app"),
  assert = require("node:assert");
let worst = 0;
for (let L of [0.2, 1, 3])
  for (let d of [1, 5, 45, 75, 90, 120, 170]) {
    let x = (d * Math.PI) / 180,
      v = 0,
      i = 0,
      prev;
    while (x > 0 && i < 4000) {
      prev = x;
      [x, v] = step(x, v, L);
      i++;
    }
    assert(x <= 0);
    let q = (4 * (i - 1 + prev / (prev - x))) / 240,
      [T, P] = periods(d, L);
    assert(T > P);
    worst = Math.max(worst, Math.abs(q / T - 1));
  }
assert(worst < 0.001);
console.log({ worst }, periods(5, 1), periods(120, 1));
