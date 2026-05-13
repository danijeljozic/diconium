(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const current = document.getElementById('currentSlide');
  const total = document.getElementById('totalSlides');
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  const dots = document.getElementById('dots');
  let index = 0;
  let wheelLock = false;
  let touchStartX = 0;
  total.textContent = String(slides.length).padStart(2, '0');

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `go to slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dots.appendChild(dot);
  });

  function goTo(nextIndex) {
    index = Math.max(0, Math.min(slides.length - 1, nextIndex));
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
      slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
    });
    [...dots.children].forEach((dot, i) => dot.classList.toggle('is-active', i === index));
    current.textContent = String(index + 1).padStart(2, '0');
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
  }

  function advance(direction) { goTo(index + direction); }

  prev.addEventListener('click', () => advance(-1));
  next.addEventListener('click', () => advance(1));

  window.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
      event.preventDefault();
      advance(1);
    }
    if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      advance(-1);
    }
    if (event.key === 'Home') goTo(0);
    if (event.key === 'End') goTo(slides.length - 1);
  });

  window.addEventListener('wheel', event => {
    if (wheelLock || Math.abs(event.deltaY) < 30) return;
    wheelLock = true;
    advance(event.deltaY > 0 ? 1 : -1);
    setTimeout(() => { wheelLock = false; }, 650);
  }, { passive: true });

  window.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  window.addEventListener('touchend', event => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 48) advance(delta < 0 ? 1 : -1);
  }, { passive: true });

  goTo(0);
})();
