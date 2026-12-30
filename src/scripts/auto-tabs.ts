/**
 * Auto-advancing tabs with one shared visual panel (Products, How it works).
 *
 *   section > [data-home] > [data-panel] > [data-slide]…
 *   [data-tab] > button[aria-expanded] + [data-slot] + [data-progress] > span
 *
 * The progress line's CSS animation is the timer (styles/auto-tabs.css). Below 62rem the
 * panel moves into the open tab. Tabs glide to their new height on every change.
 */
export function initAutoTabs(section: HTMLElement) {
  const tabs = Array.from(section.querySelectorAll<HTMLElement>('[data-tab]'));
  const slides = Array.from(section.querySelectorAll<HTMLElement>('[data-slide]'));
  const home = section.querySelector<HTMLElement>('[data-home]')!;
  const panel = section.querySelector<HTMLElement>('[data-panel]')!;
  const narrow = window.matchMedia('(max-width: 61.99rem)');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let latest = 0;

  const place = () => (narrow.matches ? tabs[active]!.querySelector('[data-slot]')! : home).append(panel);

  const select = async (index: number) => {
    // fade the open tab's extras out first; a newer choice made meanwhile wins
    const run = ++latest;
    const leaving = tabs[active]!.querySelector<HTMLElement>('[data-fade]');
    const fade = !still.matches && leaving?.animate({ opacity: 0 }, { duration: 300, easing: 'ease', fill: 'forwards' });
    if (fade) await fade.finished;
    if (run !== latest) return;
    // heights before the change (mid-animation included)
    const before = tabs.map((tab) => tab.offsetHeight);
    tabs.forEach((tab) => tab.getAnimations().forEach((animation) => animation.cancel()));
    active = index;
    tabs.forEach((tab, i) => {
      tab.toggleAttribute('data-open', i === index);
      tab.toggleAttribute('data-done', i < index);
      tab.querySelector('button')!.setAttribute('aria-expanded', String(i === index));
    });
    slides.forEach((slide, i) => {
      slide.toggleAttribute('data-active', i === index);
      slide.inert = i !== index;
    });
    place();
    if (fade) fade.cancel();
    if (still.matches) return;
    const after = tabs.map((tab) => tab.offsetHeight);
    tabs.forEach((tab, i) => {
      if (before[i] !== after[i]) tab.animate({ height: [`${before[i]}px`, `${after[i]}px`] }, { duration: 800, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' });
    });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', (event) => {
      if (panel.contains(event.target as Node)) return;
      select(i);
      // once the tab above has closed, bring this one back if it slid off the top
      if (narrow.matches) setTimeout(() => tab.getBoundingClientRect().top < 0 && tab.scrollIntoView({ block: 'start', behavior: 'smooth' }), 1120);
    });
    tab.querySelector('[data-progress] span')!.addEventListener('animationend', () => select((i + 1) % tabs.length));
  });

  narrow.addEventListener('change', place);
  place();

  new IntersectionObserver(([entry]) => {
    section.toggleAttribute('data-playing', !!entry?.isIntersecting);
    if (entry?.isIntersecting) section.setAttribute('data-seen', '');
  }, { threshold: 0.15 }).observe(section);
}
