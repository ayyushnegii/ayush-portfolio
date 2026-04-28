// Theme toggle
const themeIcon = document.getElementById('theme-toggle');
const mobileIcon = document.getElementById('theme-toggle-mobile');
const rootEl = document.documentElement;

const getStoredTheme = () => localStorage.getItem('theme') || 'light';
const setTheme = (theme) => {
  rootEl.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  const icon = theme === 'dark' ? '🌞' : '🌙';
  themeIcon.textContent = icon;
  if (mobileIcon) mobileIcon.innerHTML = `${icon} Theme`;
};
const toggleTheme = () => setTheme(getStoredTheme() === 'light' ? 'dark' : 'light');
themeIcon.addEventListener('click', toggleTheme);
mobileIcon?.addEventListener('click', toggleTheme);

// Mobile menu
const mobileMenu = document.getElementById('mobile-menu');
const mobileBtn = document.getElementById('mobile-menu-toggle');
mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target?.scrollIntoView({ behavior: 'smooth' });
  });
});

// Contact form stub
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Contact form submitted – replace with real backend.');
});

// Initial theme
setTheme(getStoredTheme());
