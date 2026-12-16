<p align="center"><img src="assets/demo.gif" alt="ARA 977 em ação (animação)" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="Logo do ARA 977" width="120"></p>

# ARA 977 — Colonização Espacial

**Habitats, recursos e vida fora da Terra — contando cada litro e cada quilo.**

Uma cúpula de habitat marciano em corte, em TypeScript no Node 22+ (zero dependências): simula dia a dia **ar, água, comida e energia** de uma tripulação fictícia, com **reciclagem de água**, **estufa** produzindo comida, eletrólise de brinquedo repondo oxigênio quando sobra energia, e calcula **dias de autonomia** e o **gargalo** que acaba primeiro. Controles de tripulação, reciclagem, estufa e geração mostram como cada escolha estica ou encurta a missão simulada, com tanques de estoque ao vivo.

> ⚠ **Simulação rotulada:** habitat fictício e consumos médios de brinquedo. Não projeta missão real nem substitui engenharia de suporte de vida.

## Exemplo conferido (saída real da demo)

```console
$ ./bin/ara977 demo
ARA 977 — Colonização Espacial (cúpula de habitat em corte)
SIMULAÇÃO ROTULADA: habitat fictício, consumos de brinquedo. Não projeta missão real.

Tripulação fictícia: 6 pessoas por 540 dias | estoques: 4200 L de água, 2600 kg de comida, 900 kg de O2
Reciclagem de água: 93% → perda líquida 1.26 L/dia
Comida líquida: 2.62 kg/dia (estufa produz 1.1 kg/dia na simulação)
Energia: gera 240 kWh/dia, saldo 54 kWh/dia
Autonomia simulada: 396 dias (gargalo: oxigênio)
⚠ estoque de oxigênio acaba no dia 397 da simulação
```

<p align="center"><img src="assets/print.png" alt="Interface do ARA 977" width="820"></p>

<p align="center"><img src="assets/grafico.svg" alt="Gráfico gerado pelo próprio código" width="820"></p>

## Como rodar

```sh
./bin/ara977 demo                            # 6 pessoas, 540 dias (fictício)
./bin/ara977 simular exemplo/habitat.json    # seu habitat fictício (JSON)
./bin/ara977 grafico assets/grafico.svg      # estoques SVG determinísticos
./bin/ara977 serve                           # cúpula em http://127.0.0.1:9770
```

Requer Node 22+ (type stripping nativo, sem build).

## API local (JSON)

- `GET /api/health` → `{"ok":true,"agente":"ara977","porta":9770,...}`
- `GET /api/demo` → simulação da demo com série de estoques
- `POST /api/simular` → corpo JSON como `exemplo/habitat.json` (campos omitidos usam a demo)

## Testes

```sh
make check   # testes + gráfico byte a byte + demo + exemplo
```

## Privacidade

Local e privado: servidor só em `127.0.0.1:9770`, sem rede externa, sem CDN, sem telemetria, zero dependências (só biblioteca padrão). Nada sai da sua máquina.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
