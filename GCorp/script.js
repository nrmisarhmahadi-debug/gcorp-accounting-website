// GCorp Landing Page interactions

// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });
}

// Footer year
const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Scroll reveal animation
if ('IntersectionObserver' in window) {
  const revealItems = document.querySelectorAll(
    '.intro-grid, .section-heading, .service-card, .why-copy, .benefit, .quote-inner, .contact-panel'
  );

  revealItems.forEach((item) => item.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
}

// Sun / moon theme toggle
const themeToggle = document.getElementById('themeToggle');
const themeTooltip = document.getElementById('themeTooltip');

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Tukar kepada light mode' : 'Tukar kepada dark mode'
    );
    themeToggle.title = isDark ? 'Tukar ke light mode' : 'Tukar ke dark mode';
  }

  if (themeTooltip) {
    themeTooltip.textContent = isDark ? 'Tukar ke light mode' : 'Tukar ke dark mode';
  }
}

// Load saved preference
let savedTheme = null;
try {
  savedTheme = localStorage.getItem('gcorp-theme');
} catch (error) {
  // Continue with light mode if browser storage is unavailable.
}
applyTheme(savedTheme === 'dark');

// Change theme when the round icon is clicked
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-mode');
    applyTheme(isDark);

    try {
      localStorage.setItem('gcorp-theme', isDark ? 'dark' : 'light');
    } catch (error) {
      // Theme still changes for the current page session.
    }
  });
}
