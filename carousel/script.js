(() => {
  const viewport = document.getElementById('carousel-viewport');
  const track = document.getElementById('carousel-track');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const dotsContainer = document.getElementById('carousel-dots');

  const slides = Array.from(track.children);
  const slideCount = slides.length;
  let activeIndex = 0;

  const AUTOPLAY_INTERVAL_MS = 3000;
  let autoplayTimer = null;

  function createDots() {
    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'carousel__dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', `跳转到第 ${index + 1} 张`);
      dot.addEventListener('click', () => goTo(index, true));
      dotsContainer.appendChild(dot);
    });
  }

  function updateUI() {
    const offset = -activeIndex * 100;
    track.style.transform = `translateX(${offset}%)`;
    slides.forEach((slide, i) => {
      slide.setAttribute('aria-hidden', String(i !== activeIndex));
    });
    const dots = Array.from(dotsContainer.children);
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-current', String(i === activeIndex));
    });
  }

  function goTo(index, userInitiated = false) {
    if (index < 0) index = slideCount - 1;
    if (index >= slideCount) index = 0;
    activeIndex = index;
    updateUI();
    viewport.setAttribute('aria-label', `图片轮播，第 ${activeIndex + 1} 张，共 ${slideCount} 张`);
    if (userInitiated) restartAutoplay();
  }

  function next() {
    goTo(activeIndex + 1);
  }

  function prev() {
    goTo(activeIndex - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(next, AUTOPLAY_INTERVAL_MS);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // keyboard support
  function onKeydown(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  }

  // touch swipe support
  let startX = 0;
  let isSwiping = false;
  function onTouchStart(e) {
    if (!e.touches || e.touches.length === 0) return;
    startX = e.touches[0].clientX;
    isSwiping = true;
    stopAutoplay();
  }
  function onTouchMove(e) {
    if (!isSwiping) return;
    // Optional: could add visual drag feedback
  }
  function onTouchEnd(e) {
    if (!isSwiping) return;
    const endX = (e.changedTouches && e.changedTouches[0].clientX) || startX;
    const delta = endX - startX;
    const threshold = 40; // px
    if (delta < -threshold) {
      next();
    } else if (delta > threshold) {
      prev();
    } else {
      // small swipe -> resume autoplay
      startAutoplay();
    }
    isSwiping = false;
  }

  function init() {
    createDots();
    updateUI();
    startAutoplay();

    nextBtn.addEventListener('click', () => goTo(activeIndex + 1, true));
    prevBtn.addEventListener('click', () => goTo(activeIndex - 1, true));

    // Pause on hover/focus, resume on leave/blur
    viewport.addEventListener('mouseenter', stopAutoplay);
    viewport.addEventListener('mouseleave', startAutoplay);
    viewport.addEventListener('focusin', stopAutoplay);
    viewport.addEventListener('focusout', startAutoplay);

    // Keyboard
    viewport.tabIndex = 0; // make focusable container
    viewport.addEventListener('keydown', onKeydown);

    // Touch
    viewport.addEventListener('touchstart', onTouchStart, { passive: true });
    viewport.addEventListener('touchmove', onTouchMove, { passive: true });
    viewport.addEventListener('touchend', onTouchEnd);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

