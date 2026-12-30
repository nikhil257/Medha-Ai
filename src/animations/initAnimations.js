import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { initRevealSequence } from './revealSequence';

gsap.registerPlugin(ScrollTrigger, SplitText);

const createScrollTrigger = (element) => ({
  trigger: element,
  start: 'top 90%',
});

export const initAnimations = (container) => {
  const context = gsap.context(() => {
    // Headings: words rise from 15px below, out of a blur.
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    container.querySelectorAll('[fd-animate="heading-anime"]').forEach((element) => {
      gsap.set(element, { visibility: 'visible' });
      if (still) return;

      const split = SplitText.create(element, { type: 'words' });
      // background-clip text does not reach a moving word, so each carries its own slice of the gradient.
      element.querySelectorAll('.text-gradient').forEach((gradient) => {
        const whole = gradient.getBoundingClientRect();
        // left on, the parent's clipped gradient paints over the moving line above; revert() restores it.
        gradient.style.background = 'none';
        split.words.filter((word) => gradient.contains(word)).forEach((word) => {
          word.classList.add('text-gradient');
          word.style.backgroundSize = `${whole.width}px 100%`;
          word.style.backgroundPosition = `${whole.left - word.getBoundingClientRect().left}px 0`;
        });
      });

      gsap.fromTo(
        split.words,
        { y: 15, autoAlpha: 0, filter: 'blur(10px)' },
        {
          y: 0,
          autoAlpha: 1,
          filter: 'blur(0px)',
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: createScrollTrigger(element),
          onComplete: () => split.revert(),
        },
      );
    });
  }, container);

  const stopSequence = initRevealSequence(container);

  ScrollTrigger.refresh();

  return () => {
    stopSequence();
    context.revert();
  };
};
