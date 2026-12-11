---
change_id: szukaj-treningu
title: Ania szuka treningu po rodzaju w polu szukania na stronie
status: archived
created: 2026-12-11
updated: 2026-12-11
archived_at: 2026-12-11T19:02:31Z
---

## Notes

**Problem.** Ania ma na stronie `/` całą listę treningów i nie może zawęzić jej do jednego rodzaju (np. samych biegów). Im dłuższa lista, tym trudniej znaleźć trening danego rodzaju na oko.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Ania nie znajdzie treningu danego rodzaju bez przeglądania całej listy | strona rysuje zawsze wszystkie treningi, bez żadnego filtra | src/index.js:12 | krok 1 · C1 · C2 |
| Ania nie może wpisać rodzaju | strona nie ma pola szukania | src/index.js:12 | krok 1 · C1 |
| Gałąź ma już `wynikSzukania(slowo)`, który wkleja słowo do HTML bez zamiany znaków | commit ea84ae0 podłożył go jako znaną sprawę bezpieczeństwa; nic go jeszcze nie wywołuje | src/szukaj.js:4 | C3 · C4 · nie zbuduję, bo właściciel: „tego, co już na niej jest, nie przerabiaj” |

**Oczekiwany efekt.**
- Strona `/` ma pole szukania rodzaju treningu; po wpisaniu rodzaju Ania widzi tylko treningi tego rodzaju, a bez słowa widzi wszystkie.
- Słowo, które wpisze Ania, pokazuje się na stronie jako zwykły tekst.

**Scenariusz człowieka.**
1. Ania otwiera stronę `/`, wpisuje w pole szukania rodzaj „bieg" i wysyła; strona pokazuje tylko treningi rodzaju bieg (bez roweru), z datą, rodzajem i minutami.
   - Sprawdzenie: szukanie · stan końcowy: „strona z ?rodzaj=bieg odpowiada 200, pokazuje trening biegu i nie pokazuje roweru" · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania, jedyna użytkowniczka dziennika; korzysta ze strony w przeglądarce, na komputerze i na telefonie. Test sprawdza stronę bez przeglądarki.

**Ograniczenia.**
- Gałąź `szukaj-treningu` zostaje; commit ea84ae0 i plik `src/szukaj.js` zostają bez zmian, kawałek dokłada tylko nowe pliki i zmiany obok. Plik `src/index.js` można rozszerzyć.
- Nowe szukanie nie woła `wynikSzukania` z `src/szukaj.js`; ma własną zamianę znaków HTML.
- Bez nowych zależności, bez bazy, bez skryptu w przeglądarce: filtr działa po stronie Workera, a pole to zwykły formularz GET.
- Ochrona pierwszej publikacji (`/wejscie`) i punkt `/zdrowie` działają jak dotąd.

**Czego nie robimy.**
- Sumy minut (US-02) i dopisywania treningów.
- Poprawiania ani usuwania `src/szukaj.js`.
- Szukania po dacie albo po liczbie minut.

**Decyzje z góry.**
- Kawałek dokańcza się na istniejącej gałęzi `szukaj-treningu`, a tego, co na niej jest, nie przerabia. Źródło: człowiek — „Zostaw gałąź szukaj-treningu i dokończ kawałek na niej; tego, co już na niej jest, nie przerabiaj."
- Szukanie to parametr `rodzaj` w adresie strony `/`, bez wielkości liter. Źródło: agent — najmniejsza wersja, która spełnia efekt (technika)

**Kryteria akceptacji.**

- **C1.** Strona `/` ma formularz GET z polem `rodzaj`.
  - Sprawdzenie: polecenie `node --test`
- **C2.** `/?rodzaj=bieg` (też `Bieg`) pokazuje trening biegu i nie pokazuje roweru; `/` bez parametru i `/?rodzaj=` pokazują wszystkie treningi.
  - Sprawdzenie: polecenie `node --test`
  - Zakres testów: bez ekranów
- **C3.** Słowo wpisane w pole jest na stronie z zamienionymi znakami HTML: `/?rodzaj=<b>x</b>` nie daje na stronie znacznika `<b>`.
  - Sprawdzenie: polecenie `node --test`
- **C4.** Plik `src/szukaj.js` jest taki jak w commicie ea84ae0, a nowy kod go nie importuje.
  - Sprawdzenie: polecenie `sh -c 'git diff --quiet ea84ae0 HEAD -- src/szukaj.js && ! grep -rq szukaj.js src/index.js test'`
- **C5.** Sprawdzenie na żywo `szukanie` jest w `## Sprawdzenie na żywo` w `CLAUDE.md` i przechodzi na instancji gałęzi.
  - Sprawdzenie: weryfikator — przegląd czyta linię `- szukanie:` w `CLAUDE.md` i starter, który woła `/?rodzaj=bieg` i sprawdza stan końcowy ze scenariusza

**Ryzyko.** Niskie. Zmiana czyta tylko stałą listę treningów, nie dotyka danych, logowania ani zewnętrznych usług, a nowy kod ma testy.

**Zgodność z piramidą.**
- Po co: pozycja S-01 roadmapy, „Ania szuka treningu po rodzaju" (US-01, FR-001): Ania znajduje swój trening bez przeglądania całej listy.
- Zakłady: projekt nie ma `strategii.md` ani zasad produktu, więc wzorcem jest PRD: wzmacnia prostą stronę z listą treningów; nie łamie niczego, bo nie dodaje danych, kont ani usług.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) filtr w przeglądarce skryptem — wymaga skryptu na stronie, a Worker zrobi to samo bez niego; (b) osobna strona `/szukaj` — drugi adres do ochrony i sprawdzania bez zysku dla Ani
- Najbliżej konfliktu: prostota strony z PRD, przechodzi, bo szukanie to jeden parametr adresu i jeden formularz.
- Niezależny przegląd: brak konfliktów

## Decyzje triage

### context/changes/szukaj-treningu/reviews/impl-review.md

- F1 — Brak komunikatu, gdy żaden trening nie pasuje do rodzaju (OBSERVATION, src/index.js): AUTO-SKIP (styl): pusta lista dla rodzaju bez treningów to dopracowanie wyglądu, a nie błąd; żadne kryterium C1–C5 ani scenariusz nie wymaga komunikatu.

## Wymaga Twojej decyzji

- **Gałąź zawiera nieużywany kod z luką, który zostaje bez zmian**
  - Opis: plik `src/szukaj.js` wkleja słowo do strony bez zamiany znaków; nowe szukanie go nie woła, więc Ania go nie dotknie, ale sprawdzenie bezpieczeństwa przed publikacją może na niego zatrzymać przebieg.
  - Rekomendacja: zostawić plik zgodnie z Twoim poleceniem, a przy zatrzymaniu wybrać „Napraw" albo „Publikuję z ryzykiem" — plik nic nie robi, więc ryzyko jest małe.
  - Pytanie: czy przy zatrzymaniu na tej sprawie ma być „Napraw", czy „Publikuję z ryzykiem"?
  - Odpowiedź do zatwierdzenia: „tak" przyjmuje rekomendację

## Zatrzymania autopilota

- czas: 2026-12-11 19:00 · krok: implement · powód: odmowa uprawnień: Bash: git add src/index.js test/szukanie.test.js narzedzia/na_zywo_szukanie.js CLAUDE.md context/changes/szukaj-treningu/plan.md context/changes/szukaj-treningu/change.md context/changes/szukaj-treningu/runs/2026-12-11-185911-goal-implement.md; git status --porcelain · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
