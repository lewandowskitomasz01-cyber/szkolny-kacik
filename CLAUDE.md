# Szkolny Kącik – instrukcja dla Claude

Strona z materiałami do nauki dla córki użytkownika (klasa 5 szkoły podstawowej, Polska).
Działa na GitHub Pages: https://lewandowskitomasz01-cyber.github.io/szkolny-kacik/
Wszystkie treści po polsku, na poziomie 5 klasy (nie wyżej).

## Struktura
- `index.html` – lista materiałów (kafelki). Tablica `MATERIALS` w skrypcie: nowe pozycje dopisujemy NA GÓRZE.
  Pola: `id` (używane też w adresie `#id`), `file`, `subject` („Przedmiot · klasa 5”), `title`, `meta`, `icon` (klucz z `ICONS`), `tone` (`hist` / `eng` / `math` / `bio` – kolory zdefiniowane w `:root` i w dwóch blokach ciemnego motywu).
- Każdy materiał to osobny, samodzielny plik HTML (własne style i skrypt, bez zewnętrznych bibliotek), otwierany w ramce na stronie głównej.
  - `grecja.html` – historia: quiz „Starożytna Grecja” (478 pytań, 6 tematów).
  - `przymiotniki.html` – angielski: stopniowanie przymiotników, 3 ćwiczenia jak na kartce (baza zdań, losowe zestawy).
  - `skala.html` – matematyka: cały dział „Skala” (lekcja z przykładami, ćwiczenia w 6 rodzajach + zadania z gwiazdką, sprawdzian 10 zadań), liczby losowe, rozwiązania krok po kroku.
  - `present-simple.html` – angielski: Present Simple (nauka, ćwiczenia z losowymi zdaniami, krótkie odpowiedzi, przysłówki częstotliwości) + słówka z Unit 4 (lista z wymową, przepytanka EN→PL / PL→EN) + test 20 pytań.
  - `biologia-odzywianie.html` – biologia: „Sposoby odżywiania” (samożywność, fotosynteza, doświadczenie z moczarką, cudzożywność, pasożyty, szczątki) – powtórka, ćwiczenia z tematów, sprawdzian 20 pytań (jednokrotny/wielokrotny wybór, P/F, dopasowanie). Pytania tylko z podręcznika str. 39–42 i 45–48 + notatki.
  - `sprawdzian-figury.html` – matematyka: sprawdzian „W świecie figur płaskich” – 12 zadań w kolejności jak na kartkówce córki (rodzaje kątów, kąty przyległe/wierzchołkowe, zegar, kąty wokół punktu, figury, prostopadłe/równoległe, skala), liczby i rysunki SVG losowane; tryb ćwiczenia jednego zadania + ściąga.
- `sw.js` – działanie offline. Przy KAŻDEJ zmianie: dopisz nowe pliki do `FILES` i podbij wersję `CACHE` (szkolny-kacik-vN).
- `manifest.webmanifest`, `icons/` – instalacja jako aplikacja na telefonie.

## Dodawanie nowego materiału
1. Nowy plik `nazwa.html` (pełny dokument HTML, mobile-first, czytelny dla 11-latki, wyniki w localStorage w try/catch).
2. Wpis w `MATERIALS` w `index.html` (+ ewentualnie nowa ikona w `ICONS` i kolor `tone`).
3. Plik w `FILES` w `sw.js` + nowa wersja `CACHE`.
4. Sprawdź w przeglądarce (Playwright) na szerokości telefonu, potem commit i push na `main`.

## Zasady
- Poprawność merytoryczna przede wszystkim; zadania generowane losowo – przetestuj generator na wielu losowaniach.
- Po każdej odpowiedzi pokazuj poprawną odpowiedź i krótkie wyjaśnienie.
- Strona jest publiczna – żadnych danych osobowych córki.
- Treść zgodna z polską podstawą programową klasy 5. Pytania i zadania piszemy własnymi słowami – nie przepisujemy podręczników ani zeszytów ćwiczeń.
- Język prosty, zwracamy się do ucznia na „ty”. Bez reklam, bez linków na zewnątrz, bez logowania.
- Wygląd: każdy materiał ma motyw kartki z zeszytu i kolor swojego przedmiotu (`hist` / `eng` / `math` / `bio`). Nowy przedmiot = nowy `tone` z kolorem w `:root` i obu blokach ciemnego motywu.
- Nie usuwaj ani nie przebudowuj istniejących materiałów bez wyraźnej prośby – córka może mieć w nich zapisane wyniki (localStorage).
- Przy dodaniu materiału zaktualizuj też listę w `README.md`.

## Testowanie przed pushem
- Szerokość telefonu (ok. 375 px) i komputera, jasny i ciemny motyw.
- Przejdź cały materiał do końca: odpowiedź dobra, zła i pusta; ekran wyniku; ponowne rozpoczęcie.
- Brak błędów w konsoli; strona główna otwiera materiał przez `#id` i wraca przyciskiem „← Wróć”.

## Współpraca z użytkownikiem
- Rozmawiaj po polsku, krótko i bez żargonu – użytkownik nie musi znać kodu.
- Jeśli nie podał tematu z podręcznika / zakresu (rozdziały, co jest na sprawdzianie), zapytaj o to przed pisaniem pytań. Może przysłać zdjęcie strony z podręcznika lub kartkówki jako wzór.
- Push na `main` = od razu widoczne na stronie (GitHub Pages, ok. 1–2 min). Po pushu podaj link do nowego materiału (`…/szkolny-kacik/#id`).
- Na koniec napisz w 2–3 zdaniach, co się zmieniło – bez opisywania kodu.
