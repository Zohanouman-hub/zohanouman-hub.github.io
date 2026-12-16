// Project filters. The HTML contains every card so the site still works without JavaScript.
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
const projectCount = document.getElementById('project-count');

function applyFilter(filter) {
  let visible = 0;
  projectCards.forEach(card => {
    const categories = card.dataset.category.split(' ');
    const show = filter === 'all' || categories.includes(filter);
    card.hidden = !show;
    if (show) visible++;
  });
  filterButtons.forEach(button => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  projectCount.textContent = visible + (visible === 1 ? ' project' : ' projects');
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => applyFilter(button.dataset.filter));
});

// Make the mobile navigation open and close.
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');

function closeMenu() {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

// A hero card should always reveal its project, even after a different filter was selected.
document.querySelectorAll('.hero-image').forEach(link => {
  link.addEventListener('click', () => applyFilter('all'));
});

// Highlight the current section in the navigation as the reader scrolls.
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main section[id]')];
function updateActiveNav() {
  let current = 'home';
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 150) current = section.id;
  }
  navLinks.forEach(link => {
    const active = link.getAttribute('href') === '#' + current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('resize', updateActiveNav);
updateActiveNav();
