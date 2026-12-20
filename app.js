function periods(deg, L) {
  let a = 1,
    b = Math.cos((deg * Math.PI) / 360),
    p = 2 * Math.PI * Math.sqrt(L / 9.81);
  for (let i = 0; i < 12; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
  return [p / a, p];
}
function step(x, v, L, h = 1 / 240) {
  let k = (h * 9.81) / (2 * L);
  v -= k * Math.sin(x);
  x += h * v;
  return [x, v - k * Math.sin(x)];
}
if (typeof document === "undefined") module.exports = { step, periods };
else {
  const $ = (id) => document.getElementById(id);
  let x, v, x0, L, p, t, running, last, extra;
  function draw() {
    for (let [id, q] of [
      ["real", x],
      ["approx", x0 * Math.cos((2 * Math.PI * t) / p)],
    ])
      $(id).setAttribute(
        "transform",
        "rotate(" + (-q * 180) / Math.PI + " 200 185)",
      );
    $("clock").textContent = t.toFixed(2) + " s";
  }
  function reset() {
    let d = +$("angle").value;
    L = $("len").value / 100;
    x0 = x = (d * Math.PI) / 180;
    t = v = extra = 0;
    running = false;
    $("play").textContent = "Start";
    let [q, u] = periods(d, L);
    p = u;
    $("T").textContent = q.toFixed(4) + " s";
    $("P").textContent = p.toFixed(4) + " s";
    $("delay").textContent = "+" + ((q - p) * 10).toFixed(3) + " s";
    $("deg").textContent = d + "°";
    $("meters").textContent = L.toFixed(1) + " m";
    $("note").textContent =
      "One cycle takes " +
      ((q / p - 1) * 100).toFixed(3) +
      "% longer than predicted. " +
      (d > 90
        ? "Assumes a rigid rod."
        : "Try changing length. Does the percentage change?");
    draw();
  }
  function frame(now) {
    if (running) {
      extra += Math.min(0.1, (now - last) / 1000);
      while (extra >= 1 / 240) {
        [x, v] = step(x, v, L);
        t += 1 / 240;
        extra -= 1 / 240;
      }
      draw();
    }
    last = now;
    requestAnimationFrame(frame);
  }
  $("small").onclick = () => {
    $("angle").value = 5;
    reset();
  };
  $("wide").onclick = () => {
    $("angle").value = 120;
    reset();
  };
  $("angle").oninput = $("len").oninput = $("reset").onclick = reset;
  $("play").onclick = () => {
    running = !running;
    $("play").textContent = running ? "Pause" : "Resume";
  };
  reset();
  requestAnimationFrame(frame);
}
