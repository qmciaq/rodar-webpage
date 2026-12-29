# RODAR — strona firmowa

Statyczna strona PPHU RODAR (Starachowice). Bez kroku budowania: pliki z tego katalogu wgrywa się na serwer tak, jak są.

## Pliki

- `index.html` — cała strona główna (treść, dane strukturalne dla wyszukiwarek w `<head>`)
- `kasy-fiskalne-starachowice/`, `serwis-kas-fiskalnych/`, `ksef/`, `pc-market/` — podstrony usług. Ceny i terminy powtarzają się na stronie głównej, więc zmieniając je, popraw oba miejsca (także `application/ld+json`)
- `404.html` — strona błędu; działa dopiero po dopisaniu `ErrorDocument 404 /404.html` do `.htaccess` na serwerze (dopisać, nie zastępować pliku)
- `polityka-prywatnosci.html` — polityka prywatności
- `pomoc/index.html` — krótki adres `rodar.com.pl/pomoc`, przekierowuje do sekcji „Pomoc zdalna” na stronie głównej (tam jest link do TeamViewer)
- `css/styles.css` — wygląd, kolory (`:root`), układ na telefon i tablet. Serwer trzyma starą wersję do 14 dni, więc po każdej zmianie trzeba podbić numer w `styles.css?v=…` na wszystkich stronach
- `js/site.js` — menu mobilne, FAQ, formularz
- `assets/` — logo, czcionki (hostowane lokalnie), obrazki podglądu linków (`og/`, osobny dla każdej podstrony; `og.jpg` zostaje dla starych podglądów)
- `robots.txt`, `sitemap.xml` — pliki dla wyszukiwarek

## Do ustawienia przed publikacją

- **Adres strony.** W `index.html`, `polityka-prywatnosci.html`, `robots.txt` i `sitemap.xml` wpisany jest `https://rodar.com.pl/`. Jeśli strona działa pod innym adresem (np. z `www`), trzeba go tam podmienić.
- **Formularz.** Domyślnie otwiera program pocztowy odwiedzającego z gotową wiadomością do `rodar@rodar.com.pl`. Żeby wiadomości wysyłały się w tle, dodaj do znacznika `<form id="contact-form">` atrybut `data-endpoint="…"` z adresem usługi, która przyjmuje zgłoszenia metodą POST w formacie JSON (pola: `name`, `phone`, `email`, `topic`, `message`).
- **Dane firmy.** Telefon, adres i godziny otwarcia występują w kilku miejscach: pasek pod nagłówkiem strony głównej, sekcja „Kontakt i dojazd” (tabela godzin), stopka obu stron oraz blok `application/ld+json` na górze `index.html`. Zmieniając je, popraw wszystkie.
- **Godziny otwarcia.** Skrypt wyróżnia w tabeli dzisiejszy dzień na podstawie atrybutu `data-days` wiersza (0 = niedziela … 6 = sobota). Nie zna świąt.
- **Mapa.** W sekcji „Kontakt i dojazd” osadzona jest mapa Google z pinezką firmy (`<iframe>`), a przycisk „Wyznacz trasę” otwiera Mapy Google z adresem firmy.
- **Zdjęcia i logo.** Strona nie ma zdjęć lokalu, a logo to plik PNG. Warto dodać prawdziwe zdjęcia i logo w wersji wektorowej (SVG).

## Pochodzenie

Wygląd i treść pochodzą z projektu „RODAR v2” w Claude Design. Pierwszy szkic (`RODAR.html`) jest w historii repozytorium.
