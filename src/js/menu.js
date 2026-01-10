const menuButton = document.querySelector('.header__btn');
const mobileNav = document.querySelector('.nav--mobile');
menuButton.addEventListener('click', () => {
    mobileNav.classList.toggle('nav--mobile--open');
    document.body.classList.toggle('no-scroll');
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.ariaExpanded = !isExpanded;
});

