// ─────────────────────────────────────────────────────────────
//  WSZYSTKIE DANE STRONY W JEDNYM MIEJSCU
//  Marka ORBYTA jest fikcyjna. Ceny, parametry i warunki są PRZYKŁADOWE.
// ─────────────────────────────────────────────────────────────

const shipping = {
  freeFrom: 199, // zł – Halo kosztuje więcej, więc zawsze jedzie za darmo
  cost: 14.99,
  days: '1–2 dni robocze',
};
const returnsDays = 30;
const warrantyYears = 2;

export const site = {
  demo: true, // true = noindex + informacje „projekt koncepcyjny”
  brand: 'ORBYTA',
  product: 'Halo',
  fullName: 'ORBYTA Halo',
  author: 'ORBYTA', // „Projekt i wykonanie: …” w stopce
  url: 'https://wiktortusznio.github.io/orbytapage/',

  title: 'ORBYTA Halo – inteligentne podświetlenie biurka i monitora',
  description:
    'ORBYTA Halo: lampa LED za monitor i na biurko. Synchronizacja kolorów z ekranem, 16,7 mln kolorów, tryb skupienia, sterowanie z telefonu. Projekt koncepcyjny – marka fikcyjna.',

  // Dane kontaktowe – wyraźnie przykładowe
  email: 'kontakt@orbyta.example',

  currency: 'PLN',
  availability: 'InStock' as 'InStock' | 'OutOfStock' | 'PreOrder',

  // Zestawy. regularPrice podaj TYLKO, jeśli to prawdziwa wcześniejsza cena
  // (wtedy pojawi się przekreślenie). Domyślnie brak.
  bundles: [
    {
      id: 'solo',
      name: 'Halo Solo',
      qty: 1,
      price: 349,
      regularPrice: undefined as number | undefined,
      tagline: 'Jedno biurko. Zero piwnicy.',
      featured: false,
      includes: ['1 × ORBYTA Halo', 'Stopka biurkowa', 'Zasilacz USB-C'],
    },
    {
      id: 'duo',
      name: 'Halo Duo',
      qty: 2,
      price: 629,
      regularPrice: undefined as number | undefined,
      tagline: 'Dwa monitory albo biurko + półka.',
      featured: true,
      includes: ['2 × ORBYTA Halo', '2 × stopka biurkowa', '2 × zasilacz USB-C', 'Synchronizacja obu lamp w aplikacji'],
    },
  ],

  // Warunki (przykładowe)
  shipping,
  returnsDays,
  warrantyYears,
  newsletterDiscount: 10, // %

  // Web3Forms – pusty klucz = tryb demo (formularz nic nie wysyła)
  web3formsKey: '',

  // Sceny światła w interaktywnym hero (kolor poświaty)
  scenes: [
    { id: 'gaming', label: 'Gaming', color: '#C6FF3D', note: 'sync on · 48 stref' },
    { id: 'film', label: 'Film', color: '#3D7BFF', note: 'sync on · tryb kinowy' },
    { id: 'focus', label: 'Skupienie', color: '#FFC46B', note: '3200 K · timer 25 min' },
    { id: 'chill', label: 'Chill', color: '#A27BFF', note: 'powolny gradient' },
  ],

  marquee: [
    'Synchronizacja z ekranem',
    '16,7 mln kolorów',
    'Montaż w 2 minuty',
    'Sterowanie z telefonu',
    'Opóźnienie < 50 ms',
    'Tryb skupienia',
    '48 stref świetlnych',
    'Max 10 W poboru',
  ],

  features: [
    {
      id: 'sync',
      kicker: 'Synchronizacja',
      value: 50,
      decimals: 0,
      prefix: '<',
      unit: 'ms',
      title: 'Ściana gra razem z ekranem.',
      text: 'Halo czyta kolory z krawędzi obrazu i przenosi je na ścianę. Wybuch w grze? Pokój też wybucha. Tylko światłem.',
    },
    {
      id: 'colors',
      kicker: 'Kolory',
      value: 16.7,
      decimals: 1,
      prefix: '',
      unit: 'mln',
      title: '48 stref. Każda świeci po swojemu.',
      text: 'Nie jeden kolor na całym pasku, tylko gradienty, przejścia i efekty. Taśma z marketu tak nie umie.',
    },
    {
      id: 'focus',
      kicker: 'Tryb skupienia',
      value: 25,
      decimals: 0,
      prefix: '',
      unit: 'min',
      title: 'Ciepła biel i timer. Bez dyskoteki.',
      text: 'Jeden dotyk: barwa 2700–4000 K, cykl 25 minut pracy, 5 przerwy. Halo delikatnie mrugnie, kiedy czas wstać.',
    },
    {
      id: 'app',
      kicker: 'Aplikacja',
      value: 12,
      decimals: 0,
      prefix: '',
      unit: 'scen',
      title: 'Pilot? Leży tam, gdzie zawsze. Nigdzie.',
      text: 'Gotowe sceny, harmonogram, jasność i kolor z telefonu. Albo skrótem klawiszowym, bez odrywania rąk od klawiatury.',
    },
  ],

  steps: [
    { n: '01', title: 'Przyklej', time: '2 min', text: 'Klipsy i taśma 3M VHB z tyłu monitora. Bez wiertarki, bez instrukcji na 40 stron.' },
    { n: '02', title: 'Połącz', time: '30 s', text: 'Aplikacja znajduje Halo przez Bluetooth i podpina je do Wi-Fi. Klikasz „dalej” dwa razy.' },
    { n: '03', title: 'Zapomnij', time: '∞', text: 'Halo włącza się z komputerem i samo łapie kolory z ekranu. Ty po prostu grasz albo pracujesz.' },
  ],

  compare: [
    { label: 'Synchronizacja z obrazem', halo: 'Tak, < 50 ms', strip: 'Nie' },
    { label: 'Strefy kolorów', halo: '48 niezależnych', strip: '1 (cały pasek naraz)' },
    { label: 'Ciepła biel do pracy', halo: '2700–6500 K', strip: 'Zwykle sina biel' },
    { label: 'Tryb skupienia z timerem', halo: 'Tak', strip: 'Nie' },
    { label: 'Sterowanie', halo: 'Aplikacja, skróty, harmonogram', strip: 'Pilot na podczerwień' },
    { label: 'Montaż', halo: '2 min, klipsy + VHB', strip: 'Nożyczki, klej i nadzieja' },
    { label: 'Na biurko bez monitora', halo: 'Tak, stopka w zestawie', strip: 'Nie' },
    { label: 'Gwarancja', halo: `${warrantyYears} lata`, strip: 'Różnie' },
  ],

  specs: [
    ['Diody', '96 × RGBIC, 48 stref'],
    ['Kolory', '16,7 mln'],
    ['Barwa bieli', '2700–6500 K'],
    ['Jasność', 'do 600 lm'],
    ['Opóźnienie sync', '< 50 ms'],
    ['Łączność', 'Wi-Fi 2,4 GHz · Bluetooth 5.3'],
    ['Zasilanie', 'USB-C 5 V / 2 A'],
    ['Pobór mocy', 'max 10 W · czuwanie < 0,5 W'],
    ['Monitory', '24–34", także zakrzywione'],
    ['Wymiary', '52 × 4,2 × 1,1 cm'],
    ['Waga', '180 g'],
    ['Aplikacja', 'iOS 15+ · Android 9+'],
    ['Sync z ekranem', 'Windows 10+ · macOS 12+'],
  ] as [string, string][],

  inBox: [
    ['1×', 'Lampa ORBYTA Halo'],
    ['1×', 'Stopka biurkowa'],
    ['1×', 'Kabel USB-C, 1,5 m'],
    ['1×', 'Zasilacz 5 V / 2 A'],
    ['4×', 'Klipsy montażowe + taśma 3M VHB'],
    ['1×', 'Chusteczka odtłuszczająca'],
    ['1×', 'Instrukcja (krótka, naprawdę)'],
  ] as [string, string][],

  faq: [
    {
      q: 'Czy Halo pasuje do mojego monitora?',
      a: 'Do monitorów 24–34 cali, płaskich i zakrzywionych. Potrzebujesz ok. 45 cm płaskiej powierzchni z tyłu. Masz mniejszy monitor albo laptop? Postaw Halo na stopce za ekranem.',
    },
    {
      q: 'Jak wygląda montaż? Potrzebuję narzędzi?',
      a: 'Nie. Przecierasz tył monitora chusteczką z zestawu, przyklejasz klipsy i wpinasz lampę. Ok. 2 minuty. Klipsy da się zdjąć bez śladów.',
    },
    {
      q: 'Czy aplikacja jest obowiązkowa?',
      a: 'Do podstawowej pracy nie: na kablu jest przycisk (wł./wył., jasność, tryby). Aplikacja (iOS, Android) daje kolory, sceny i harmonogram. Synchronizacja z obrazem wymaga małego programu na Windows lub macOS.',
    },
    {
      q: 'Ile prądu zużywa?',
      a: 'Maksymalnie 10 W przy pełnej jasności, w czuwaniu poniżej 0,5 W. Przy 4 godzinach dziennie to ok. 15 kWh rocznie.',
    },
    {
      q: 'A jeśli mi się nie spodoba?',
      a: `Masz ${returnsDays} dni na zwrot bez podawania przyczyny. Odsyłasz, oddajemy pieniądze. Na usterki: ${warrantyYears} lata gwarancji.`,
    },
    {
      q: 'Kiedy dostanę paczkę?',
      a: `Wysyłamy w ${shipping.days}. Dostawa jest darmowa od ${shipping.freeFrom} zł, czyli Halo zawsze jedzie na nasz koszt.`,
    },
  ],
};

export type Bundle = (typeof site.bundles)[number];
