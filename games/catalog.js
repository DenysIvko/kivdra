const choice = new URLSearchParams(location.search).get('lang');
const languages = ['en', 'pl', 'uk'];
const preferred = choice || navigator.language.split('-')[0];
const language = languages.includes(preferred) ? preferred : 'en';
const nav = document.querySelector('nav');
const wink = document.querySelector('.wink');

if (language !== 'en') {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-' + language + ']').forEach(node => {
    node.textContent = node.dataset[language];
  });
  const description = document.querySelector('meta[name="description"]');
  if (language === 'pl') description.content = description.dataset.plDescription;
  nav.setAttribute('aria-label', language === 'pl' ? 'Język' : 'Мова');
  wink.setAttribute('aria-label', language === 'pl' ? 'Konfetti' : 'Конфеті');
}

nav.querySelector('[hreflang="' + language + '"]').setAttribute('aria-current', 'page');
nav.hidden = false;
if (languages.includes(choice)) {
  document.querySelectorAll('[data-catalog]').forEach(link => {
    link.search = '?lang=' + language;
  });
}

// Keep the original greeting's wink and confetti.
wink.hidden = false;
wink.addEventListener('click', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { x, y, width, height } = wink.getBoundingClientRect();
  const colors = ['#ff572c', '#ffc500', '#567cf7', '#21b88b'];
  for (let i = 0; i < 32; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.background = colors[i % colors.length];
    piece.style.left = x + width / 2 + 'px';
    piece.style.top = y + height / 2 + 'px';
    document.body.append(piece);
    const dx = Math.random() * 440 - 220;
    const dy = -Math.random() * 150;
    piece.animate([
      { transform: 'scale(0)' },
      { transform: `translate(${dx}px,${dy}px) rotate(240deg)`, offset: .36 },
      { transform: `translate(${dx * 1.5}px,220px) rotate(600deg)`, opacity: 0 }
    ], 650 + Math.random() * 600).onfinish = () => piece.remove();
  }
});
