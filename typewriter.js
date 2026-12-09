(() => {
  const heading = document.querySelector('.typewriter');
  if (!heading) return;
  const text = heading.querySelector('.typewriter-text');
  const layout = heading.querySelector('.typewriter-layout');
  const fallback = heading.getAttribute('aria-label');
  const greetings = [
    { lang: 'en', text: 'Hiii, my name is Yang Fang!' },
    { lang: 'zh-CN', text: '你好，我的名字是方扬。' },
    { lang: 'fr', text: 'Bonjour, je m’appelle Yang Fang !' },
    { lang: 'de-AT', text: 'Servus, ich heiße Yang Fang!' }
    { lang: 'nl', text: 'Hoi, ik heet Yang Fang!' },
    { lang: 'es', text: '¡Hola, me llamo Yang Fang!' },
    
  
  ];
  // Reserve the tallest greeting at every screen width to avoid layout shifts.
  layout.replaceChildren(...[...greetings, { lang: 'en', text: fallback }].map((greeting) => {
    const span = document.createElement('span');
    span.lang = greeting.lang;
    span.textContent = greeting.text;
    return span;
  }));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let greetingIndex = 0;
  let position = 0;
  let deleting = false;
  let timer;

  const stop = () => {
    clearTimeout(timer);
    text.textContent = fallback;
    text.lang = 'en';
    heading.classList.remove('is-typing');
  };
  const tick = () => {
    if (reducedMotion.matches) return stop();
    const greeting = greetings[greetingIndex];
    const characters = Array.from(greeting.text);
    text.lang = greeting.lang;
    position += deleting ? -1 : 1;
    text.textContent = characters.slice(0, position).join('');
    let delay = deleting ? 35 : greeting.lang === 'zh-CN' ? 135 : 75;
    if (position === characters.length) {
      deleting = true;
      delay = 2400;
    } else if (position === 0) {
      deleting = false;
      greetingIndex = (greetingIndex + 1) % greetings.length;
      delay = 500;
    } else if (!deleting && /[,，]/.test(characters[position - 1])) {
      delay = 200;
    }
    timer = setTimeout(tick, delay);
  };
  const start = () => {
    clearTimeout(timer);
    if (reducedMotion.matches) return stop();
    greetingIndex = 0;
    position = 0;
    deleting = false;
    text.textContent = '';
    heading.classList.add('is-typing');
    timer = setTimeout(tick, 250);
  };
  reducedMotion.addEventListener('change', start);
  start();
})();
