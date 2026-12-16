import { readFileSync, writeFileSync } from "node:fs";
import { DEMO, imprimir, simular, type Entrada } from "./habitat.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO } from "./servidor.ts";
const AJUDA = `ARA 977 — Colonização Espacial (cúpula de habitat em corte)
Habitats, recursos e vida fora da Terra.
SIMULAÇÃO ROTULADA: habitat fictício, consumos de brinquedo.

Uso:
  ./bin/ara977 demo                     habitat fictício (6 pessoas, 540 dias)
  ./bin/ara977 simular exemplo/habitat.json
  ./bin/ara977 grafico [arquivo]        estoques SVG da demo (padrão: stdout)
  ./bin/ara977 serve [--porta N]        cúpula web em 127.0.0.1:9770
  ./bin/ara977 --version | --help
`;
function main(args: string[]): number {
  const [comando, ...resto] = args;
  try {
    switch (comando) {
      case undefined: case "--help": case "-h": case "help": case "ajuda": console.log(AJUDA); return 0;
      case "--version": case "version": console.log("ara977 1.0.0"); return 0;
      case "demo": imprimir(DEMO, simular(DEMO)); return 0;
      case "simular": {
        if (!resto[0]) throw new Error("uso: simular arquivo.json");
        const entrada = { ...DEMO, ...(JSON.parse(readFileSync(resto[0], "utf-8")) as Partial<Entrada>) };
        imprimir(entrada, simular(entrada)); return 0;
      }
      case "grafico": { const svg = graficoSvg(); if (resto[0]) writeFileSync(resto[0], svg); else process.stdout.write(svg); return 0; }
      case "serve": {
        let porta = PORTA_PADRAO;
        for (let i = 0; i < resto.length; i++) {
          if (resto[i] === "--porta" && resto[i + 1]) { porta = Number(resto[i + 1]); if (!Number.isInteger(porta) || porta <= 0) throw new Error(`porta inválida: ${resto[i + 1]}`); i++; }
          else throw new Error(`argumento desconhecido: ${resto[i]}`);
        }
        servir(porta); return 0;
      }
      default: throw new Error(`comando desconhecido: ${comando} (tente --help)`);
    }
  } catch (e) { console.error(`erro: ${e instanceof Error ? e.message : String(e)}`); return 1; }
}
process.exitCode = main(process.argv.slice(2));
