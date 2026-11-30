/* Aus der Vorlage übernommen. Das Setzen von data-theme vor dem ersten Paint
   passiert inline im <head> (BaseLayout), hier nur die Bedienelemente. */
export {};

const root = document.documentElement;

type ThemeMode = 'system' | 'light' | 'dark';
const THEME_KEY = 'bb-theme';

function toMode(value: string | null | undefined): ThemeMode {
  return value === 'light' || value === 'dark' ? value : 'system';
}

function savedTheme(): ThemeMode {
  try {
    return toMode(localStorage.getItem(THEME_KEY));
  } catch {
    return 'system';
  }
}

/** Setzt den Modus und schreibt ihn immer in den localStorage, auch "system". */
function applyTheme(mode: ThemeMode): void {
  if (mode === 'system') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', mode);
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch {
    /* localStorage nicht verfügbar */
  }
  document.querySelectorAll<HTMLElement>('[data-theme-set]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.themeSet === mode ? 'true' : 'false');
  });
}

applyTheme(savedTheme());
document.querySelectorAll<HTMLElement>('[data-theme-set]').forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(toMode(btn.dataset.themeSet)));
});
// Modus in einem anderen Tab geändert: hier übernehmen.
window.addEventListener('storage', (e) => {
  // key === null: localStorage wurde komplett geleert, Modus wieder hineinschreiben.
  if (e.key === THEME_KEY || e.key === null) applyTheme(toMode(e.key === null ? null : e.newValue));
});
// Seite kommt über "Zurück" aus dem bfcache: Modus kann inzwischen geändert worden sein.
window.addEventListener('pageshow', (e) => {
  if (e.persisted) applyTheme(savedTheme());
});

/* Mobiles Menü */
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('site-nav');
if (menuBtn && nav) {
  const closeMenu = () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      menuBtn.focus();
    }
  });
  // Wächst das Fenster über den Breakpoint, ist der Button weg: Zustand zurücksetzen.
  window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => {
    if (e.matches) closeMenu();
  });
}

/* E-Mail kopieren (nur auf der Startseite vorhanden) */
const copyBtn = document.getElementById('copy-mail');
const mailText = document.getElementById('mail-text');
const status = document.getElementById('copy-status');
const copyLabel = copyBtn?.querySelector('.btn-label');
if (copyBtn && mailText && status && copyLabel) {
  const { labelCopy = '', labelCopied = '', msgOk = '', msgFail = '' } = copyBtn.dataset;
  const selectMail = () => {
    try {
      const r = document.createRange();
      r.selectNodeContents(mailText);
      const s = window.getSelection();
      s?.removeAllRanges();
      s?.addRange(r);
    } catch {
      /* Auswahl nicht möglich */
    }
  };
  let resetTimer: number | undefined;
  // Live-Region erst leeren, damit derselbe Text bei erneutem Klick wieder angesagt wird.
  const announce = (msg: string) => {
    status.textContent = '';
    window.setTimeout(() => {
      status.textContent = msg;
    }, 50);
  };
  const fail = () => {
    selectMail();
    announce(msgFail);
  };
  copyBtn.addEventListener('click', () => {
    const addr = (mailText.textContent ?? '').trim();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(addr)
          .then(() => {
            announce(msgOk);
            copyLabel.textContent = labelCopied;
            copyBtn.classList.add('done');
            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
              copyLabel.textContent = labelCopy;
              copyBtn.classList.remove('done');
            }, 2000);
          })
          .catch(fail);
      } else {
        fail();
      }
    } catch {
      fail();
    }
  });
}

/* Aktiver Nav-Link (nur bei Anker-Links, also auf der Startseite).
   Aktiv ist die Sektion, deren Oberkante zuletzt die Linie unter dem Header
   passiert hat. Im Hero ist kein Link aktiv. */
const spyLinks = new Map<string, Element>();
document.querySelectorAll('#site-nav a[href^="#"]').forEach((link) => {
  spyLinks.set((link.getAttribute('href') ?? '').slice(1), link);
});
const spySections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
const siteHeader = document.querySelector<HTMLElement>('header.site');
if (spyLinks.size > 0 && spySections.length > 0) {
  let activeId: string | null = null;
  let queued = false;
  const update = () => {
    queued = false;
    const line = (siteHeader ? siteHeader.offsetHeight : 0) + 32;
    let current: string | null = null;
    for (const section of spySections) {
      if (section.getBoundingClientRect().top <= line) current = section.id;
    }
    // Am Seitenende erreicht die letzte Sektion die Linie auf hohen Viewports nie.
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atEnd && window.scrollY > 0) current = spySections[spySections.length - 1].id;
    if (current === activeId) return;
    activeId = current;
    spyLinks.forEach((link, id) => {
      if (id === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  const schedule = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
}

/* Sanftes Einblenden beim Scrollen. Nur Elemente unterhalb des sichtbaren Bereichs
   werden versteckt, damit beim Laden nichts aufblitzt. Ohne JS bleibt alles sichtbar. */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll<HTMLElement>(
    'main .sec-head, main .xp, main .card, main .skills > div, main .tl > li, main .mind > li, main .posts > li, main .mailbox, main .links > li',
  );
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('in');
        io.unobserve(el);
        // Danach aufräumen, damit die eigenen Hover-Übergänge der Elemente wieder gelten.
        window.setTimeout(() => el.classList.remove('reveal', 'in'), 600);
      });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  targets.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal');
    io.observe(el);
  });
}
