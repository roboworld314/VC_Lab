export function initializeHeroSlideshow() {
  const carousel = document.querySelector<HTMLElement>('[data-hero-slideshow]');
  if (!carousel || carousel.dataset.ready) return;
  carousel.dataset.ready = 'true';

  const hero = carousel.closest<HTMLElement>('.hero')!;

  const slides = Array.from(carousel.querySelectorAll<HTMLElement>('[data-hero-slide]'));
  const images = slides.map((slide) => slide.querySelector('img')!);
  const selectors = Array.from(carousel.querySelectorAll<HTMLButtonElement>('[data-hero-select]'));
  const pauseButton = carousel.querySelector<HTMLButtonElement>('[data-hero-pause]')!;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentIndex = 0;
  let paused = reducedMotion.matches;
  let ready = false;
  let inView = true;
  let timer: number | undefined;

  function showSlide(index: number) {
    if (!images[index].complete || !images[index].naturalWidth) return;
    currentIndex = index;
    carousel!.dataset.activeSlide = String(index);
    hero.dataset.heroLayout = index === 1 ? 'group' : 'split';
    slides.forEach((slide, i) => {
      slide.setAttribute('aria-hidden', String(i !== index));
      slide.inert = i !== index;
    });
    selectors.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }

  function schedule() {
    window.clearInterval(timer);
    timer = undefined;
    if (ready && !paused && inView && !document.hidden) {
      timer = window.setInterval(() => showSlide((currentIndex + 1) % slides.length), 3000);
    }
    pauseButton.dataset.paused = String(paused);
    pauseButton.setAttribute('aria-label', paused ? 'Play photo slideshow' : 'Pause photo slideshow');
  }

  selectors.forEach((button, index) => button.addEventListener('click', () => {
    showSlide(index);
    schedule();
  }));
  pauseButton.addEventListener('click', () => {
    paused = !paused;
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }).observe(hero);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) paused = true;
    schedule();
  });

  carousel.querySelector<HTMLElement>('[data-hero-controls]')!.hidden = false;
  schedule();
  // Give both photos a full three seconds, starting after the images have decoded.
  void Promise.all(images.map((image) => image.decode().catch(() => {}))).then(() => {
    ready = images.every((image) => image.naturalWidth > 0);
    schedule();
  });
}
