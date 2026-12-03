import { cardExamples } from '../data/card-examples';
import { briefStyles, briefUses, buildCardsBriefMessage, type CardsBrief } from '../data/cards-brief';
import { cardsWhatsAppUrl } from '../lib/contact/cards-whatsapp';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const plural = (n: number) => `${n} ${n === 1 ? 'tarjeta' : 'tarjetas'}`;

/* ------------------------------------------------------------ brief */
function initBrief() {
  const form = document.querySelector<HTMLFormElement>('[data-cards-brief]');
  if (!form) return { setQuantity: () => {}, prefill: () => {} };
  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-brief-step]')];
  const dots = [...form.querySelectorAll<HTMLButtonElement>('[data-brief-goto]')];
  const prev = form.querySelector<HTMLButtonElement>('[data-brief-prev]')!;
  const next = form.querySelector<HTMLButtonElement>('[data-brief-next]')!;
  const send = form.querySelector<HTMLAnchorElement>('[data-brief-send]')!;
  const bar = form.querySelector<HTMLElement>('[data-brief-bar]')!;
  const custom = form.querySelector<HTMLElement>('[data-brief-custom]')!;
  const error = form.querySelector<HTMLElement>('[data-brief-error]')!;
  const nameInput = form.querySelector<HTMLInputElement>('[data-brief-name]')!;
  const text = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement).value.trim();
  const checked = (name: string) => [...form.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`)].map((input) => input.value);
  let current = 0;
  form.classList.add('is-enhanced');

  const read = (): CardsBrief => {
    const rawQty = checked('quantity')[0];
    const quantity = rawQty === 'custom' ? Math.max(1, Math.min(500, Math.round(Number(text('customQuantity'))) || 1)) : Number(rawQty || 1);
    return {
      uses: checked('uses'), business: text('business'), sector: text('sector'), locality: text('locality'), reference: text('reference'),
      styles: checked('styles'), colors: text('colors'), artwork: checked('artwork')[0] ?? 'nada', idea: text('idea'), quantity, name: text('name'),
    };
  };

  const update = () => {
    const brief = read();
    const labels = (ids: string[], options: readonly { id: string; label: string }[]) => ids.map((id) => options.find((option) => option.id === id)?.label).filter(Boolean).join(', ');
    const set = (key: string, value: string) => { form.querySelector(`[data-brief-sum="${key}"]`)!.textContent = value; };
    set('uses', labels(brief.uses, briefUses) || 'Por elegir');
    set('business', [brief.business, brief.locality].filter(Boolean).join(' · ') || '—');
    set('styles', labels(brief.styles, briefStyles) || 'Abierto a propuestas');
    set('quantity', plural(brief.quantity));
    form.querySelector('[data-brief-card-name]')!.textContent = brief.business || 'Tu negocio';
    form.querySelector('[data-brief-card-use]')!.textContent = brief.uses.length ? labels(brief.uses.slice(0, 2), briefUses) : 'Tu tarjeta NFC + QR';
    custom.hidden = checked('quantity')[0] !== 'custom';
    const message = buildCardsBriefMessage(brief);
    form.querySelector('[data-brief-preview]')!.textContent = message;
    send.href = cardsWhatsAppUrl(message);
    form.dataset.style = brief.styles[0] ?? '';
  };

  const go = (index: number, focus = true) => {
    const target = Math.max(0, Math.min(steps.length - 1, index));
    const direction = target >= current ? 'forward' : 'back';
    current = target;
    steps.forEach((step, i) => {
      step.hidden = i !== current;
      if (i === current) { step.dataset.enter = direction; step.classList.remove('is-entering'); void step.offsetWidth; step.classList.add('is-entering'); }
    });
    dots.forEach((dot, i) => { dot.toggleAttribute('aria-current', i === current); if (i === current) dot.setAttribute('aria-current', 'step'); dot.classList.toggle('is-done', i < current); });
    bar.style.transform = `scaleX(${(current + 1) / steps.length})`;
    prev.hidden = current === 0;
    next.hidden = current === steps.length - 1;
    send.hidden = current !== steps.length - 1;
    error.hidden = true;
    if (focus) {
      const top = form.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.4) form.scrollIntoView({ block: 'start', behavior: reduceMotion() ? 'auto' : 'smooth' });
      steps[current].querySelector<HTMLElement>('legend')?.setAttribute('tabindex', '-1');
      steps[current].querySelector<HTMLElement>('legend')?.focus({ preventScroll: true });
    }
  };

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (event) => event.preventDefault());
  next.addEventListener('click', () => go(current + 1));
  prev.addEventListener('click', () => go(current - 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
  send.addEventListener('click', (event) => {
    if (text('name')) return;
    event.preventDefault();
    error.hidden = false;
    nameInput.setAttribute('aria-invalid', 'true');
    nameInput.focus();
  });
  nameInput.addEventListener('input', () => { nameInput.removeAttribute('aria-invalid'); error.hidden = true; });

  update();
  go(0, false);

  const tick = (name: string, value: string) => {
    const input = form.querySelector<HTMLInputElement>(`input[name="${name}"][value="${value}"]`);
    if (input) input.checked = true;
  };
  return {
    setQuantity(quantity: number) {
      const preset = form.querySelector<HTMLInputElement>(`input[name="quantity"][value="${quantity}"]`);
      if (preset) preset.checked = true;
      else { tick('quantity', 'custom'); (form.elements.namedItem('customQuantity') as HTMLInputElement).value = String(quantity); }
      update();
      go(0, false);
    },
    prefill(useId: string, idea: string) {
      tick('uses', useId);
      const ideaField = form.elements.namedItem('idea') as HTMLTextAreaElement;
      if (!ideaField.value.includes(idea)) ideaField.value = [ideaField.value.trim(), idea].filter(Boolean).join('\n');
      update();
      go(0, false);
    },
  };
}

/* ------------------------------------------------------------ catálogo */
const exampleUse: Record<string, string> = {
  resenas: 'resenas', 'redes-sociales': 'redes', whatsapp: 'whatsapp', reservas: 'reservas',
  'cartas-digitales': 'carta', 'mi-web': 'web', contacto: 'contacto', acceso: 'otra', 'otra-idea': 'otra',
};

function initCatalog(prefill: (useId: string, idea: string) => void) {
  const dialog = document.querySelector<HTMLDialogElement>('[data-cards-catalog]');
  if (!dialog || dialog.dataset.initialized) return;
  dialog.dataset.initialized = 'true';
  const search = dialog.querySelector<HTMLInputElement>('[data-catalog-search]')!;
  const cards = [...dialog.querySelectorAll<HTMLElement>('[data-example-id]')];
  const categories = [...dialog.querySelectorAll<HTMLButtonElement>('[data-catalog-category]')];
  let category = 'all';
  let trigger: HTMLElement | null = null;
  let oldOverflow = '';
  const normalize = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const filter = () => {
    const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    cards.forEach((card) => {
      const shown = (category === 'all' || card.dataset.category === category) && words.every((word) => normalize(card.dataset.search ?? '').includes(word));
      card.hidden = !shown; if (shown) count++;
    });
    categories.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.catalogCategory === category)));
    dialog.querySelector('[data-catalog-count]')!.textContent = `${count} ${count === 1 ? 'idea para inspirarte' : 'ideas para inspirarte'}`;
    (dialog.querySelector('[data-catalog-empty]') as HTMLElement).hidden = count !== 0;
  };
  const open = (button: HTMLElement, selected = 'all') => {
    trigger = button; category = selected; search.value = ''; filter();
    oldOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    dialog.showModal(); search.focus();
    dialog.querySelector('[data-catalog-scroll]')!.scrollTop = 0;
  };
  document.querySelectorAll<HTMLElement>('[data-open-catalog], [data-card-example]').forEach((button) => button.addEventListener('click', (event) => { event.preventDefault(); open(button, button.dataset.cardExample ?? 'all'); }));
  dialog.querySelector('[data-close-catalog]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { document.body.style.overflow = oldOverflow; trigger?.focus({ preventScroll: true }); });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  search.addEventListener('input', filter);
  categories.forEach((button) => button.addEventListener('click', () => { category = button.dataset.catalogCategory!; filter(); dialog.querySelector('[data-catalog-scroll]')!.scrollTop = 0; }));
  dialog.querySelector('[data-reset-catalog]')!.addEventListener('click', () => { category = 'all'; search.value = ''; filter(); search.focus(); });
  dialog.querySelectorAll<HTMLButtonElement>('[data-configure-example]').forEach((button) => button.addEventListener('click', () => {
    const example = cardExamples.find((item) => item.id === button.dataset.configureExample)!;
    trigger = null;
    dialog.close();
    prefill(exampleUse[example.category] ?? 'otra', `Me gusta la idea «${example.title}» (${example.name}).`);
    document.querySelector('#pedir')?.scrollIntoView({ block: 'start', behavior: reduceMotion() ? 'auto' : 'smooth' });
  }));
}

/* ------------------------------------------------------------ aparición */
function initReveal() {
  const items = [...document.querySelectorAll<HTMLElement>('.ac-included, .ac-included__note--wide, .ac-brief__panel, .ac-brief__summary')];
  if (reduceMotion() || !('IntersectionObserver' in window)) return;
  items.forEach((item) => item.classList.add('ac-reveal'));
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    observer.unobserve(entry.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  items.forEach((item) => observer.observe(item));
}

export function initAltariaCards(): void {
  if (document.documentElement.dataset.altariaCards) return;
  document.documentElement.dataset.altariaCards = 'ready';
  const brief = initBrief();
  initCatalog(brief.prefill);
  initReveal();
}
