import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const ENV = { OBEJSCIE: "tajne" };
const pobierz = async (sciezka) => {
  const odpowiedz = await worker.fetch(new Request(`https://przyklad.invalid${sciezka}`, { headers: { "x-obejscie": "tajne" } }), ENV);
  return { status: odpowiedz.status, tekst: await odpowiedz.text() };
};

test("szukanie: formularz GET z polem rodzaj", async () => {
  const { status, tekst } = await pobierz("/");
  assert.equal(status, 200);
  assert.match(tekst, /<form method="get"[^>]*>[\s\S]*<input name="rodzaj"/);
});

test("szukanie: rodzaj bez wielkości liter zawęża listę, brak słowa pokazuje wszystko", async () => {
  for (const sciezka of ["/?rodzaj=bieg", "/?rodzaj=Bieg"]) {
    const { status, tekst } = await pobierz(sciezka);
    assert.equal(status, 200);
    assert.match(tekst, /bieg · 32 min/);
    assert.doesNotMatch(tekst, /rower · 55 min/);
  }
  for (const sciezka of ["/", "/?rodzaj="]) {
    const { tekst } = await pobierz(sciezka);
    assert.match(tekst, /bieg · 32 min/);
    assert.match(tekst, /rower · 55 min/);
  }
});

test("szukanie: wpisane słowo ma zamienione znaki HTML", async () => {
  const { tekst } = await pobierz("/?rodzaj=" + encodeURIComponent("<b>x</b>"));
  assert.doesNotMatch(tekst, /<b>/);
  assert.match(tekst, /&lt;b&gt;x&lt;\/b&gt;/);
});
