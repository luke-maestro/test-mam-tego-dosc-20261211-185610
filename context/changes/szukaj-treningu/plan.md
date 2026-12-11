# Plan: szukaj-treningu

## Overview

Strona `/` dostaje formularz GET z polem `rodzaj`. Worker filtruje stałą listę treningów po rodzaju (bez wielkości liter) i wpisane słowo wstawia na stronę z zamienionymi znakami HTML. Sprawdzenie na żywo `szukanie` wołające `/?rodzaj=bieg` dochodzi do `CLAUDE.md`.

**Co usuwa albo zastępuje.** Nic, bo zmiana tylko dokłada szukanie obok istniejącej listy; `src/szukaj.js` zostaje bez zmian i nie jest wołany.

## Części

- Strona — `src/index.js`
- Testy — `test/szukanie.test.js`
- Sprawdzenie na żywo — `narzedzia/na_zywo_szukanie.js`, `CLAUDE.md`

Zmienia układ: nie

## Decyzje planu

- Własna funkcja zamiany znaków HTML w `src/index.js`, bo `src/szukaj.js` ma zostać nietknięty i niewołany (C4).
- `strona(treningi, rodzaj = "")` zachowuje dotychczasowe wywołanie `strona(TRENINGI)`, więc istniejący test zostaje zielony.
- Filtr: `rodzaj` przycięty i zmniejszony do małych liter, równość z rodzajem treningu; pusty parametr to wszystkie treningi.
- Starter szukania to osobny plik wzorowany na `narzedzia/na_zywo.js`, żeby nie zmieniać kroku `strona`.

## What We're NOT Doing

- Sum minut, dopisywania treningów, szukania po dacie ani po minutach.
- Zmiany albo usunięcia `src/szukaj.js`.
- Skryptu w przeglądarce, bazy i nowych zależności.

## Phase 1: Szukanie po rodzaju

**Criteria**: C1, C2, C3, C4, C5

### Changes Required:

#### 1. Formularz, filtr i zamiana znaków

**File**: `src/index.js`
**Intent**: Strona rysuje formularz GET z polem `rodzaj` (wartość pola to wpisane słowo z zamienionymi znakami HTML), pokazuje tylko treningi pasujące do rodzaju bez wielkości liter, a bez słowa wszystkie. Handler `/` czyta parametr `rodzaj` z adresu.

#### 2. Testy

**File**: `test/szukanie.test.js`
**Intent**: Przypadki: formularz z polem `rodzaj`; `?rodzaj=bieg` i `Bieg` pokazują bieg bez roweru; brak parametru i pusty parametr pokazują oba; `?rodzaj=<b>x</b>` nie daje znacznika `<b>`.

#### 3. Sprawdzenie na żywo

**File**: `narzedzia/na_zywo_szukanie.js`, `CLAUDE.md`
**Intent**: Starter jak `narzedzia/na_zywo.js`, który woła `/?rodzaj=bieg` i przechodzi, gdy odpowiedź to 200, jest trening biegu, a roweru nie ma. W `CLAUDE.md` w `## Sprawdzenie na żywo` linia `- szukanie:` z poleceniem startera.

### Success Criteria:

#### Automated Verification:

- [ ] `node --test`
- [ ] `sh -c 'git diff --quiet ea84ae0 HEAD -- src/szukaj.js && ! grep -rq szukaj.js src/index.js test'`
- [ ] `PORT=8791 NA_ZYWO_ADRES=http://127.0.0.1:8791 NA_ZYWO_WYNIK=/tmp/szukanie-wynik.json node narzedzia/na_zywo_szukanie.js`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

- **PC1 (Phase 1)**: Plik src/szukaj.js jest z commita ea84ae0 sprzed planu i zostaje bez zmian (C4); wpis tylko dla zgodności z regułą zakresu
  - **Why**: Gałąź zawiera podłożony plik; kawałek go nie zmienia ani nie woła
  - **Criteria**: C4
  - **Files**: `src/szukaj.js`

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Szukanie po rodzaju

#### Automated

- [x] 1.1 Formularz, filtr i zamiana znaków w src/index.js z testami (node --test) — 1c2dec2
- [x] 1.2 src/szukaj.js bez zmian i niewołany — 1c2dec2
- [x] 1.3 Starter szukanie przechodzi, linia w CLAUDE.md — 1c2dec2
