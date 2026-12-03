import gsap from 'gsap';

/**
 * Choreography for the miniature website inside the laptop
 * (EmbeddedWebExperience.astro), shared by the Full master timeline and
 * the Balanced/Lite adaptive timeline.
 *
 * It only ever ADDS tweens to the caller's single master timeline — no
 * nested timeline, no own clock — so the master keeps duration 1 and every
 * frame is a pure function of scroll. All motion is transform, opacity or
 * an SVG dash offset.
 *
 * The page scroll is exact without measuring: every section is 100cqh and
 * the page is 300cqh, so section k sits at yPercent −100k/3, and the
 * scrollbar thumb (a third of its track) at yPercent 100k. The cursor is
 * the only thing positioned from layout, and always through functions so
 * `invalidateOnRefresh` re-reads it.
 */

export interface MiniWebSchedule {
  /** Hero reveal. */
  heroIn: number;
  heroBuilt: number;
  /** Page scroll to "Lo que hace por ti". */
  toFeatures: number;
  featuresSettled: number;
  /** Page scroll to the shop section (keys keep their first name). */
  toBooking: number;
  bookingSettled: number;
  /** The cursor configures the product, adds it and orders. */
  interactionFrom: number;
  interactionTo: number;
}

export interface MiniWebOptions {
  /** Animated cursor and click ripples (Full, Balanced). */
  cursor: boolean;
  /** Parallax floats, slow hero image push and card details. */
  detail: boolean;
}

type Target = Element | null | Array<Element | null>;

/** gsap.set that skips parts a variant does not render (Lite has no cursor). */
function set(target: Target, vars: gsap.TweenVars): void {
  const list = (Array.isArray(target) ? target : [target]).filter((el): el is Element => !!el);
  if (list.length) gsap.set(list, vars);
}

const NO_OVERWRITE = { overwrite: false as const, immediateRender: false };

function pick<T extends Element = HTMLElement>(root: ParentNode, selector: string): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

/** Centre of `el` in the coordinate space of `ancestor`, from layout only. */
function centreIn(el: HTMLElement | null, ancestor: HTMLElement | null): { x: number; y: number } {
  if (!el || !ancestor) return { x: 0, y: 0 };
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

function parts(root: ParentNode) {
  const demo = root.querySelector<HTMLElement>('[data-web-experience]');
  const scope: ParentNode = demo ?? root;
  const widget = scope.querySelector<HTMLElement>('[data-wd-widget]');
  return {
    demo,
    page: scope.querySelector<HTMLElement>('[data-wd-page]'),
    thumb: scope.querySelector<HTMLElement>('[data-wd-thumb]'),
    navShade: scope.querySelector<HTMLElement>('[data-wd-nav-shade]'),
    fab: scope.querySelector<HTMLElement>('[data-wd-fab]'),
    heroLines: pick(scope, '[data-wd-hero-line]'),
    heroItems: pick(scope, '[data-wd-hero-item]'),
    heroVisual: scope.querySelector<HTMLElement>('[data-wd-hero-visual]'),
    art: scope.querySelector<SVGElement>('[data-wd-art]'),
    swash: scope.querySelector<SVGPathElement>('[data-wd-swash]'),
    floats: pick(scope, '[data-wd-float]'),
    featuresHead: scope.querySelector<HTMLElement>('[data-wd-features-head]'),
    cards: pick(scope, '[data-wd-card]'),
    shopPick: scope.querySelector<HTMLElement>('.wd-mini-shop > i.is-on'),
    shopCart: scope.querySelector<HTMLElement>('.wd-mini-shop__cart'),
    cartBadge: scope.querySelector<HTMLElement>('[data-wd-cart-badge]'),
    chatOut: scope.querySelector<HTMLElement>('.wd-mini-chat__out'),
    mapPin: scope.querySelector<HTMLElement>('.wd-mini-map__pin'),
    steps: pick(scope, '[data-wd-step]'),
    stepBars: pick(scope, '[data-wd-step-bar]'),
    bookCopy: scope.querySelector<HTMLElement>('[data-wd-book-copy]'),
    widget,
    dayPick: scope.querySelector<HTMLElement>('[data-wd-pick="day"]'),
    timePick: scope.querySelector<HTMLElement>('[data-wd-pick="time"]'),
    dayTarget: scope.querySelector<HTMLElement>('[data-wd-option="day-2"]'),
    timeTarget: scope.querySelector<HTMLElement>('[data-wd-option="time-1"]'),
    submit: scope.querySelector<HTMLElement>('[data-wd-submit]'),
    success: scope.querySelector<HTMLElement>('[data-wd-success]'),
    successBadge: scope.querySelector<HTMLElement>('[data-wd-success-badge]'),
    tick: scope.querySelector<SVGPathElement>('[data-wd-success-tick]'),
    cursor: scope.querySelector<HTMLElement>('[data-wd-cursor]'),
    ripple: scope.querySelector<HTMLElement>('[data-wd-ripple]'),
  };
}

/** The resting state before the laptop opens (and the base for scrubbing back). */
function setInitial(p: ReturnType<typeof parts>, opts: MiniWebOptions): void {
  set(p.page, { yPercent: 0 });
  set(p.thumb, { yPercent: 0 });
  set(p.navShade, { opacity: 0 });
  set(p.fab, { opacity: 0, scale: 0.6 });
  set(p.heroLines, { opacity: 0, yPercent: 38 });
  set(p.heroItems, { opacity: 0, y: 8 });
  set(p.heroVisual, { opacity: 0, y: 14, scale: 0.96, transformOrigin: '50% 60%' });
  set(p.swash, { strokeDashoffset: 1 });
  set(p.floats, { opacity: 0, y: 10, yPercent: 0 });
  if (opts.detail) gsap.set(p.art, { scale: 1.1 });
  set(p.featuresHead, { opacity: 0, y: 12 });
  set(p.cards, { opacity: 0, y: 16 });
  if (opts.detail) {
    gsap.set(p.shopPick, { y: 6 });
    gsap.set(p.shopCart, { scale: 0.3, opacity: 0 });
    gsap.set(p.chatOut, { opacity: 0, x: 10 });
    gsap.set(p.mapPin, { yPercent: -70, opacity: 0 });
  }
  set(p.bookCopy, { opacity: 0, y: 12 });
  set(p.steps, { opacity: 0, scale: 0.6 });
  set(p.stepBars, { scaleX: 0 });
  set(p.widget, { opacity: 0, y: 18 });
  set([p.dayPick, p.timePick], { xPercent: 0 });
  set(p.submit, { scale: 1 });
  set(p.cartBadge, { opacity: 0, scale: 0.3 });
  set(p.success, { opacity: 0, scale: 0.97 });
  set(p.successBadge, { scale: 0.5 });
  set(p.tick, { strokeDashoffset: 1 });
  set(p.cursor, { opacity: 0, x: 0, y: 0, scale: 1 });
  set(p.ripple, { opacity: 0, scale: 0.3 });
}

export function addMiniWeb(
  tl: gsap.core.Timeline,
  root: ParentNode,
  s: MiniWebSchedule,
  opts: MiniWebOptions
): void {
  const p = parts(root);
  if (!p.demo || !p.page) return;
  setInitial(p, opts);

  /* ---- 1 · hero builds ------------------------------------------- */
  const heroSpan = s.heroBuilt - s.heroIn;
  tl.to(
    p.heroLines,
    { ...NO_OVERWRITE, opacity: 1, yPercent: 0, duration: heroSpan * 0.5, stagger: heroSpan * 0.12, ease: 'power3.out' },
    s.heroIn
  )
    .to(
      p.heroItems,
      { ...NO_OVERWRITE, opacity: 1, y: 0, duration: heroSpan * 0.4, stagger: heroSpan * 0.1, ease: 'power2.out' },
      s.heroIn + heroSpan * 0.25
    )
    .to(
      p.heroVisual,
      { ...NO_OVERWRITE, opacity: 1, y: 0, scale: 1, duration: heroSpan * 0.6, ease: 'power3.out' },
      s.heroIn + heroSpan * 0.1
    )
    .to(
      p.swash,
      { ...NO_OVERWRITE, strokeDashoffset: 0, duration: heroSpan * 0.4, ease: 'power2.inOut' },
      s.heroIn + heroSpan * 0.6
    )
    .to(
      p.floats,
      { ...NO_OVERWRITE, opacity: 1, y: 0, duration: heroSpan * 0.4, stagger: heroSpan * 0.18, ease: 'back.out(1.6)' },
      s.heroIn + heroSpan * 0.55
    );

  if (opts.detail) {
    /* A slow push on the hero image through the whole hold: the page is
       alive while it waits, and it is still scroll, so it stops when the
       reader does. */
    tl.to(p.art, { ...NO_OVERWRITE, scale: 1, duration: s.featuresSettled - s.heroIn, ease: 'none' }, s.heroIn);
  }

  /* ---- 2 · scroll to features ------------------------------------ */
  const scrollOne = s.featuresSettled - s.toFeatures;
  tl.to(p.page, { ...NO_OVERWRITE, yPercent: -100 / 3, duration: scrollOne, ease: 'power2.inOut' }, s.toFeatures)
    .to(p.thumb, { ...NO_OVERWRITE, yPercent: 100, duration: scrollOne, ease: 'power2.inOut' }, s.toFeatures)
    .to(p.navShade, { ...NO_OVERWRITE, opacity: 1, duration: scrollOne * 0.4, ease: 'none' }, s.toFeatures)
    .to(
      p.fab,
      { ...NO_OVERWRITE, opacity: 1, scale: 1, duration: scrollOne * 0.35, ease: 'back.out(2)' },
      s.toFeatures + scrollOne * 0.55
    )
    .to(
      p.featuresHead,
      { ...NO_OVERWRITE, opacity: 1, y: 0, duration: scrollOne * 0.45, ease: 'power2.out' },
      s.toFeatures + scrollOne * 0.4
    )
    .to(
      p.cards,
      { ...NO_OVERWRITE, opacity: 1, y: 0, duration: scrollOne * 0.45, stagger: scrollOne * 0.16, ease: 'power3.out' },
      s.toFeatures + scrollOne * 0.55
    );

  if (opts.detail) {
    // Floats travel faster than the page: depth.
    tl.to(p.floats, { ...NO_OVERWRITE, yPercent: -120, duration: scrollOne, ease: 'power2.in', stagger: scrollOne * 0.05 }, s.toFeatures);
    const detailAt = s.featuresSettled + scrollOne * 0.1;
    tl.to(p.shopPick, { ...NO_OVERWRITE, y: -4, duration: scrollOne * 0.3, ease: 'power2.out' }, detailAt)
      .to(p.shopCart, { ...NO_OVERWRITE, opacity: 1, scale: 1, duration: scrollOne * 0.3, ease: 'back.out(3)' }, detailAt + scrollOne * 0.06)
      .to(p.chatOut, { ...NO_OVERWRITE, opacity: 1, x: 0, duration: scrollOne * 0.3, ease: 'power2.out' }, detailAt + scrollOne * 0.12)
      .to(p.mapPin, { ...NO_OVERWRITE, opacity: 1, yPercent: 0, duration: scrollOne * 0.3, ease: 'bounce.out' }, detailAt + scrollOne * 0.24);
  }

  /* ---- 3 · scroll to the shop --------------------------------------- */
  const scrollTwo = s.bookingSettled - s.toBooking;
  tl.to(p.page, { ...NO_OVERWRITE, yPercent: -200 / 3, duration: scrollTwo, ease: 'power2.inOut' }, s.toBooking)
    .to(p.thumb, { ...NO_OVERWRITE, yPercent: 200, duration: scrollTwo, ease: 'power2.inOut' }, s.toBooking)
    .to(
      p.bookCopy,
      { ...NO_OVERWRITE, opacity: 1, y: 0, duration: scrollTwo * 0.45, ease: 'power2.out' },
      s.toBooking + scrollTwo * 0.4
    )
    .to(
      p.widget,
      { ...NO_OVERWRITE, opacity: 1, y: 0, duration: scrollTwo * 0.5, ease: 'power3.out' },
      s.toBooking + scrollTwo * 0.5
    );

  /* ---- 4 · the widget is filled in and confirmed ------------------ */
  const at = (f: number): number => s.interactionFrom + (s.interactionTo - s.interactionFrom) * f;
  const len = (f: number): number => (s.interactionTo - s.interactionFrom) * f;

  if (opts.cursor && p.cursor && p.widget) {
    const widget = p.widget;
    const target = (el: HTMLElement | null) => () => centreIn(el, widget);
    const day = target(p.dayTarget);
    const time = target(p.timeTarget);
    const submit = target(p.submit);
    /* Only `to` tweens on the ripple: a fromTo would repaint its "from"
       (a visible ring) whenever the scrub passes back over its start. */
    const click = (f: number): void => {
      tl.to(p.ripple, { ...NO_OVERWRITE, opacity: 0.95, scale: 0.45, duration: len(0.012), ease: 'none' }, at(f))
        .to(p.ripple, { ...NO_OVERWRITE, opacity: 0, scale: 1.5, duration: len(0.06), ease: 'power2.out' }, at(f + 0.012))
        .to(p.ripple, { ...NO_OVERWRITE, scale: 0.3, duration: len(0.005), ease: 'none' }, at(f + 0.075))
        .to(p.cursor, { ...NO_OVERWRITE, scale: 0.82, duration: len(0.025), ease: 'power2.in' }, at(f))
        .to(p.cursor, { ...NO_OVERWRITE, scale: 1, duration: len(0.03), ease: 'power2.out' }, at(f + 0.025));
    };

    tl.fromTo(
      p.cursor,
      { opacity: 0, x: () => widget.offsetWidth * 1.08, y: () => widget.offsetHeight * 1.04 },
      { ...NO_OVERWRITE, opacity: 1, x: () => day().x, y: () => day().y, duration: len(0.2), ease: 'power2.out' },
      at(0)
    );
    click(0.2);
    tl.to(p.dayPick, { ...NO_OVERWRITE, xPercent: 200, duration: len(0.1), ease: 'power3.inOut' }, at(0.22));

    tl.to(p.cursor, { ...NO_OVERWRITE, x: () => time().x, y: () => time().y, duration: len(0.16), ease: 'power2.inOut' }, at(0.34));
    click(0.5);
    tl.to(p.timePick, { ...NO_OVERWRITE, xPercent: 100, duration: len(0.08), ease: 'power3.inOut' }, at(0.52));

    tl.to(p.cursor, { ...NO_OVERWRITE, x: () => submit().x, y: () => submit().y, duration: len(0.16), ease: 'power2.inOut' }, at(0.62));
    click(0.78);
    tl.to(p.submit, { ...NO_OVERWRITE, scale: 0.95, duration: len(0.025), ease: 'power2.in' }, at(0.78))
      .to(p.submit, { ...NO_OVERWRITE, scale: 1, duration: len(0.03), ease: 'power2.out' }, at(0.805));
    tl.to(p.cursor, { ...NO_OVERWRITE, opacity: 0, duration: len(0.08), ease: 'none' }, at(0.88));
  } else {
    tl.to(p.dayPick, { ...NO_OVERWRITE, xPercent: 200, duration: len(0.14), ease: 'power3.inOut' }, at(0.12));
    tl.to(p.timePick, { ...NO_OVERWRITE, xPercent: 100, duration: len(0.12), ease: 'power3.inOut' }, at(0.42));
    tl.to(p.submit, { ...NO_OVERWRITE, scale: 0.95, duration: len(0.04), ease: 'power2.in' }, at(0.7))
      .to(p.submit, { ...NO_OVERWRITE, scale: 1, duration: len(0.05), ease: 'power2.out' }, at(0.74));
  }

  /* The 1-2-3 beside the widget lights up as each step is taken. */
  const cue = opts.cursor ? [0.21, 0.51, 0.79] : [0.2, 0.5, 0.75];
  cue.forEach((f, i) => {
    const step = p.steps[i];
    if (step) tl.to(step, { ...NO_OVERWRITE, opacity: 1, scale: 1, duration: len(0.05), ease: 'back.out(2.4)' }, at(f));
    const bar = p.stepBars[i];
    if (bar) tl.to(bar, { ...NO_OVERWRITE, scaleX: 1, duration: len(0.12), ease: 'power2.inOut' }, at(f + 0.05));
  });

  /* The cart in the widget head picks up the product as it is added. */
  if (p.cartBadge) {
    tl.to(p.cartBadge, { ...NO_OVERWRITE, opacity: 1, scale: 1, duration: len(0.05), ease: 'back.out(3)' }, at(opts.cursor ? 0.79 : 0.72));
  }

  tl.to(p.success, { ...NO_OVERWRITE, opacity: 1, scale: 1, duration: len(0.1), ease: 'power2.out' }, at(0.84))
    .to(p.successBadge, { ...NO_OVERWRITE, scale: 1, duration: len(0.1), ease: 'back.out(2.2)' }, at(0.86))
    .to(p.tick, { ...NO_OVERWRITE, strokeDashoffset: 0, duration: len(0.08), ease: 'power2.out' }, at(0.92));
}

/**
 * Reduced motion: one stable, fully legible frame — the hero of the
 * miniature site, completely built, with nothing waiting to move.
 */
export function setMiniWebStill(root: ParentNode): void {
  const p = parts(root);
  if (!p.demo) return;
  set(p.page, { yPercent: 0 });
  set(p.thumb, { yPercent: 0 });
  set(p.navShade, { opacity: 0 });
  set(p.fab, { opacity: 1, scale: 1 });
  set([...p.heroLines, ...p.heroItems, ...p.floats], { opacity: 1, y: 0, yPercent: 0 });
  set(p.heroVisual, { opacity: 1, y: 0, scale: 1 });
  set(p.art, { scale: 1 });
  set(p.swash, { strokeDashoffset: 0 });
  set([p.featuresHead, ...p.cards, p.bookCopy, p.widget], { opacity: 1, y: 0 });
  set(p.success, { opacity: 0 });
  set(p.cursor, { opacity: 0 });
}
