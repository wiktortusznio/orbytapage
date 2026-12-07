# orbytapage
# Tussini – strona demo (Astro)

Wersja demonstracyjna strony pracowni **Tussini Konserwacja Dzieł Sztuki Radosław Tusznio**.

## Jak opublikować na GitHub Pages

1. Załóż na GitHubie nowe, puste repozytorium (np. `tussini-strona`).
2. Wgraj do niego **całą zawartość tego folderu** (przycisk *Add file → Upload files*
   albo `git push`), bez folderu `node_modules`, jeśli taki powstał.
3. Dodaj plik publikacji: w repozytorium kliknij *Add file → Create new file*, jako nazwę
   wpisz dokładnie `.github/workflows/deploy.yml`, wklej całą zawartość pliku
   `deploy-workflow.yml` z tego folderu i kliknij *Commit changes*.
4. W repozytorium wejdź w **Settings → Pages** i w polu *Source* wybierz **GitHub Actions**.
5. Wejdź w zakładkę **Actions**: po 1–2 minutach strona będzie pod adresem
   `https://TWÓJ-LOGIN.github.io/tussini-strona/`.

Każda kolejna zmiana wgrana do gałęzi `main` publikuje się automatycznie.

## Podgląd na komputerze (opcjonalnie)

Wymaga Node.js 20+ (https://nodejs.org).

```
npm install
npm run dev
```

Strona otworzy się pod http://localhost:4321

## Gdzie co zmieniać

| Co | Plik |
|---|---|
| Telefon, e-mail, NIP, wykształcenie, klucz formularza | `src/data/site.ts` |
| Realizacje: teksty, fakty, zdjęcia | `src/data/realizacje.ts` |
| Strona główna | `src/pages/index.astro` |
| Wygląd (kolory, czcionki) | `src/styles/global.css` |
| Zdjęcia | `public/zdjecia/` |

Brakujące informacje są w danych oznaczone jako `TODO` i na stronie wyświetlają się
jako żółty znacznik **[DO UZUPEŁNIENIA]**.

## Formularz kontaktowy

Dopóki w `src/data/site.ts` pole `web3formsKey` jest puste, formularz działa w trybie demo
(nic nie wysyła, pokazuje numer telefonu). Aby działał naprawdę: załóż darmowy klucz na
https://web3forms.com (podajesz e-mail, na który mają przychodzić wiadomości) i wklej go
w `web3formsKey`. Przed startem trzeba też dodać politykę prywatności (RODO).

## Przed publikacją pod docelową domeną

- w `src/data/site.ts` zmień `demo: true` na `demo: false` (wersja demo ma `noindex`,
  żeby Google nie indeksował kopii na GitHubie),
- uzupełnij wszystkie znaczniki [DO UZUPEŁNIENIA],
- potwierdź zgodę misji UW na publikację zdjęć z Ptolemais.
