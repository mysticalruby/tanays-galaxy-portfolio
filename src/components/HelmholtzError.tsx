// Week 2, Eq. 15. Solve the tridiagonal linear FEM system (K - k² M)u = f.
// The two boundary values stay zero. This is the direct check of the spectral sum.
function errorCurve() {
  const length = 10, source = 3, k = 0.5, n = 64;
  const h = length / n;
  const off = -1 / h - k * k * h / 6;
  const diag = Array<number>(n + 1).fill(2 / h - k * k * 2 * h / 3);
  const u = Array<number>(n + 1).fill(0);
  for (let i = 1; i < n; i++) {
    u[i] = Math.max(0, 1 - Math.abs(i - source / h));
    if (i > 1) {
      diag[i] -= off * off / diag[i - 1];
      u[i] -= off * u[i - 1] / diag[i - 1];
    }
  }
  for (let i = n - 1; i > 0; i--) {
    u[i] = (u[i] - off * u[i + 1]) / diag[i];
  }

  return Array.from({ length: 401 }, (_, j) => {
    const x = length * j / 400;
    const i = Math.min(n - 1, Math.floor(x / h));
    const t = x / h - i;
    const approx = u[i] * (1 - t) + u[i + 1] * t;
    const exact = Math.sin(k * Math.min(x, source)) * Math.sin(k * (length - Math.max(x, source)))
      / (k * Math.sin(k * length));
    return `${(68 + 52 * x).toFixed(2)},${(200 - 5000 * Math.abs(approx - exact)).toFixed(2)}`;
  }).join(" ");
}

export function HelmholtzError() {
  return (
    <figure>
      <svg viewBox="0 0 620 250" className="block w-full font-mono text-text-primary" role="img"
        aria-label="Absolute error in the Helmholtz approximation peaks at 0.0275 at the point source x equals 3.">
        <g fill="currentColor" fontSize="17">
          <text x="68" y="24">Absolute error</text>
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <line x1="68" x2="588" y1={200 - 50*i} y2={200 - 50*i} stroke="currentColor" opacity=".2" />
              <text x="58" y={206 - 50*i} textAnchor="end">{(i / 100).toFixed(2)}</text>
            </g>
          ))}
          {[0, 2, 4, 6, 8, 10].map(x => (
            <text key={x} x={68 + 52*x} y="226" textAnchor="middle">{x}</text>
          ))}
          <text x="328" y="246" textAnchor="middle">Position x</text>
        </g>
        <g className="text-gold">
          <line x1="224" x2="224" y1="42" y2="200" stroke="currentColor" strokeDasharray="4 5" />
          <text x="224" y="35" fill="currentColor" fontSize="17">Source at x = 3</text>
          <polyline points={errorCurve()} fill="none" stroke="currentColor" strokeWidth="2.5" />
        </g>
      </svg>
      <figcaption className="mt-3 text-sm leading-6 text-text-muted">
        Absolute difference between the exact solution and a direct finite element solve
        with k = 0.5. The plot samples 401 positions. The report evaluates 20,001.
      </figcaption>
    </figure>
  );
}
