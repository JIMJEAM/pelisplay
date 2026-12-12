// MENU VARIABLES
const menuButton = document.querySelector('#menu-button');
const menuItems = document.querySelector('#menu');
const menuButtonSpans = document.querySelectorAll('#menu-button span');
const links = document.querySelectorAll('#menu a');
const main = document.querySelector('main');
menuButton.addEventListener('click', () => {
  menuItems.classList.toggle('hidden');
  main.classList.toggle('opacity-10');

  menuButtonSpans.forEach((span) => {
    span.classList.toggle('animado');
  });
});

links.forEach((link) => {
  link.addEventListener('click', () => {
    menuItems.classList.add('hidden');
    main.classList.remove('opacity-10');
    menuButtonSpans.forEach((span) => {
      span.classList.remove('animado');
    });
  });
});

// CIERRA MENU ON RESIZE

window.onresize = function () {
  let w = window.outerWidth;
  if (w > 768) {
    menuItems.classList.add('hidden');
    menuButtonSpans.forEach((span) => {
      span.classList.remove('animado');
    });
  }
};

/**DARK MODE*/

const darkButton = document.querySelector('#darkButton');

if (darkButton) {
  const themeRoot = document.documentElement;
  const themeIcon = darkButton.querySelector('i');

  function updateThemeButton() {
    const isDark = themeRoot.classList.contains('dark');
    const nextTheme = isDark ? 'claro' : 'oscuro';

    darkButton.setAttribute('aria-label', `Cambiar al tema ${nextTheme}`);
    darkButton.setAttribute('aria-pressed', String(isDark));
    darkButton.title = `Cambiar al tema ${nextTheme}`;

    if (themeIcon) {
      themeIcon.classList.toggle('bi-sun-fill', isDark);
      themeIcon.classList.toggle('bi-moon-stars-fill', !isDark);
    }
  }

  updateThemeButton();

  darkButton.addEventListener('click', function () {
    const useDarkTheme = !themeRoot.classList.contains('dark');

    themeRoot.classList.toggle('dark', useDarkTheme);
    localStorage.setItem('color-theme', useDarkTheme ? 'dark' : 'light');
    updateThemeButton();
  });
}

/*AOS ANIMATION*/

AOS.init({
  duration: 1200,
  offset: 100,
});


