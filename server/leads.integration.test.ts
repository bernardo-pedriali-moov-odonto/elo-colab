import assert from "node:assert/strict";
import { test } from "node:test";
import express from "express";
import { createServer } from "node:http";
import { once } from "node:events";
import { registerRoutes } from "./routes";
import { pool } from "./db";

test("POST /api/leads valida, persiste e confirma sem expor dados pessoais", async () => {
  const app = express();
  app.use(express.json());
  const server = createServer(app);
  await registerRoutes(server, app);
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address === "object");
  const url = `http://127.0.0.1:${address.port}/api/leads`;
  let createdId: number | undefined;
  try {
    const invalid = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Teste", phone: "123" }),
    });
    assert.equal(invalid.status, 400);
    const valid = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Teste Automatizado ELO",
        phone: "(11) 99999-0000",
        specialty: "Teste de integração",
        interest: "Locação por período",
      }),
    });
    assert.equal(valid.status, 201);
    const response = await valid.json();
    createdId = response.id;
    assert.equal(typeof createdId, "number");
    assert.equal(response.phone, undefined);
    assert.ok(response.message);
    const result = await pool.query(
      "SELECT name, phone, service, message FROM inquiries WHERE id = $1",
      [createdId],
    );
    assert.equal(result.rows[0].name, "Teste Automatizado ELO");
    assert.equal(result.rows[0].phone, "11999990000");
    assert.equal(result.rows[0].service, "Teste de integração");
    assert.match(result.rows[0].message, /Locação por período/);
  } finally {
    if (createdId !== undefined) {
      // Remove only the synthetic record created by this test.
      await pool.query(
        "DELETE FROM inquiries WHERE id = $1 AND name = $2 AND phone = $3",
        [createdId, "Teste Automatizado ELO", "11999990000"],
      );
    }
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    await pool.end();
  }
});
