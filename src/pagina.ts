export const PAGINA_HTML = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 977 — Colonização Espacial</title><style>
*{box-sizing:border-box}body{margin:0;font-family:Georgia,serif;background:#160b06;color:#f5e6d8}
header{padding:18px 28px 4px}h1{margin:0;color:#ffd9b0;font-size:30px}.sub{color:#d8a878}
.aviso{border:1px solid #ffb84e;color:#ffe2b0;background:#2a1a05;padding:8px 14px;border-radius:8px;margin:12px 28px}
main{display:grid;grid-template-columns:1.15fr 1fr;gap:18px;padding:6px 28px 28px}@media(max-width:980px){main{grid-template-columns:1fr}}
.cena{background:linear-gradient(#2a1208 55%,#7a3b1e 55%);border:1px solid #8a5a3a;border-radius:14px;padding:10px;min-height:380px}
.painel{background:#241209;border:1px solid #8a5a3a;border-radius:14px;padding:16px}
label{display:block;margin:12px 0 4px;color:#ffd9b0}input[type=range]{width:100%;accent-color:#ff8c42}
button{background:#ff8c42;color:#241209;border:0;padding:10px 18px;border-radius:8px;font-weight:bold;cursor:pointer;margin-top:14px}
.tanque{height:18px;background:#3a2012;border-radius:9px;overflow:hidden;margin:4px 0 10px}.tanque div{height:100%;transition:width .4s}
footer{padding:0 28px 22px;color:#b98a64}.num{font-family:ui-monospace,monospace;color:#ffb84e}
</style></head><body>
<header><h1>ARA 977 — Colonização Espacial</h1><div class="sub">Habitats, recursos e vida fora da Terra — cúpula marciana em corte</div></header>
<p class="aviso">⚠ <b>Simulação rotulada:</b> habitat fictício e consumos de brinquedo. Não projeta missão real.</p>
<main>
<section class="cena"><svg viewBox="0 0 640 380" width="100%" role="img" aria-label="Cúpula de habitat marciano em corte com estufa">
<rect width="640" height="215" fill="#2a1208"/><circle cx="560" cy="52" r="20" fill="#ffd9b0" opacity=".8"/>
<path d="M70 215 A250 190 0 0 1 570 215 Z" fill="#ffe8d022" stroke="#ffd9b0" stroke-width="3"/>
<rect x="70" y="215" width="500" height="10" fill="#8a5a3a"/>
<g><rect x="110" y="150" width="130" height="65" fill="#2e4a22" stroke="#7ed957"/><path d="M110 150 L175 112 L240 150" fill="none" stroke="#7ed957" stroke-width="3"/>
<text x="128" y="190" fill="#c8f5b0" font-size="15">🌱 estufa</text></g>
<g><rect x="280" y="128" width="150" height="87" fill="#3a2a1c" stroke="#d8a878"/><text x="298" y="160" fill="#ffd9b0" font-size="15">🛏 dormitórios</text><text x="298" y="186" fill="#d8a878" font-size="13">6 tripulantes</text></g>
<g><circle cx="492" cy="168" r="42" fill="#1c3a4a" stroke="#4db8ff" stroke-width="3"/><text x="452" y="232" fill="#bfe6ff" font-size="14">💧 água</text></g>
<rect y="225" width="640" height="155" fill="#7a3b1e"/>
<path d="M0 250 Q160 228 320 250 T640 244 V380 H0Z" fill="#93502a"/>
<g stroke="#3a5a8a" fill="#22406a"><rect x="40" y="286" width="150" height="10"/><rect x="40" y="306" width="150" height="10"/></g>
<text x="40" y="280" fill="#bfe0ff" font-size="14">☀ painéis solares</text>
<text x="430" y="320" fill="#ffd9b0" font-size="15">solo marciano (fictício)</text>
</svg></section>
<section class="painel">
<label>Tripulantes: <span class="num" id="vt">6</span></label><input id="trip" type="range" min="2" max="24" step="1" value="6">
<label>Reciclagem de água: <span class="num" id="vr">93%</span></label><input id="rec" type="range" min="50" max="99" step="1" value="93">
<label>Estufa: <span class="num" id="ve">1,1 kg/dia</span></label><input id="estufa" type="range" min="0" max="6" step="0.1" value="1.1">
<label>Geração de energia: <span class="num" id="vg">240 kWh/dia</span></label><input id="ger" type="range" min="60" max="500" step="10" value="240">
<button id="btn">Simular habitat</button>
<p id="resumo">Carregando a demo…</p>
<div>💧 Água ao fim <div class="tanque"><div id="t-agua" style="background:#4db8ff"></div></div></div>
<div>🥫 Comida ao fim <div class="tanque"><div id="t-comida" style="background:#7ed957"></div></div></div>
<div>🫧 Oxigênio ao fim <div class="tanque"><div id="t-o2" style="background:#ffb84e"></div></div></div>
<ul id="alertas"></ul>
</section></main>
<footer>Local e privado em 127.0.0.1:9770 · zero dependências · ar, água, comida, energia e reciclagem</footer>
<script>
const $=id=>document.getElementById(id);
function rotulos(){$("vt").textContent=$("trip").value;$("vr").textContent=$("rec").value+"%";$("ve").textContent=(+$("estufa").value).toLocaleString("pt-BR")+" kg/dia";$("vg").textContent=$("ger").value+" kWh/dia";}
function mostrar(r,ini){$("resumo").innerHTML="Autonomia simulada: <b class=num>"+r.autonomia_dias+" dias</b> · gargalo: <b>"+r.gargalo+"</b><br>Saldo de energia: "+Math.round(r.saldo_energia_kwh_dia)+" kWh/dia · água líquida "+r.agua_liquida_l_dia.toFixed(2)+" L/dia";
 const fim=r.serie[r.serie.length-1];
 $("t-agua").style.width=Math.min(100,fim.agua_l/ini.agua_l*100)+"%";
 $("t-comida").style.width=Math.min(100,fim.comida_kg/ini.comida_kg*100)+"%";
 $("t-o2").style.width=Math.min(100,fim.oxigenio_kg/ini.oxigenio_kg*100)+"%";
 $("alertas").innerHTML=r.alertas.map(a=>"<li>⚠ "+a+"</li>").join("");}
const INI={agua_l:4200,comida_kg:2600,oxigenio_kg:900};
async function demo(){mostrar(await (await fetch("/api/demo")).json(),INI);}
$("btn").onclick=async()=>{const corpo={tripulantes:+$("trip").value,dias:540,...INI,reciclagem_agua_pct:+$("rec").value,estufa_kg_dia:+$("estufa").value,geracao_kwh_dia:+$("ger").value,consumo_base_kwh_dia:150};
 mostrar(await (await fetch("/api/simular",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(corpo)})).json(),INI);};
["trip","rec","estufa","ger"].forEach(id=>$(id).oninput=rotulos);rotulos();demo();
</script></body></html>`;
