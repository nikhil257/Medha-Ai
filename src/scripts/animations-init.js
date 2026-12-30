import { initAnimations } from '../animations/initAnimations.js';
import { initDataAnimations } from '../animations/dataAnimations.js';

let cleanup;

function run() {
  cleanup?.();
  cleanup = initAnimations(document.body);
}

if (document.readyState !== 'loading') {
  run();
} else {
  document.addEventListener('DOMContentLoaded', run);
}

// Re-run automatically if Astro View Transitions are ever enabled.
document.addEventListener('astro:page-load', run);

// Counting numbers and filling bars (data-count, data-grow); skipped for reduced motion.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) initDataAnimations(document.body);

// Looping CSS animations (logo marquee, spinners) rest while their section is off screen.
// Scripted ones (hero chart, 3D model, auto tabs) watch their own visibility.
const resting = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.target.classList.toggle('offscreen', !entry.isIntersecting)),
  { rootMargin: '100px' },
);
document.querySelectorAll('main section').forEach((section) => resting.observe(section));
