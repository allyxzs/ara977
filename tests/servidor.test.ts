import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
test("health, demo, POST e página", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const porta = (srv.address() as { port: number }).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${porta}/api/health`)).json() as any;
    assert.equal(health.ok, true); assert.equal(health.agente, "ara977"); assert.equal(health.porta, 9770);
    const demo = await (await fetch(`http://127.0.0.1:${porta}/api/demo`)).json() as any;
    assert.equal(demo.simulacao, true); assert.ok(demo.autonomia_dias > 0);
    const post = await fetch(`http://127.0.0.1:${porta}/api/simular`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tripulantes: 12 }) });
    assert.equal(post.status, 200);
    const ruim = await fetch(`http://127.0.0.1:${porta}/api/simular`, { method: "POST", body: JSON.stringify({ tripulantes: -1 }) });
    assert.equal(ruim.status, 400);
    const pagina = await (await fetch(`http://127.0.0.1:${porta}/`)).text();
    assert.ok(pagina.includes("Colonização Espacial"));
    assert.equal((await fetch(`http://127.0.0.1:${porta}/nada`)).status, 404);
  } finally { srv.close(); }
});
