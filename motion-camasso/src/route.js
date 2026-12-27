// Trajeto do carro até o cliente
export const CORNER_Z = -248, R = 9, STOP_X = -22;
export const LEG1 = -CORNER_Z - R, ARC = R * Math.PI / 2, TOTAL = LEG1 + ARC + (-R - STOP_X);
// posição e direção a d metros da largada (d negativo = antes dela)
export function path(d) {
  if (d <= LEG1) return { x: 0, z: -d, turn: 0 };
  if (d <= LEG1 + ARC) {
    const a = (d - LEG1) / R;
    return { x: -R + R * Math.cos(a), z: CORNER_Z + R - R * Math.sin(a), turn: a };
  }
  return { x: -R - (d - LEG1 - ARC), z: CORNER_Z, turn: Math.PI / 2 };
}
