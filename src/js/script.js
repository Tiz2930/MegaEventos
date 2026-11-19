document.addEventListener('DOMContentLoaded', () => {
  const hamburgerButton = document.querySelector('.menu');
  const mainNav = document.getElementById('main-nav');

  // Control del botón de hamburguesa (abrir/cerrar)
  hamburgerButton.addEventListener('click', () => {
    const isExpanded = hamburgerButton.getAttribute('aria-expanded') === 'true';
    hamburgerButton.setAttribute('aria-expanded', !isExpanded);
    mainNav.classList.toggle('nav-open'); // Alterna la clase 'nav-open'
  });

  // Cierra el menú si se hace clic fuera de él en dispositivos móviles
  document.addEventListener('click', (event) => {
    if (!mainNav.contains(event.target) &&
      !hamburgerButton.contains(event.target) &&
      mainNav.classList.contains('nav-open')) {
      hamburgerButton.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('nav-open');
    }
  });

  // Cierra el menú automáticamente si la pantalla pasa a ser grande (desktop)
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      mainNav.classList.remove('nav-open');
      hamburgerButton.setAttribute('aria-expanded', 'false');
    }
  });
});