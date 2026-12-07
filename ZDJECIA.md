# Zdjęcia do wygenerowania: ORBYTA Halo

Strona działa bez zdjęć: w ich miejscu stoją zaślepki z opisem.
Gdy wgrasz pliki do `public/zdjecia/` (dokładnie pod nazwami z tabeli), pojawią się na stronie
przy najbliższej publikacji. Kodu nie trzeba ruszać.

## Jak dodać zdjęcia
1. Wygeneruj obraz w Gemini (prompt niżej, po angielsku).
2. Zapisz jako **JPG lub PNG** pod nazwą z tabeli (np. `hero-halo.jpg`). Wielkość liter i podwójne
   rozszerzenie (`.jpg.jpg`) nie przeszkadzają, ale **nazwa musi się zgadzać** (np. `halo-detal`, nie `halo-detail`).
3. Wrzuć plik do folderu `zdjecia-oryginaly/` (albo `public/zdjecia/`) na GitHubie: Add file → Upload files.
4. Przy publikacji strona sama zamienia zdjęcia na lekki format WebP (800 px + pełny rozmiar, max 1600 px)
   i podmienia zaślepki. Kodu nie trzeba ruszać.

Najlepiej, żeby obraz miał **co najmniej 1600 px szerokości** (ostrzejszy na dużych ekranach).
Proporcje mogą się lekko różnić, strona sama przytnie brzegi.

Wspólny styl wszystkich renderów: ciemne studio, czarne tło, akcent świetlny w kolorze
**kwaśnej limonki #C6FF3D** z delikatną fioletowo-niebieską poświatą, **bez napisów, bez logotypów,
bez znaków wodnych**.

| Plik | Proporcje | Gdzie na stronie | Opis |
|---|---|---|---|
| `hero-halo` | 16:10 | Hero, w centrum | Produkt za monitorem, ściana świeci |
| `halo-setup` | 16:9 | Sekcja „Jak to działa” | Całe biurko nocą, efekt po montażu |
| `halo-detal` | 4:3 | Specyfikacja | Zbliżenie diod i klipsa montażowego |
| `halo-pudelko` | 4:3 | „Co jest w pudełku” | Zawartość pudełka ułożona z góry |
| `og-image` | ok. 1,9:1 (strona przytnie do 1200×630) | Podgląd linku w social media | Produkt + poświata, dużo wolnego miejsca |

---

### 1. `hero-halo` (16:10)
**Opis:** smukła listwa LED przymocowana z tyłu nowoczesnego, bezramkowego monitora, ściana za nim świeci
limonkowo-zieloną poświatą. Ekran ciemny lub z abstrakcyjnym gradientem. Kompozycja centralna.

```
Photorealistic product render of a slim matte-black LED light bar mounted behind a modern frameless computer monitor on a minimalist desk, the light bar casting a vivid acid-lime (#C6FF3D) glow onto a dark wall behind, subtle violet-blue ambient haze at the edges, dark studio environment, near-black background, monitor screen showing a dark abstract gradient, centered composition, front three-quarter view, soft reflections on a black desk surface, high-end tech product launch aesthetic, sharp focus, 16:10 aspect ratio, no text, no logos, no watermarks
```

### 2. `halo-setup` (16:9)
**Opis:** całe stanowisko nocą: monitor, klawiatura, ściana podświetlona limonką przechodzącą w fiolet.
Klimat „premiera sprzętu”, bez ludzi.

```
Photorealistic wide shot of a minimalist gaming and work desk setup at night, a single widescreen monitor with an LED ambient light bar behind it washing the wall in an acid-lime (#C6FF3D) to deep violet gradient glow, mechanical keyboard and mouse on a black desk mat, dark room, cinematic moody lighting, subtle haze, high-end tech product launch aesthetic, 16:9 aspect ratio, no people, no text, no logos, no brand marks, no watermarks
```

### 3. `halo-detal` (4:3)
**Opis:** makro zbliżenie na rząd diod RGB w listwie i przezroczysty klips montażowy.

```
Photorealistic macro close-up of a row of tiny RGB LED chips inside a slim matte-black aluminum light bar, LEDs glowing acid-lime (#C6FF3D), a small transparent mounting clip attached, shallow depth of field, dark studio background, subtle violet-blue rim light, premium engineering detail, 4:3 aspect ratio, no text, no logos, no watermarks
```

### 4. `halo-pudelko` (4:3)
**Opis:** flat lay zawartości pudełka: lampa, stopka, kabel USB-C, zasilacz, klipsy, mała karta-instrukcja
(bez tekstu).

```
Photorealistic top-down flat lay on a matte black surface: a slim black LED light bar, a small black desk stand, a coiled USB-C cable, a compact black power adapter, four small transparent mounting clips, a folded blank instruction card, all neatly arranged in a grid with even spacing, thin acid-lime (#C6FF3D) light accent glowing from the light bar, dark studio lighting, premium unboxing aesthetic, 4:3 aspect ratio, no text, no logos, no labels, no watermarks
```

### 5. `og-image` (1200×630 px)
**Opis:** obrazek do podglądu linku. Produkt z poświatą po prawej, po lewej dużo czarnej przestrzeni.

```
Photorealistic product render of a slim black LED light bar glowing acid-lime (#C6FF3D), placed on the right third of the frame, casting a soft glow and subtle violet-blue haze, large empty near-black negative space on the left, dark studio environment, premium tech launch aesthetic, 1.91:1 aspect ratio, no text, no logos, no watermarks
```

---

## Stan
Wszystkie 5 zdjęć jest dodane (`zdjecia-oryginaly/`) i widoczne na stronie.
