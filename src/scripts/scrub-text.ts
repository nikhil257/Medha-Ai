import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll<HTMLElement>('[data-scrub]').forEach((text) => {
  const { chars } = SplitText.create(text, { type: 'words,chars', aria: 'none' });
  const brand = chars.filter((char) => char.closest('[data-brand]'));
  const brandColor = gsap.utils.interpolate(['#95a2ef', '#b4a6ff', '#cba9ee']);

  // Each letter goes black → pink → lavender → blue → its resting colour, so a gradient band leads the fill.
  const timeline = gsap.timeline({
    scrollTrigger: { trigger: text, start: 'top 85%', end: 'bottom 45%', scrub: true },
  });
  chars.forEach((char, i) => {
    const n = brand.indexOf(char);
    const rest = n < 0 ? '#101010' : brandColor(n / (brand.length - 1));
    timeline.fromTo(
      char,
      { color: '#101010' },
      { keyframes: { color: ['#e0b0de', '#b4a6ff', '#7fa8f2', rest], easeEach: 'none' }, ease: 'none', duration: 24 },
      i,
    );
  });
});
