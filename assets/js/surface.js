// Separable eigenvectors of the Cartesian product of two path graphs.
const surface = document.querySelector('#surface');
const mode = document.querySelector('#mode');
const size = 61;
const wave = (i, k) => Math.cos(Math.PI * k * (i + 0.5) / size);

function draw() {
  const k = Number(mode.value);
  mode.nextElementSibling.value = String(k).padStart(2, '0');
  const point = (i, j) => {
    const z = wave(i, k) * wave(j, 2);
    const x = 280 + (i - j) * 4.4;
    const y = 200 + (i + j - 60) * 1.85 - z * 82;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  };
  const rows = [];
  for (let j = 0; j < size; j++) {
    const line = Array.from({length: size}, (_, i) => point(i, j));
    if (j) {
      const back = Array.from({length: size}, (_, i) => point(size - 1 - i, j - 1));
      rows.push(`<polygon points="${line.concat(back).join(' ')}" fill="var(--color-bg)"/>`);
      for (let i = 0; i < size; i += 2) {
        rows.push(`<path d="M${line[i]}L${point(i, j - 1)}" opacity=".45"/>`);
      }
    }
    rows.push(`<polyline points="${line.join(' ')}" fill="none" stroke-width="1.2"/>`);
  }
  surface.innerHTML = rows.join('');
}
mode.addEventListener('input', draw);
draw();
