/* Formulaire de devis : pas à pas, validation, compression des photos, envoi vers /api/devis. */
const MAX_PHOTOS = 4;
const MAX_SIDE = 1600;

function compress(file: File): Promise<Blob> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.round(img.naturalWidth * scale);
      const h = Math.round(img.naturalHeight * scale);
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d')!.drawImage(img, 0, 0, w, h);
      c.toBlob((b) => { URL.revokeObjectURL(url); resolve(b || file); }, 'image/jpeg', 0.82);
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
    img.src = url;
  });
}

const phoneOk = (v: string) => v.replace(/[^\d]/g, '').length >= 9;
const emailOk = (v: string) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export function initForms() {
  document.querySelectorAll<HTMLFormElement>('[data-quote-form]').forEach(setup);
}

function setup(form: HTMLFormElement) {
  if (form.dataset.ready) return;
  form.dataset.ready = '1';
  form.classList.add('is-stepper');
  const steps = Array.from(form.querySelectorAll<HTMLFieldSetElement>('.qf-step'));
  const back = form.querySelector<HTMLButtonElement>('[data-back]')!;
  const next = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const progress = form.querySelector<HTMLElement>('[data-progress]')!;
  const info = form.querySelector<HTMLElement>('[data-stepinfo]')!;
  const formError = form.querySelector<HTMLElement>('[data-formerror]')!;
  const success = form.querySelector<HTMLElement>('[data-success]')!;
  const photosInput = form.querySelector<HTMLInputElement>('[data-photos]')!;
  const thumbs = form.querySelector<HTMLUListElement>('[data-thumbs]')!;
  const drop = form.querySelector<HTMLElement>('[data-drop]')!;
  form.querySelector<HTMLInputElement>('[data-t]')!.value = String(Date.now());
  const src = form.querySelector<HTMLInputElement>('[data-source]')!;
  if (!src.value) src.value = location.pathname;

  // Pré-sélection depuis l'URL (?service=Élagage&commune=Le%20Gosier)
  const params = new URLSearchParams(location.search);
  const ps = params.get('service');
  if (ps) form.querySelectorAll<HTMLInputElement>('input[name="services"]').forEach((i) => { if (i.value === ps) i.checked = true; });
  const pc = params.get('commune');
  if (pc) { const sel = form.querySelector<HTMLSelectElement>('select[name="commune"]'); if (sel) sel.value = pc; }

  let current = 0;
  let photos: Blob[] = [];

  const showError = (name: string, show: boolean) => {
    const el = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (el) el.hidden = !show;
    form.querySelectorAll<HTMLElement>(`[name="${name}"]`).forEach((f) => {
      if (f.tagName !== 'INPUT' || (f as HTMLInputElement).type !== 'checkbox' || name === 'consent') f.setAttribute('aria-invalid', show ? 'true' : 'false');
    });
  };

  const validate = (i: number): boolean => {
    const fd = new FormData(form);
    let ok = true;
    const firstBad: string[] = [];
    const check = (name: string, valid: boolean) => { showError(name, !valid); if (!valid) { ok = false; firstBad.push(name); } };
    if (i === 0) check('services', fd.getAll('services').length > 0);
    if (i === 1) check('commune', !!fd.get('commune'));
    if (i === 3) {
      check('name', String(fd.get('name') || '').trim().length >= 2);
      check('phone', phoneOk(String(fd.get('phone') || '')));
      check('email', emailOk(String(fd.get('email') || '').trim()));
      check('consent', fd.get('consent') === 'oui');
    }
    if (!ok) {
      const f = form.querySelector<HTMLElement>(`[name="${firstBad[0]}"]`);
      f?.focus({ preventScroll: false });
    }
    return ok;
  };

  const go = (i: number, focus = true) => {
    current = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach((s, k) => s.classList.toggle('is-active', k === current));
    progress.style.width = `${((current + 1) / steps.length) * 100}%`;
    info.textContent = `Étape ${current + 1} sur ${steps.length}`;
    back.style.display = current === 0 ? 'none' : 'inline-flex';
    next.style.display = current === steps.length - 1 ? 'none' : 'inline-flex';
    submit.style.display = current !== steps.length - 1 ? 'none' : 'inline-flex';
    if (focus) {
      const legend = steps[current].querySelector<HTMLElement>('legend');
      const firstInput = steps[current].querySelector<HTMLElement>('input:not([type=hidden]), select, textarea');
      (window.matchMedia('(pointer: fine)').matches ? firstInput : legend)?.focus?.({ preventScroll: true });
      const top = form.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.6) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  steps.forEach((s) => s.querySelector('legend')?.setAttribute('tabindex', '-1'));
  go(0, false);

  next.addEventListener('click', () => { if (validate(current)) go(current + 1); });
  back.addEventListener('click', () => go(current - 1));
  form.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.name) showError(t.name, false);
  });
  // Entrée = continuer (sauf dans le textarea)
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'TEXTAREA' && current < steps.length - 1) {
      e.preventDefault(); next.click();
    }
  });

  // Photos
  const renderThumbs = () => {
    thumbs.innerHTML = '';
    photos.forEach((b, i) => {
      const li = document.createElement('li');
      const img = document.createElement('img');
      img.src = URL.createObjectURL(b); img.alt = `Photo ${i + 1}`;
      const rm = document.createElement('button');
      rm.type = 'button'; rm.setAttribute('aria-label', `Retirer la photo ${i + 1}`);
      rm.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      rm.addEventListener('click', () => { photos.splice(i, 1); renderThumbs(); });
      li.append(img, rm); thumbs.append(li);
    });
  };
  const addFiles = async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith('image/')).slice(0, MAX_PHOTOS - photos.length);
    for (const f of list) photos.push(await compress(f));
    renderThumbs();
    photosInput.value = '';
  };
  photosInput.addEventListener('change', () => { if (photosInput.files) addFiles(photosInput.files); });
  ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
  drop.addEventListener('drop', (e) => { const dt = (e as DragEvent).dataTransfer; if (dt?.files) addFiles(dt.files); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    for (let i = 0; i < steps.length; i++) { if (!validate(i)) { go(i); return; } }
    formError.hidden = true;
    submit.disabled = true;
    const label = submit.innerHTML;
    submit.textContent = 'Envoi en cours…';
    const fd = new FormData(form);
    fd.delete('photos');
    photos.forEach((b, i) => fd.append('photos', b, `photo-${i + 1}.jpg`));
    try {
      const res = await fetch(form.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Erreur');
      success.hidden = false;
      success.focus();
      (window as any).dataLayer?.push({ event: 'generate_lead', form_id: form.id });
      form.reset(); photos = []; renderThumbs();
    } catch (err) {
      formError.hidden = false;
      formError.innerHTML = "L'envoi n'a pas fonctionné. Réessayez, ou appelez-nous directement au <a class=\"link\" href=\"tel:+590690527740\">0690 52 77 40</a>.";
    } finally {
      submit.disabled = false;
      submit.innerHTML = label;
    }
  });
}
