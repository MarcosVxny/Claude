/** Mini-renderizador de desenho técnico em linha (canvas 2D com projeção 3D). Sem biblioteca. */
export type V3 = [number, number, number];
export type Poly = { pts: V3[]; closed?: boolean; color?: string; width?: number; dash?: number[]; fill?: string; alpha?: number; group?: number; /** só preenchimento, pintado antes de todos os traços (cor da pulseira, QR) */ under?: boolean };
export type Label = { p: V3; text: string; align?: CanvasTextAlign; color?: string; size?: number; weight?: number; alpha?: number; group?: number; dy?: number; /** gira o texto (rad), para seguir a pulseira em pé no celular */ rot?: number; font?: string };
export type Cam = { yaw: number; pitch: number; scale: number; D: number; cy?: number; roll?: number };

export const INK = "#0b7a45";
export const HL = "#00a651";
export const DIMC = "#1fbf5f";
export const TXT = "#3f524d";

export function projector(cam: Cam, W: number, H: number) {
  const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const cr = Math.cos(cam.roll ?? 0), sr = Math.sin(cam.roll ?? 0);
  return (p: V3): [number, number] => {
    const x = p[0] * cy + p[2] * sy;
    const z1 = -p[0] * sy + p[2] * cy;
    const y = p[1] * cp - z1 * sp;
    const z = p[1] * sp + z1 * cp;
    const k = (cam.scale * cam.D) / (cam.D - z);
    const qx = x * k, qy = -y * k;
    return [W / 2 + qx * cr - qy * sr, H / 2 + (cam.cy ?? 0) + qx * sr + qy * cr];
  };
}

/** Desenha polilinhas (com "traço se desenhando" pelo progresso 0..1) e textos. */
export function draw(ctx: CanvasRenderingContext2D, W: number, H: number, polys: Poly[], labels: Label[], cam: Cam, progress = 1, hl = 0) {
  const P = projector(cam, W, H);
  ctx.clearRect(0, 0, W, H);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const total = polys.reduce((n, p) => n + (p.under ? 0 : p.pts.length), 0);
  let budget = progress * total;
  const fillA = Math.max(0, (progress - 0.6) / 0.4);
  if (fillA > 0)
    for (const pl of polys) {
      if (!pl.under || !pl.fill) continue;
      ctx.globalAlpha = (pl.alpha ?? 1) * fillA;
      ctx.fillStyle = pl.fill;
      ctx.beginPath();
      pl.pts.map(P).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fill();
    }
  for (const pl of polys) {
    if (pl.under) continue;
    if (budget <= 0) break;
    const n = pl.pts.length;
    const use = Math.min(n, budget);
    budget -= n;
    const sp = pl.pts.map(P);
    const dim = hl && pl.group && pl.group !== hl;
    const on = hl && pl.group === hl;
    const a = (pl.alpha ?? 1) * (dim ? 0.25 : 1);
    if (a <= 0.01) continue;
    if (pl.fill && use >= n) {
      ctx.globalAlpha = a * fillA;
      ctx.fillStyle = pl.fill;
      ctx.beginPath();
      sp.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fill();
    }
    if (pl.width === 0) continue;
    ctx.globalAlpha = a;
    ctx.strokeStyle = on ? HL : pl.color ?? INK;
    ctx.lineWidth = (pl.width ?? 1.3) + (on ? 0.9 : 0);
    ctx.setLineDash(pl.dash ?? []);
    ctx.beginPath();
    const whole = Math.floor(use);
    for (let i = 0; i < whole; i++) (i ? ctx.lineTo(sp[i][0], sp[i][1]) : ctx.moveTo(sp[i][0], sp[i][1]));
    if (whole < n && whole > 0) {
      const f = use - whole;
      const [x0, y0] = sp[whole - 1], [x1, y1] = sp[whole];
      ctx.lineTo(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f);
    }
    if (pl.closed && use >= n) ctx.closePath();
    ctx.stroke();
  }
  ctx.setLineDash([]);
  const la = Math.max(0, (progress - 0.7) / 0.3);
  for (const l of labels) {
    const dim = hl && l.group && l.group !== hl;
    const a = (l.alpha ?? 1) * la * (dim ? 0.3 : 1);
    if (a <= 0.01) continue;
    const [x, y] = P(l.p);
    ctx.globalAlpha = a;
    ctx.fillStyle = hl && l.group === hl ? HL : l.color ?? TXT;
    ctx.font = `${l.weight ?? 500} ${l.size ?? 12.5}px ${l.font ?? "Inter, system-ui, sans-serif"}`;
    ctx.textAlign = l.align ?? "center";
    ctx.textBaseline = "middle";
    if (l.rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(l.rot);
      ctx.fillText(l.text, 0, l.dy ?? 0);
      ctx.restore();
      continue;
    }
    l.text.split("\n").forEach((line, i, arr) => ctx.fillText(line, x, y + (l.dy ?? 0) + (i - (arr.length - 1) / 2) * ((l.size ?? 12.5) * 1.25)));
  }
  ctx.globalAlpha = 1;
}

/** Cota: linhas de chamada + linha com setas, em um plano (pontos já em 3D). */
export function dimLine(a: V3, b: V3, off: V3, alpha = 1, color = DIMC): Poly[] {
  const A: V3 = [a[0] + off[0], a[1] + off[1], a[2] + off[2]];
  const B: V3 = [b[0] + off[0], b[1] + off[1], b[2] + off[2]];
  const e = (p: V3, k: number): V3 => [p[0] + off[0] * k, p[1] + off[1] * k, p[2] + off[2] * k];
  return [
    { pts: [e(a, 0.15), e(a, 1.25)], color, width: 1, alpha },
    { pts: [e(b, 0.15), e(b, 1.25)], color, width: 1, alpha },
    { pts: [A, B], color, width: 1.2, alpha },
  ];
}
