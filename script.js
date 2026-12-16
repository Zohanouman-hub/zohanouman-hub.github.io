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
// Reveal work experiences while scrolling

const journeyItems = document.querySelectorAll('.timeline-item');

if (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    const journeyObserver = new IntersectionObserver((entries) => {
        const visibleItems = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) =>
                a.boundingClientRect.top - b.boundingClientRect.top
            );

        visibleItems.forEach((entry, index) => {
            setTimeout(() => {
                entry.target.classList.add('revealed');
            }, index * 150);

            journeyObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.2
    });

    journeyItems.forEach(item => {
        item.classList.add('reveal-ready');
        journeyObserver.observe(item);
    });
}
// Staggered project card entrance

const projectRevealCards =
    document.querySelectorAll('.project-card');

if (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    const cardObserver = new IntersectionObserver((entries) => {
        const visibleCards = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) =>
                a.boundingClientRect.left -
                b.boundingClientRect.left
            );

        visibleCards.forEach((entry, index) => {
            setTimeout(() => {
                entry.target.classList.add('card-visible');
            }, index * 180);

            cardObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.12
    });

    projectRevealCards.forEach(card => {
        card.classList.add('card-reveal');
        cardObserver.observe(card);
    });
}
// Interactive 3D cube with mouse movement

(() => {
    const cubeArea = document.querySelector('.data-art');
    const cube = document.querySelector('.data-cube');

    if (!cubeArea || !cube) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    cube.style.animation = 'none';

    let rotationX = -22;
    let rotationY = 35;

    let targetX = -22;
    let targetY = 35;

    let baseRotation = 35;
    let isHovering = false;

    cubeArea.addEventListener('pointerenter', () => {
        isHovering = true;
        baseRotation = rotationY;
    });

    cubeArea.addEventListener('pointermove', (event) => {
        const rect = cubeArea.getBoundingClientRect();

        const mouseX =
            ((event.clientX - rect.left) / rect.width - 0.5) * 2;

        const mouseY =
            ((event.clientY - rect.top) / rect.height - 0.5) * 2;

        targetY = baseRotation + mouseX * 120;
        targetX = -22 - mouseY * 60;
    });

    cubeArea.addEventListener('pointerleave', () => {
        isHovering = false;
        targetX = -22;
        targetY = rotationY;
    });

    let previousTime = 0;

    function rotateCube(time) {
        const delta = previousTime
            ? Math.min((time - previousTime) / 1000, 0.05)
            : 0;

        previousTime = time;

        if (!isHovering) {
            targetY += 18 * delta;
        }

        const smoothing = 1 - Math.exp(-7 * delta);

        rotationX += (targetX - rotationX) * smoothing;
        rotationY += (targetY - rotationY) * smoothing;

        cube.style.transform = `
            rotateX(${rotationX}deg)
            rotateY(${rotationY}deg)
        `;

        requestAnimationFrame(rotateCube);
    }

    requestAnimationFrame(rotateCube);
})();