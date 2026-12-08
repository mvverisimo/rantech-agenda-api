const { test } = require("node:test");
const assert = require("node:assert/strict");

const dataEhValida = require("../validacoes");

test("Valida data valida", () => {
  const resultado = dataEhValida("2023-10-15");

  assert.equal(resultado, true);
});

test("Valida data inexistente", () => {
  const resultado = dataEhValida("2023-02-30");
    
  assert.equal(resultado, false);
});

test("Valida data no formato incorreto", () => {
  const resultado = dataEhValida("15-10-2023");

  assert.equal(resultado, false);
});

test("2024-02-29", () => {
  const resultado = dataEhValida("2024-02-29");

  assert.equal(resultado, true);
});

test("2025-02-29", () => {
  const resultado = dataEhValida("2025-02-29");

  assert.equal(resultado, false);
});