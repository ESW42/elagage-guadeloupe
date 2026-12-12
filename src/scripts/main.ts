import { initForms } from './form';

const reduce = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- En-tête : fond au scroll, méga-menu, menu mobile ---------- */
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 24);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const btn = header.querySelector<HTMLButtonElement>('[data-menu-btn]');
  const menu = header.querySelector<HTMLElement>('[data-menu]');
  if (btn && menu) {
    const set = (open: boolean) => { btn.setAttribute('aria-expanded', String(open)); menu.hidden = !open; };
    btn.addEventListener('click', () => set(menu.hidden));
    const li = btn.closest('li')!;
    let tm = 0;
    if (matchMedia('(hover: hover)').matches) {
      li.addEventListener('mouseenter', () => { clearTimeout(tm); set(true); });
      li.addEventListener('mouseleave', () => { tm = window.setTimeout(() => set(false), 160); });
    }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
    document.addEventListener('click', (e) => { if (!li.contains(e.target as Node)) set(false); });
  }

  const burger = header.querySelector<HTMLButtonElement>('[data-burger]');
  const mm = header.querySelector<HTMLElement>('[data-mobile-menu]');
  if (burger && mm) {
    const set = (open: boolean) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      mm.hidden = !open;
      header.classList.toggle('menu-open', open);
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) lenis?.stop(); else lenis?.start();
    };
    burger.addEventListener('click', () => set(mm.hidden));
    mm.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mm.hidden) { set(false); burger.focus(); } });
  }
}

/* ---------- Liens « Devis » : si un formulaire est sur la page, on y va ---------- */
function initDevisLinks() {
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('[data-devis-link]');
    if (!a) return;
    const form = document.querySelector<HTMLFormElement>('[data-quote-form]');
    if (!form) return;
    e.preventDefault();
    const y = form.getBoundingClientRect().top + scrollY - 90;
    if (lenis) lenis.scrollTo(y, { duration: 1.1 }); else scrollTo({ top: y, behavior: reduce.matches ? 'auto' : 'smooth' });
    setTimeout(() => form.querySelector<HTMLElement>('.qf-step.is-active input, .qf-step.is-active select')?.focus({ preventScroll: true }), 900);
  });
}

/* ---------- Barre mobile : masquée quand le formulaire est visible ---------- */
function initMobileBar() {
  const bar = document.querySelector<HTMLElement>('[data-mobile-bar]');
  const forms = document.querySelectorAll('[data-quote-form]');
  if (!bar || !forms.length) return;
  const seen = new Set<Element>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
    bar.classList.toggle('is-hidden', seen.size > 0);
  }, { threshold: 0, rootMargin: '0px 0px -96px 0px' }); // masquée dès qu'un formulaire touche la zone de la barre
  forms.forEach((f) => io.observe(f));
}

/* ---------- Avant / après ---------- */
function initBeforeAfter() {
  document.querySelectorAll<HTMLElement>('[data-ba]').forEach((el) => {
    const input = el.querySelector<HTMLInputElement>('input[type=range]');
    if (!input) return;
    const set = () => el.style.setProperty('--pos', `${input.value}%`);
    input.addEventListener('input', set);
    set();
    // Pointeur (souris + tactile) : le cadre entier pilote le curseur.
    // touch-action: pan-y laisse le scroll vertical au navigateur ; un glissé horizontal déplace la ligne.
    const frame = input.parentElement as HTMLElement;
    let active = false;
    const move = (ev: PointerEvent) => {
      const r = frame.getBoundingClientRect();
      const v = Math.min(100, Math.max(0, ((ev.clientX - r.left) / r.width) * 100));
      input.value = String(Math.round(v));
      set();
    };
    frame.addEventListener('pointerdown', (ev) => {
      active = true;
      if (ev.pointerType === 'mouse') { frame.setPointerCapture(ev.pointerId); move(ev); }
    });
    frame.addEventListener('pointermove', (ev) => { if (active && (ev.pointerType !== 'mouse' || ev.buttons)) move(ev); });
    const stop = () => { active = false; };
    frame.addEventListener('pointerup', stop);
    frame.addEventListener('pointercancel', stop);
  });
}

/* ---------- Marquee : pause accessible ---------- */
function initMarquee() {
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((m) => {
    const btn = m.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
    btn?.addEventListener('click', () => {
      const paused = m.classList.toggle('is-paused');
      btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'Relancer le défilement' : 'Mettre en pause le défilement');
    });
  });
}

/* ---------- 3D : chargée seulement à l'approche de la section ---------- */
function initPalmLazy() {
  const root = document.querySelector<HTMLElement>('[data-palm]');
  if (!root) return;
  if (reduce.matches) return; // version fixe (image + chapitres) conservée
  // Chapitres texte + barre de progression : indépendants du WebGL
  const chapters = Array.from(root.querySelectorAll<HTMLElement>('[data-chapter]'));
  const bar = root.querySelector<HTMLElement>('[data-palm-progress]');
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = root.getBoundingClientRect();
    const total = root.offsetHeight - innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    chapters.forEach((c) => {
      const a = Number(c.dataset.from), b = Number(c.dataset.to);
      c.classList.toggle('is-active', p >= a && (p < b || b === 1));
    });
    if (bar) bar.style.transform = `scaleY(${p})`;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
  // three.js (~140 Ko gzip) n'est chargé qu'après le chargement complet de la page,
  // pendant un temps mort, et seulement quand la section approche : rien ne pèse sur le LCP.
  const start = () => {
    const io = new IntersectionObserver(async ([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      try {
        const { initPalm } = await import('./palm');
        initPalm(root);
      } catch (err) { console.warn('3D indisponible', err); }
    }, { rootMargin: '600px 0px' });
    io.observe(root);
  };
  const idle = (fn: () => void) => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 1200));
  // Uniquement après une vraie interaction (scroll, toucher, clavier) : jamais au premier rendu.
  const arm = () => {
    const evs = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    const go = () => { evs.forEach((e) => removeEventListener(e, go)); idle(start); };
    evs.forEach((e) => addEventListener(e, go, { passive: true, once: true }));
  };
  if (document.readyState === 'complete') arm();
  else addEventListener('load', arm, { once: true });
}

/* ---------- Défilement doux + révélations (GSAP + Lenis), chargés après le premier rendu ---------- */
let lenis: any = null;
async function initMotion() {
  if (reduce.matches) return;
  const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
    import('lenis'), import('gsap'), import('gsap/ScrollTrigger'),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  const finePointer = matchMedia('(pointer: fine)').matches;
  if (finePointer) {
    lenis = new Lenis({ lerp: 0.1, anchors: { offset: -90 }, stopInertiaOnNavigate: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const vh = innerHeight;
  // Contenu visible par défaut ; on ne pose l'état de départ qu'au moment où l'animation démarre,
  // et jamais sur ce qui est déjà à l'écran au chargement.
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < vh) return;
    const type = el.dataset.reveal;
    ScrollTrigger.create({
      trigger: el, start: 'top bottom-=40', once: true,
      onEnter: () => {
        if (type === 'image') gsap.fromTo(el, { clipPath: 'inset(12% 6% 12% 6% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.1, ease: 'expo.out', clearProps: 'clipPath' });
        else if (type === 'items') gsap.fromTo(el.children, { y: 36 }, { y: 0, duration: 0.9, ease: 'power3.out', stagger: { each: 0.07, amount: Math.min(0.5, el.children.length * 0.07) }, clearProps: 'transform' });
        else gsap.fromTo(el, { y: 40 }, { y: 0, duration: 1, ease: 'power3.out', clearProps: 'transform' });
      },
    });
  });
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax || 0.12);
    gsap.fromTo(el, { yPercent: -amt * 50 }, { yPercent: amt * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  reduce.addEventListener('change', () => location.reload());
}

initHeader();
initDevisLinks();
initForms();
initMobileBar();
initBeforeAfter();
initMarquee();
initPalmLazy();
// GSAP + Lenis : après le chargement complet, pendant un temps mort (le contenu est déjà visible sans eux)
const startMotion = () => {
  const run = () => (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(() => initMotion()));
  if ('requestIdleCallback' in window) (window as any).requestIdleCallback(run, { timeout: 1500 });
  else setTimeout(run, 300);
};
if (document.readyState === 'complete') startMotion();
else addEventListener('load', startMotion, { once: true });
