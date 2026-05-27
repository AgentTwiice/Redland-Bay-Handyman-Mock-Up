// Mobile navigation toggle
const toggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('nav-list');

if (toggle && navList) {
  toggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Recent Projects carousel arrows
const track = document.querySelector('.project-track');
const prev = document.querySelector('.work-arrow--prev');
const next = document.querySelector('.work-arrow--next');

function step() {
  const card = track?.querySelector('.project-card');
  if (!card) return 320;
  const gap = parseInt(getComputedStyle(track).columnGap || '22', 10) || 22;
  return card.getBoundingClientRect().width + gap;
}

if (track && prev && next) {
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
}
