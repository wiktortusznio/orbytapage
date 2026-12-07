// ORBYTA Halo – lekkie efekty: pojawianie się, liczniki, przewijanie,
// poświata za kursorem, przyciski magnetyczne, fala po kliknięciu,
// sceny światła, przełącznik pokoju, okno zakupu, newsletter.

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ── Liczniki ── */
function runCount(el) {
  const target = parseFloat(el.dataset.count);
  const dec = parseInt(el.dataset.decimals || '0', 10);
  const fmt = (v) => v.toFixed(dec).replace('.', ',');
  if (reduce) return (el.textContent = fmt(target));
  const dur = 1400;
  const t0 = performance.now();
  const tick = (t) => {
    const k = clamp((t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 4);
    el.textContent = fmt(target * e);
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ── Pojawianie się ── */
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      $$('[data-count]', e.target).forEach(runCount);
      io.unobserve(e.target);
    }
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);
$$('.reveal').forEach((el) => io.observe(el));

/* ── Przewijanie ── */
const hero = document.querySelector('[data-hero]');
const scrollEls = $$('[data-scroll]');
const steps = document.querySelector('[data-steps]');
const stepItems = steps ? $$('[data-step]', steps) : [];
const room = document.querySelector('[data-room]');
const roomSwitch = document.querySelector('[data-room-switch]');
const marquees = $$('[data-marquee]').map((el) => ({ el, x: 0, speed: parseFloat(el.dataset.speed || '0.5') }));
const navLinks = $$('.hdr nav a');
const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

let lastY = scrollY;
let velocity = 0;
let roomTouched = false;

function setRoom(on) {
  if (!room) return;
  room.classList.toggle('is-on', on);
  room.style.setProperty('--on', on ? '1' : '0');
  roomSwitch?.setAttribute('aria-checked', String(on));
  const label = roomSwitch?.querySelector('.switch-label');
  if (label) label.textContent = on ? 'Wyłącz Halo' : 'Włącz Halo';
}

function onScroll() {
  const y = scrollY;
  const vh = innerHeight;
  const max = Math.max(1, root.scrollHeight - vh);
  root.style.setProperty('--sp', (y / max).toFixed(4));

  // nagłówek: tło po zjechaniu, chowanie przy przewijaniu w dół
  root.classList.toggle('is-scrolled', y > 24);
  const dy = y - lastY;
  if (Math.abs(dy) > 6) root.classList.toggle('is-hidden-hdr', dy > 0 && y > vh * 0.8);
  velocity += dy;
  lastY = y;

  if (hero) hero.style.setProperty('--hy', clamp(y / (hero.offsetHeight * 0.9)).toFixed(4));

  // postęp elementu w oknie: 0 = wchodzi od dołu, 1 = wyszedł górą
  for (const el of scrollEls) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) continue;
    el.style.setProperty('--p', clamp((vh - r.top) / (vh + r.height)).toFixed(4));
  }

  // kroki: linia rysuje się, kroki zapalają się po kolei
  if (steps) {
    const r = steps.getBoundingClientRect();
    const lp = reduce ? 1 : clamp((vh * 0.75 - r.top) / (r.height * 0.9));
    steps.style.setProperty('--lp', lp.toFixed(4));
    stepItems.forEach((s, i) => s.classList.toggle('is-on', reduce || lp >= i / stepItems.length + 0.05));
  }

  // pokój: światło zapala się samo w połowie sekcji (dopóki nikt nie kliknął)
  if (room && !roomTouched) {
    const r = room.getBoundingClientRect();
    setRoom(r.top + r.height / 2 < vh * 0.55);
  }

  // aktywny link w menu
  let current = null;
  for (const s of sections) if (s.getBoundingClientRect().top < vh * 0.4) current = s;
  navLinks.forEach((a) => a.classList.toggle('is-active', current && a.getAttribute('href') === '#' + current.id));
}

let ticking = false;
addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScroll();
      ticking = false;
    });
  },
  { passive: true }
);
addEventListener('resize', onScroll);
onScroll();

/* ── Marquee: przyspiesza i zmienia kierunek razem z przewijaniem ── */
if (!reduce && marquees.length) {
  let dir = 1;
  const loop = () => {
    const boost = clamp(velocity * 0.25, -30, 30);
    if (velocity !== 0) dir = velocity > 0 ? 1 : -1;
    velocity *= 0.85;
    if (Math.abs(velocity) < 0.1) velocity = 0;
    for (const m of marquees) {
      const half = m.el.scrollWidth / 2;
      m.x -= (m.speed * dir + boost * Math.sign(m.speed) * 0.2) * 1;
      if (half) m.x = ((m.x % half) - half) % half;
      m.el.style.transform = `translate3d(${m.x}px,0,0)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ── Przełącznik pokoju ── */
roomSwitch?.addEventListener('click', () => {
  roomTouched = true;
  setRoom(roomSwitch.getAttribute('aria-checked') !== 'true');
});

/* ── Sceny światła w hero ── */
const chips = $$('[data-scene]');
const note = document.querySelector('[data-scene-note]');
chips.forEach((c) =>
  c.addEventListener('click', () => {
    chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    hero?.style.setProperty('--halo', c.dataset.color);
    if (note) note.textContent = c.dataset.note;
  })
);

/* ── Desktop: poświata za kursorem, magnes, przechył sceny ── */
if (fine && !reduce) {
  $$('[data-glow]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
      card.style.setProperty('--glow-o', '1');
    });
    card.addEventListener('pointerleave', () => card.style.setProperty('--glow-o', '0'));
  });

  $$('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      btn.style.setProperty('--bx', `${x * 0.22}px`);
      btn.style.setProperty('--by', `${y * 0.35}px`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--bx', '0px');
      btn.style.setProperty('--by', '0px');
    });
  });

  const tilt = document.querySelector('[data-tilt]');
  if (tilt) {
    tilt.addEventListener('pointermove', (e) => {
      const r = tilt.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.setProperty('--ry', `${px * 10}deg`);
      tilt.style.setProperty('--rx', `${-py * 8}deg`);
    });
    tilt.addEventListener('pointerleave', () => {
      tilt.style.setProperty('--ry', '0deg');
      tilt.style.setProperty('--rx', '0deg');
    });
  }
}

/* ── Fala po kliknięciu przycisku ── */
if (!reduce) {
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.left = `${e.clientX - r.left}px`;
    s.style.top = `${e.clientY - r.top}px`;
    btn.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  });
}

/* ── Okno zakupu (demo) ── */
const dialog = document.querySelector('[data-buy-dialog]');
if (dialog) {
  const bundles = JSON.parse(dialog.dataset.bundles || '{}');
  const nameEl = dialog.querySelector('[data-buy-name]');
  const priceEl = dialog.querySelector('[data-buy-price]');
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-buy]');
    if (!trigger) return;
    const b = bundles[trigger.dataset.buy];
    if (b) {
      nameEl.textContent = b.name;
      priceEl.textContent = b.price;
    }
    dialog.showModal();
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
  });
}

/* ── Newsletter ── */
const form = document.querySelector('[data-newsletter]');
if (form) {
  const msg = form.querySelector('[data-msg]');
  const email = form.querySelector('input[type=email]');
  const consent = form.querySelector('input[name=zgoda]');
  const say = (text, ok) => {
    msg.textContent = text;
    msg.className = 'nl-msg ' + (ok ? 'is-ok' : 'is-err');
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    email.setAttribute('aria-invalid', String(!email.validity.valid));
    if (!email.validity.valid) return say('Podaj poprawny adres e-mail.', false), email.focus();
    if (!consent.checked) return say('Zaznacz zgodę, żebyśmy mogli wysłać kod.', false), consent.focus();
    const key = form.dataset.key;
    if (!key) {
      form.reset();
      return say(`Tryb demo: nic nie wysłaliśmy. W prawdziwym sklepie kod przyszedłby na Twój e-mail. Pytania: ${form.dataset.email}`, true);
    }
    try {
      const data = Object.fromEntries(new FormData(form));
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, ...data }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      say('Gotowe. Sprawdź skrzynkę, kod już leci.', true);
    } catch {
      say(`Coś poszło nie tak. Spróbuj ponownie albo napisz: ${form.dataset.email}`, false);
    }
  });
}
