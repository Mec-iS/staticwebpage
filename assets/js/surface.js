(() => {
  const surface = document.querySelector('#surface');
  const mode = document.querySelector('#mode');
  const toggle = document.querySelector('#plate-motion');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const size = 61;
  const wave = (i, k) => Math.cos(Math.PI * k * (i + 0.5) / size);
  const range = Array.from({length: size}, (_, i) => i);
  let amplitude, frame, previous, elapsed = 0;
  let playing = !motion.matches;
  let visible = false;

  // Keep the SVG elements stable and batch the cross wires into one path per row.
  function path(fill, opacity, width) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    element.setAttribute('fill', fill);
    element.setAttribute('opacity', opacity);
    element.setAttribute('stroke-width', width);
    surface.append(element);
    return element;
  }
  const rows = range.map(j => ({
    face: j && path('var(--color-bg)', 1, .75),
    wires: j && path('none', .45, .75),
    edge: path('none', 1, 1.2),
    height: wave(j, 2) * 82,
    x: range.map(i => (280 + (i - j) * 4.4).toFixed(1) + ',')
  }));
  let profile;
  function draw() {
    const scale = amplitude ? amplitude((elapsed % 6400) / 6400) : 1;
    let back;
    rows.forEach((row, j) => {
      const height = row.height * scale;
      const line = row.x.map((x, i) =>
        x + (200 + (i + j - 60) * 1.85 - height * profile[i]).toFixed(1));
      const edge = 'M' + line.join(' ');
      if (j) {
        let wires = '';
        for (let i = 0; i < size; i += 2) wires += `M${line[i]}L${back[i]}`;
        row.wires.setAttribute('d', wires);
        row.face.setAttribute('d', edge + 'L' + back.reverse().join(' ') + 'Z');
      }
      row.edge.setAttribute('d', edge);
      back = line;
    });
  }
  function selectMode() {
    mode.nextElementSibling.value = mode.value.padStart(2, '0');
    profile = range.map(i => wave(i, Number(mode.value)));
    elapsed = 0;
    draw();
  }
  mode.addEventListener('input', selectMode);
  selectMode();

  function tick(now) {
    if (previous === undefined) previous = now;
    if (now - previous >= 1000 / 30 - 1) {
      elapsed += now - previous;
      previous = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = undefined;
    toggle.textContent = playing ? 'Pause' : 'Play';
    if (amplitude && playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  toggle.addEventListener('click', () => { playing = !playing; sync(); });
  motion.addEventListener('change', () => {
    playing = !motion.matches;
    selectMode();
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(surface.ownerSVGElement);

  fetch('/assets/js/plate.wasm')
    .then(response => response.arrayBuffer())
    .then(bytes => WebAssembly.instantiate(bytes))
    .then(({instance}) => {
      amplitude = instance.exports.amplitude;
      toggle.hidden = false;
      sync();
    })
    .catch(() => { /* The still plate and mode slider work without WebAssembly. */ });
})();
