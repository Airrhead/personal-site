(() => {
  const heading = document.querySelector('.typewriter');
  if (!heading) return;
  const text = heading.querySelector('.typewriter-text');
  const fullText = heading.getAttribute('aria-label');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const characters = Array.from(fullText);
  let position = 0;
  let deleting = false;
  let timer;

  const stop = () => {
    clearTimeout(timer);
    text.textContent = fullText;
    heading.classList.remove('is-typing');
  };
  const tick = () => {
    if (reducedMotion.matches) return stop();
    position += deleting ? -1 : 1;
    text.textContent = characters.slice(0, position).join('');
    let delay = deleting ? 40 : 75;
    if (position === characters.length) {
      deleting = true;
      delay = 2600;
    } else if (position === 0) {
      deleting = false;
      delay = 650;
    } else if (!deleting && characters[position - 1] === ',') {
      delay = 220;
    }
    timer = setTimeout(tick, delay);
  };
  const start = () => {
    clearTimeout(timer);
    if (reducedMotion.matches) return stop();
    position = 0;
    deleting = false;
    text.textContent = '';
    heading.classList.add('is-typing');
    timer = setTimeout(tick, 250);
  };
  reducedMotion.addEventListener('change', start);
  start();
})();
