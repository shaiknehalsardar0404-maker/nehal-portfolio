// Header turns solid on scroll; nav highlights the section in view.
const bar = document.getElementById('bar');
const links = [...document.querySelectorAll('[data-nav]')];
const onScroll = () => bar.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.nav === e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
['home', 'work', 'about'].forEach(id => io.observe(document.getElementById(id)));

// Work tiles open their case study.
document.querySelectorAll('.tile[href^="#"]').forEach(t => t.addEventListener('click', () => {
  const d = document.querySelector(t.getAttribute('href'));
  if (d && d.tagName === 'DETAILS') d.open = true;
}));

// Remove the video element if no showreel file is present, so the placeholder shows.
const v = document.querySelector('.hero video');
if (v) v.querySelector('source').addEventListener('error', () => v.remove());

document.getElementById('yr').textContent = new Date().getFullYear();
