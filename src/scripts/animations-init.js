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
