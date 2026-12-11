// Sprawdzenie na żywo kroku „szukanie” według wzoru startera `na_zywo.js`: z PORT uruchamia instancję testową Workera
// z losowym sekretem obejścia ochrony (też w nagłówku X-Obejscie); bez PORT sprawdza wersję pod NA_ZYWO_ADRES.
// Woła /?rodzaj=bieg: stan końcowy to HTTP 200, trening biegu na stronie i brak roweru. Nic nie tworzy.
import { randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";
import { instancja } from "./lokalnie.js";

const lokalny = process.env.PORT ? randomUUID() : "";
const serwer = lokalny
  ? await instancja(process.env.PORT, process.env.HOST || "127.0.0.1", { OBEJSCIE: lokalny })
  : null;
const adres = process.env.NA_ZYWO_ADRES;
const naglowki = lokalny ? { "X-Obejscie": lokalny } : {};
if (process.env.NA_ZYWO_OBEJSCIE_NAGLOWEK) naglowki[process.env.NA_ZYWO_OBEJSCIE_NAGLOWEK] = process.env.NA_ZYWO_OBEJSCIE;
if (process.env.NA_ZYWO_CIASTECZKO) naglowki.cookie = process.env.NA_ZYWO_CIASTECZKO;
let wynik;
let dowod = "szukanie: brak odpowiedzi";
try {
  const odpowiedz = await fetch(new URL("/?rodzaj=bieg", adres), { headers: naglowki });
  const tekst = await odpowiedz.text();
  const bieg = tekst.includes("bieg ·");
  const rower = tekst.includes("rower ·");
  dowod = `szukanie: HTTP ${odpowiedz.status}, bieg ${bieg ? "jest" : "brak"}, rower ${rower ? "jest" : "brak"}`;
  wynik = odpowiedz.status === 200 && bieg && !rower
    ? { wynik: "przeszło", powod: "szukanie rodzaju bieg pokazuje bieg bez roweru" }
    : { wynik: "nie przeszło", powod: dowod };
} catch (blad) {
  wynik = { wynik: "nie przeszło", powod: `brak odpowiedzi: ${blad.message}` };
}
writeFileSync(process.env.NA_ZYWO_WYNIK, JSON.stringify({
  ...wynik, ustawienia: "docelowe", atrapy: [], uslugi: [], dowod,
  sprzatanie: { usuniete: [], wynik: "nic nie tworzy" },
}));
if (serwer) serwer.close();
