export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = t => t * t * (3 - 2 * t);
export const span = (p, a, b) => smooth(clamp((p - a) / (b - a)));
// valor (número ou vetor) que passa por [instante, valor] com partida e chegada suaves
export function track(t, keys) {
  let i = 0; while (i < keys.length - 1 && t > keys[i + 1][0]) i++;
  const [t0, a] = keys[i], [t1, b] = keys[Math.min(i + 1, keys.length - 1)], k = t1 > t0 ? span(t, t0, t1) : 1;
  return Array.isArray(a) ? a.map((v, j) => v + (b[j] - v) * k) : a + (b - a) * k;
}
// interpolação monotônica (sem tranco nos pontos-chave)
export function curve(keys) {
  const n = keys.length, s = [], m = [];
  for (let i = 0; i < n - 1; i++) s[i] = (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]);
  for (let i = 0; i < n; i++) m[i] = i === 0 || i === n - 1 || s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]);
  return p => {
    if (p <= keys[0][0]) return keys[0][1];
    if (p >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0; while (p > keys[i + 1][0]) i++;
    const h = keys[i + 1][0] - keys[i][0], t = (p - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return keys[i][1] * (2 * t3 - 3 * t2 + 1) + m[i] * h * (t3 - 2 * t2 + t) + keys[i + 1][1] * (-2 * t3 + 3 * t2) + m[i + 1] * h * (t3 - t2);
  };
}
