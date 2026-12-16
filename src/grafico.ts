import { DEMO, simular } from "./habitat.ts";
// Estoques ao longo do tempo, SVG determinístico gerado pelo próprio código.
export function graficoSvg(): string {
  const r = simular(DEMO);
  const W = 960, H = 480, ml = 70, mr = 30, mt = 60, mb = 56;
  const maxDia = Math.max(...r.serie.map((d) => d.dia));
  const series: [string, string, (d: (typeof r.serie)[0]) => number, number][] = [
    ["água (L)", "#4db8ff", (d) => d.agua_l, DEMO.agua_l],
    ["comida (kg)", "#7ed957", (d) => d.comida_kg, DEMO.comida_kg],
    ["oxigênio (kg)", "#ffb84e", (d) => d.oxigenio_kg, DEMO.oxigenio_kg],
  ];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n`;
  s += `<rect width="100%" height="100%" fill="#1c0f0a"/>\n`;
  s += `<text x="${ml}" y="36" font-family="Georgia,serif" font-size="24" fill="#ffd9b0">ARA 977 — estoques do habitat simulado (% do inicial)</text>\n`;
  s += `<rect x="${ml}" y="${mt}" width="${W - ml - mr}" height="${H - mt - mb}" fill="#2a1810" stroke="#8a5a3a"/>\n`;
  for (const pct of [0, 25, 50, 75, 100]) {
    const y = mt + (100 - pct) / 100 * (H - mt - mb);
    s += `<line x1="${ml}" y1="${y.toFixed(1)}" x2="${W - mr}" y2="${y.toFixed(1)}" stroke="#4a2c1a"/><text x="18" y="${(y + 4).toFixed(1)}" font-family="monospace" font-size="12" fill="#d8a878">${pct}%</text>\n`;
  }
  series.forEach(([nome, cor, valor, inicial], i) => {
    const pts = r.serie.map((d) => `${(ml + d.dia / maxDia * (W - ml - mr)).toFixed(1)},${(mt + (1 - valor(d) / inicial) * (H - mt - mb)).toFixed(1)}`).join(" ");
    s += `<polyline fill="none" stroke="${cor}" stroke-width="2.4" points="${pts}"/>\n`;
    s += `<text x="${ml + i * 220}" y="${H - 18}" font-family="monospace" font-size="14" fill="${cor}">— ${nome}</text>\n`;
  });
  s += `<text x="${W - mr - 330}" y="${mt + 24}" font-family="monospace" font-size="14" fill="#ffd9b0">autonomia simulada: ${r.autonomia_dias} dias · gargalo: ${r.gargalo}</text>\n`;
  s += `</svg>\n`;
  return s;
}
