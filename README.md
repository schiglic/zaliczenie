# Minimalist Coffee Corner — projekt edukacyjny

Jednostronicowy (single page) projekt fikcyjnej kawiarni / sklepu internetowego z przyprawami i akcesoriami do kawy. Strona jest napisana **ręcznie** w czystym HTML5, CSS3 i JavaScript z użyciem **Bootstrap 5** przez CDN.

## Struktura

- `index.html` — główna strona z sekcjami:
  - blok hero z krótkim opisem i przyciskami;
  - `O nas`;
  - `Przyprawy i akcesoria` (katalog);
  - `Galeria`;
  - `Rezerwacja degustacji` (formularz);
  - `Kontakt` (formularz + informacje kontaktowe).
- `css/styles.css` — własne style (typografia, kolory, lighbox, formularze).
- `js/main.js` — logika nawigacji, interaktywna galeria, walidacja formularzy.
- `img/gallery` — **folder na zdjęcia do galerii** (trzeba dodać własne obrazy).

## Galeria

Galeria jest zrealizowana jako **lighbox**:

- domyślnie w kodzie oczekiwane są pliki:
  - `img/gallery/coffee-cup-1.jpg`
  - `img/gallery/coffee-beans-1.jpg`
  - `img/gallery/brewing-pour-over.jpg`
  - `img/gallery/coffee-spices-1.jpg`
  - `img/gallery/coffee-tasting-table.jpg`
  - `img/gallery/coffee-accessories-1.jpg`
  - `img/gallery/latte-art-1.jpg`
  - `img/gallery/minimal-coffee-corner.jpg`
- po kliknięciu w miniaturę otwiera się okno modalne z:
  - dużym zdjęciem;
  - podpisem (tekst z atrybutu alt);
  - przyciskami „wstecz/dalej”;
  - obsługą klawiszy `←`, `→`, `Esc`.

Aby uniknąć „pustych” miniatur, dodaj własne zdjęcia o tych samych nazwach do folderu `img/gallery`.

## Formularze

Na stronie są dwa główne formularze:

- formularz **rezerwacji degustacji** (`#tastingForm`);
- **formularz kontaktowy** (`#contactForm`).

Oba:

- korzystają ze standardowych pól HTML (`input`, `select`, `textarea`, checkbox zgody);
- używają atrybutu `required` oraz walidacji HTML5;
- mają podpięte style i komunikaty o błędach/sukcesie;
- nie wysyłają danych na serwer — po poprawnym „wysłaniu” pojawia się komunikat w trybie demonstracyjnym.

## Uruchomienie

1. Otwórz `index.html` w przeglądarce (dwuklik lub „Otwórz za pomocą…”).
2. Upewnij się, że masz dostęp do internetu (do pobrania Bootstrap i Google Fonts z CDN).
3. Dodaj własne zdjęcia do `img/gallery`, aby galeria była kompletna.

## Technologia

- **HTML5** — semantyczne znaczniki (`header`, `main`, `section`, `footer`, `nav`, `form` itd.).
- **CSS3** — zmienne, responsywny layout, cienie, płynne efekty.
- **JavaScript** — płynne przewijanie, lighbox, walidacja formularzy bez backendu.
- **Bootstrap 5** — siatka, podstawowe komponenty, responsywność.


