// ARA 977 — Colonização Espacial.
// SIMULAÇÃO ROTULADA: habitat fictício com consumos médios de brinquedo.
// Não projeta missão real, não substitui engenharia de suporte de vida e
// nenhum número aqui deve guiar decisão de verdade fora da sala de aula.
export interface Entrada {
  tripulantes: number;
  dias: number;
  agua_l: number;
  comida_kg: number;
  oxigenio_kg: number;
  reciclagem_agua_pct: number; // 0–100
  estufa_kg_dia: number; // comida produzida por dia
  geracao_kwh_dia: number;
  consumo_base_kwh_dia: number;
}
export const DEMO: Entrada = {
  tripulantes: 6, dias: 540, agua_l: 4200, comida_kg: 2600, oxigenio_kg: 900,
  reciclagem_agua_pct: 93, estufa_kg_dia: 1.1, geracao_kwh_dia: 240, consumo_base_kwh_dia: 150,
};
// Consumos de brinquedo por pessoa/dia (ordens de grandeza didáticas).
export const CONSUMO = { aguaL: 3.0, comidaKg: 0.62, oxigenioKg: 0.84, energiaKwh: 6 };
export interface DiaEstoque { dia: number; agua_l: number; comida_kg: number; oxigenio_kg: number }
export interface Resultado {
  simulacao: true; aviso: string; autonomia_dias: number; gargalo: string;
  saldo_energia_kwh_dia: number; agua_liquida_l_dia: number; comida_liquida_kg_dia: number;
  alertas: string[]; serie: DiaEstoque[];
}
export function validar(e: Entrada): void {
  const pos: [string, number][] = [["tripulantes", e.tripulantes], ["dias", e.dias], ["geracao_kwh_dia", e.geracao_kwh_dia]];
  for (const [n, v] of pos) if (!Number.isFinite(v) || v <= 0) throw new Error(`campo ${n} deve ser positivo`);
  for (const [n, v] of [["agua_l", e.agua_l], ["comida_kg", e.comida_kg], ["oxigenio_kg", e.oxigenio_kg], ["estufa_kg_dia", e.estufa_kg_dia], ["consumo_base_kwh_dia", e.consumo_base_kwh_dia]] as [string, number][])
    if (!Number.isFinite(v) || v < 0) throw new Error(`campo ${n} não pode ser negativo`);
  if (e.reciclagem_agua_pct < 0 || e.reciclagem_agua_pct > 100) throw new Error("reciclagem_agua_pct deve estar entre 0 e 100");
  if (!Number.isInteger(e.tripulantes) || !Number.isInteger(e.dias)) throw new Error("tripulantes e dias devem ser inteiros");
}
export function simular(e: Entrada): Resultado {
  validar(e);
  const aguaDia = e.tripulantes * CONSUMO.aguaL * (1 - e.reciclagem_agua_pct / 100);
  const comidaDia = e.tripulantes * CONSUMO.comidaKg - e.estufa_kg_dia;
  const o2Dia = e.tripulantes * CONSUMO.oxigenioKg;
  // Eletrólise de brinquedo repõe 55% do O2 se houver energia sobrando.
  const energia = e.geracao_kwh_dia - e.consumo_base_kwh_dia - e.tripulantes * CONSUMO.energiaKwh;
  const o2Liquido = energia >= 0 ? o2Dia * 0.45 : o2Dia;
  let agua = e.agua_l, comida = e.comida_kg, o2 = e.oxigenio_kg;
  const serie: DiaEstoque[] = [{ dia: 0, agua_l: agua, comida_kg: comida, oxigenio_kg: o2 }];
  let autonomia = e.dias, gargalo = "nenhum dentro do período simulado";
  for (let dia = 1; dia <= e.dias; dia++) {
    agua -= aguaDia; comida -= comidaDia; o2 -= o2Liquido;
    if (dia % 30 === 0 || dia === e.dias) serie.push({ dia, agua_l: Math.max(0, agua), comida_kg: Math.max(0, comida), oxigenio_kg: Math.max(0, o2) });
    if (autonomia === e.dias && (agua < 0 || comida < 0 || o2 < 0)) {
      autonomia = dia - 1;
      gargalo = agua < 0 ? "água" : comida < 0 ? "comida" : "oxigênio";
      // continua a série só até aqui para o gráfico não mentir
      if (serie[serie.length - 1].dia !== dia) serie.push({ dia, agua_l: Math.max(0, agua), comida_kg: Math.max(0, comida), oxigenio_kg: Math.max(0, o2) });
      break;
    }
  }
  const alertas: string[] = [];
  if (energia < 0) alertas.push(`energia negativa (${energia.toFixed(0)} kWh/dia): eletrólise desligada na simulação, O2 cai mais rápido`);
  if (comidaDia <= 0) alertas.push("estufa cobre a comida na simulação (otimismo de brinquedo: colheita nunca falha aqui)");
  if (e.reciclagem_agua_pct >= 98) alertas.push("reciclagem ≥98% é heroica até para simulação — trate como teto teórico");
  if (gargalo !== "nenhum dentro do período simulado") alertas.push(`estoque de ${gargalo} acaba no dia ${autonomia + 1} da simulação`);
  if (alertas.length === 0) alertas.push("sem alertas na simulação — o que só prova que o modelo é gentil");
  return {
    simulacao: true,
    aviso: "habitat simulado e rotulado; consumos de brinquedo, não projeta missão real",
    autonomia_dias: autonomia, gargalo, saldo_energia_kwh_dia: energia,
    agua_liquida_l_dia: aguaDia, comida_liquida_kg_dia: comidaDia, alertas, serie,
  };
}
export function imprimir(e: Entrada, r: Resultado): void {
  console.log("ARA 977 — Colonização Espacial (cúpula de habitat em corte)");
  console.log("SIMULAÇÃO ROTULADA: habitat fictício, consumos de brinquedo. Não projeta missão real.");
  console.log();
  console.log(`Tripulação fictícia: ${e.tripulantes} pessoas por ${e.dias} dias | estoques: ${e.agua_l} L de água, ${e.comida_kg} kg de comida, ${e.oxigenio_kg} kg de O2`);
  console.log(`Reciclagem de água: ${e.reciclagem_agua_pct}% → perda líquida ${r.agua_liquida_l_dia.toFixed(2)} L/dia`);
  console.log(`Comida líquida: ${r.comida_liquida_kg_dia.toFixed(2)} kg/dia (estufa produz ${e.estufa_kg_dia} kg/dia na simulação)`);
  console.log(`Energia: gera ${e.geracao_kwh_dia} kWh/dia, saldo ${r.saldo_energia_kwh_dia.toFixed(0)} kWh/dia`);
  console.log(`Autonomia simulada: ${r.autonomia_dias} dias (gargalo: ${r.gargalo})`);
  for (const a of r.alertas) console.log(`⚠ ${a}`);
}
