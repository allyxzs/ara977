import { test } from "node:test";
import assert from "node:assert/strict";
import { DEMO, simular } from "../src/habitat.ts";
import { graficoSvg } from "../src/grafico.ts";
test("demo tem autonomia e gargalo coerentes", () => {
  const r = simular(DEMO);
  assert.equal(r.simulacao, true);
  assert.ok(r.autonomia_dias > 0 && r.autonomia_dias <= DEMO.dias);
  assert.ok(r.serie.length > 5);
});
test("mais reciclagem = menos perda de água", () => {
  const a = simular({ ...DEMO, reciclagem_agua_pct: 80 });
  const b = simular({ ...DEMO, reciclagem_agua_pct: 95 });
  assert.ok(b.agua_liquida_l_dia < a.agua_liquida_l_dia);
});
test("estufa maior alivia a comida", () => {
  const sem = simular({ ...DEMO, estufa_kg_dia: 0 });
  const com = simular({ ...DEMO, estufa_kg_dia: 3 });
  assert.ok(com.comida_liquida_kg_dia < sem.comida_liquida_kg_dia);
});
test("energia negativa gera alerta e derruba O2", () => {
  const r = simular({ ...DEMO, geracao_kwh_dia: 80 });
  assert.ok(r.saldo_energia_kwh_dia < 0);
  assert.ok(r.alertas.some((a) => a.includes("energia")));
});
test("estoque pequeno vira gargalo", () => {
  const r = simular({ ...DEMO, agua_l: 100, reciclagem_agua_pct: 50 });
  assert.equal(r.gargalo, "água");
  assert.ok(r.autonomia_dias < 30);
});
test("validação recusa entrada ruim", () => {
  assert.throws(() => simular({ ...DEMO, tripulantes: 0 }));
  assert.throws(() => simular({ ...DEMO, reciclagem_agua_pct: 120 }));
});
test("grafico determinístico", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("habitat simulado"));
});
