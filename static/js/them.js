// ================================
// Dark/Light Theme Toggle Management
// ================================
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Load saved theme or system default
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  if (savedTheme === 'dark') body.classList.add('dark-mode');
  else body.classList.remove('dark-mode');
} else {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    body.classList.add('dark-mode');
  } else {
    body.classList.remove('dark-mode');
  }
}

// Toggle theme on button click and save preference
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

