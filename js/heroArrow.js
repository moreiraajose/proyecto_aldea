function clickOnArrow() {
    // Traer arrow de hero
    const $arrow = document.querySelector('.js-nav__anchor');
    // Escucha el clic saliente de arrow.
    $arrow.addEventListener('click', (e) => {
        // Quitar comportamiento por defecto
        e.preventDefault();
        // Traer la altura del header
        const $clientHeight = document.querySelector('.js-header').clientHeight;
        // Traer href de arrow
        const hrefArrow = $arrow.getAttribute('href');
        // Traer el top y restarle el alto de header
        const offsetTop = document.querySelector(hrefArrow).offsetTop - $clientHeight;
        scroll({
            // Pasamos el resultado a el top en scroll()
            top: offsetTop,
            behavior: 'smooth'
        });
    });
}

clickOnArrow();