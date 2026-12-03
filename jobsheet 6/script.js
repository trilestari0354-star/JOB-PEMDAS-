// 1. FITUR DARK MODE SWITCHER (PASTI BERUBAH)
const toggleButton = document.getElementById('darkModeToggle');

if (toggleButton) {
  toggleButton.addEventListener('click', function () {
    const isDark = document.body.classList.toggle('dark-mode');

    if (isDark) {
      document.documentElement.setAttribute('data-bs-theme', 'dark');
      document.body.setAttribute('data-bs-theme', 'dark');
      toggleButton.textContent = 'Mode Terang';
      toggleButton.classList.remove('btn-outline-dark');
      toggleButton.classList.add('btn-outline-light');
    } else {
      document.documentElement.setAttribute('data-bs-theme', 'light');
      document.body.setAttribute('data-bs-theme', 'light');
      toggleButton.textContent = 'Mode Gelap';
      toggleButton.classList.remove('btn-outline-light');
      toggleButton.classList.add('btn-outline-dark');
    }
  });
}