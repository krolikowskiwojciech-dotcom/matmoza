# Matematyka (repo `matmoza`) — rodzinna aplikacja do ćwiczeń z matematyki (PWA)

Zawsze po polsku. Aplikacja webowa na iPhone'a (dodana do ekranu początkowego), siostra Lingozy.
Użytkownik widzi nazwę **„Matematyka”** (nie „Matmoza”); nazwy repo, plików, kluczy `mz.*` i ścieżek danych zostają.

- **Adres:** https://krolikowskiwojciech-dotcom.github.io/matmoza/ (GitHub Pages z gałęzi `main`, repo publiczne)
  oraz https://matematyka.ogarnijmaterial.pl (Cloudflare Pages, ten sam push).
- **Pod *.ogarnijmaterial.pl** (`js/konto.js`): osobę ustala konto rodziny — `GET https://ogarnijmaterial.pl/api/ja`
  (julian → `julek`, aniela → `aniela`; 401 albo dorosły → przekierowanie na https://ogarnijmaterial.pl/). Ekranu wyboru
  profilu tam nie ma, pola tokenu też nie: wyniki idą przez pośrednika `/api/gh/...` z `credentials: 'include'`.
  Start: „Przedmioty” w lewym górnym rogu, znaczek z inicjałem („Zmień osobę”) w prawym. Test lokalny: `?om=julian|aniela|wojtek|401`
  działa tylko na 127.0.0.1/localhost.
- **Wyniki:** prywatne repo `krolikowskiwojciech-dotcom/matmoza-dane`, plik `profile/<id>.json` = `{ id, proby: [...] }`.
  Telefon dziecka zapisuje tam każdą próbę (token GitHub wklejony raz w Ustawieniach). Odczyt: `node narzedzia/matmoza.mjs wyniki`.
- **Profile:** `julek` (Julek, klasa 6) i `aniela` (Aniela, klasa 4). Lista w `narzedzia/matmoza.mjs` (PROFILE) → `zestawy/indeks.json`.
- **Zasady gier** wzięte ze starej strony „Ucz się sprytniej” (iCloud: `Audio - do nauki /uczsiesprytniej/projekt/migracja/`):
  zła odpowiedź zatrzymuje grę, poprawna odpowiedź w karcie zadania + kroki „jak to policzyć”, dziecko musi ją przepisać
  (dopiero wtedy „Dalej”; ocena liczy pierwsze podejście), 1,2 s blokady przycisków,
  błędne zadanie wraca w tym samym bloku, bez powtórek w rundzie, każde „=” na ekranie jest prawdą,
  poziom jak na kartkówce (nie trudniej), treści własnymi słowami, własne okienka zamiast alert/confirm.
- **Koniec zestawu:** podsumowanie per blok i „Wyślij wynik” → systemowe okienko udostępniania (SMS, Mail…).
- **Wynik tylko po całym wariancie** (Wojtek 2026-10-31, zasada dla każdego zestawu i sprawdzianu): między blokami żadnego ekranu
  z wynikiem (od razu następny blok), bloków nie da się ćwiczyć osobno (lista bloków tylko do podglądu), wyjście w trakcie
  niczego nie zapisuje ani nie wysyła. Wynik, zapis do `matmoza-dane` i „Wyślij wynik” — dopiero po przejściu całego zestawu.

## Prośba „zrób im ćwiczenia z tego zdjęcia” (zdjęcie strony podręcznika / karty pracy)

1. `git pull`.
2. Rozpoznaj na zdjęciu **typy zadań** (np. dodawanie ułamków o różnych mianownikach, dzielenie z resztą, kolejność działań).
   Każdy typ = **osobny blok**. Ustal, dla kogo (Julek kl. 6 / Aniela kl. 4) i kiedy kartkówka (`termin`), jeśli Wojtek podał.
3. Utwórz `zestawy/<rrrr-mm-dd>-<kto>-<temat>.json` według `ZESTAWY.md`. Liczby i poziom **jak na zdjęciu** — nie trudniej.
   Do rachunków używaj generatorów (dużo różnych przykładów, bez powtórek), do zadań z treścią stałych `zadania` z polem `w`
   (ukryte wyrażenie dające odpowiedź, żeby wyrocznia mogła je sprawdzić). Nowy typ ćwiczenia = nowy generator w `js/generatory.js`.
   Zdjęcie strony nie trafia do repo (prawa autorskie wydawnictwa) — tylko opracowane zadania, własnymi słowami.
4. `node narzedzia/matmoza.mjs katalog` — **musi przejść bez błędów** (wyrocznia sprawdza każde zadanie i każde „=”
   w wyjaśnieniach, setki losowań na blok). Pozycje „bez wyroczni” przeczytaj ręcznie.
5. Obejrzyj zestaw lokalnie (podgląd: `python3 -m http.server 8742 --bind 127.0.0.1`, telefon 390 px).
6. Podbij `CACHE` w `sw.js` tylko przy zmianach kodu (nowy zestaw tego nie wymaga).
7. Commit + `git push` — Pages publikuje w 1–2 min. Powiedz Wojtkowi, jaki zestaw doszedł i ile ma bloków/zadań.

## Kod

- `index.html`, `styles.css` (wygląd Lingozy: kremowe tło, pastelowe karty 3D, Libre Baskerville + Jost z `fonts/`, bez kursywy;
  akcent matematyki: białe znaki + − × ÷ na kartach, bąble ze znakiem działania, kratka w tle ćwiczeń), `sw.js` (offline).
- `js/app.js` (ekrany i adresy `#/…`), `js/gra.js` (przebieg zestawu, poprawka po błędzie, podsumowanie, udostępnianie),
  `js/generatory.js` (generatory i wyjaśnienia), `js/wyrazenie.js` (kolejność działań krok po kroku),
  `js/liczby.js` (ułamki dokładne, polski zapis liczb), `js/sprawdz.js` (ocena odpowiedzi), `js/store.js` (zapis + synchronizacja),
  `js/dzwieki.js` (dźwięki z Epidemic Sound w `audio/*.mp3`, obróbka `narzedzia/dzwiek.sh`), `js/konto.js` (tryb ogarnijmaterial.pl).
- **Bez maskotek i bajkowych grafik** (dzieci 11–13 lat): żadnej kózki ani ilustracji 3D; najwyżej liniowa ikona SVG z `ik()`.
  Ikona aplikacji: żółty kwadrat #F4EE90 z liniowymi znakami + − × = w kolorze #1D1C22 (`ikony/ikona-*.png`).
- **„Wróć” zawsze w lewym górnym rogu** (`wroc()` / `pasek()` z `js/dom.js`, ten sam przycisk co na ogarnijmaterial.pl).
  W ćwiczeniu wyjście po pierwszej odpowiedzi pyta własnym okienkiem `okno()`.
- `sw.js`: pliki aplikacji z pamięci od razu + odświeżenie w tle; zestawy i dźwięki najpierw z sieci.
- `narzedzia/matmoza.mjs` — wyrocznia NIEZALEŻNA od kodu aplikacji (własna arytmetyka na BigInt). Nie łącz jej z `js/`.
- Podgląd lokalny na 127.0.0.1 nie ma tokenu, więc nie zapisuje wyników do prawdziwych danych. Nie testuj z tokenem.
- Po każdej zmianie kodu podbij `CACHE` w `sw.js`, potem commit + push.

## Tabliczka mnożenia (`tabliczka/`) — osobna aplikacja na ekran telefonu (Aniela)

- Adres: https://matematyka.ogarnijmaterial.pl/tabliczka/ (własny manifest, ikona i `sw.js`; po zmianie kodu podbij `CACHE` w `tabliczka/sw.js`
  i `WERSJA` w `tabliczka/index.html`, ta sama liczba; gra sama się odświeża przy otwarciu i po powrocie z tła, na ekranie startowym).
- Wojtek 2026-12-30: wygląd i zasady dokładnie ze starej gry „Tabliczka mnożenia na czas” (Baloo 2, Lexend, klocki, duże klawisze,
  czas na odpowiedź, bez „Sprawdź”). Nie przerabiać na wygląd Matematyki. Po błędzie nie ma osobnego ekranu
  ani przepisywania (Wojtek 2026-12-30: „tego ekranu ma nie być”): poprawny wynik widać 1,1 s w miejscu odpowiedzi i gra sama idzie dalej,
  a przykład nie wraca w tej rundzie: 10 pytań to dokładnie 10 (Wojtek 2026-12-30). Na końcu wynik, „Ta runda” (dobrze / wolno / do poprawki),
  mapa tabliczki i jeden przycisk „Wyślij wynik” z ikoną kwadratu ze strzałką → systemowe okienko udostępniania (Wiadomości, WhatsApp…).
  Nigdy nie pytać o numer telefonu (Wojtek 2026-12-31, wściekły). „Najlepsi gracze” to osoby na tym telefonie. Wyniki są tylko w pamięci telefonu (`tabliczka:*`, `gracz:profile`).
- `sw.js` Matematyki omija adres `tabliczka/`, a każdy `sw.js` kasuje tylko własne pamięci (`matmoza-*`, `tabliczka-*`).
