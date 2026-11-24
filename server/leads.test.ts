import assert from "node:assert/strict";
import { test } from "node:test";
import { leadSchema, leadInterests } from "../shared/leads";

const valid = {
  name: "Teste Automatizado",
  phone: "(11) 99999-0000",
  specialty: "Ortodontia",
  interest: leadInterests[0],
};

test("valida e normaliza cadastro de visita", () => {
  const result = leadSchema.parse({ ...valid, name: "  Teste Automatizado  " });
  assert.equal(result.name, "Teste Automatizado");
  assert.equal(result.phone, "11999990000");
});

test("aceita todos os interesses e especialidade opcional", () => {
  for (const interest of leadInterests) {
    const { specialty, ...input } = valid;
    assert.equal(leadSchema.parse({ ...input, interest }).specialty, "");
  }
});

test("rejeita dados ausentes, nomes incompletos e telefones inválidos", () => {
  for (const input of [
    {}, { ...valid, name: "Ana" }, { ...valid, phone: "123" },
    { ...valid, phone: "00999990000" }, { ...valid, phone: "11888880000" }, { ...valid, phone: "20999990000" },
    { ...valid, interest: "Outra opção" }, { ...valid, specialty: "a".repeat(151) },
  ]) {
    assert.equal(leadSchema.safeParse(input).success, false);
  }
});
