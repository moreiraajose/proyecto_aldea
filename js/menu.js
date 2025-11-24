function navInit() {                                                                           
    // variables

    // Traer body.
    const $body = document.querySelector('body');
    // Traer header.
    const $header = document.querySelector('.js-header');
    // Traer logo.
    const $logoHeader = document.querySelector('.js-header__logo');
    // Traer el boton toggle.
    const $navToggle = document.querySelector('.js-nav__toggle');
    // Traer la navegacion.
    const $navList = document.querySelector('.js-nav__list');
    // Traer la lista con los links de la navegacion.
    const navLinks = $navList.querySelectorAll('.js-nav__link');

    //functions

    function hideNav() {                                                                       
        // Añadir "is-closing" a la navegacion.
        $navList.classList.add('is-closing');
        // Añadir "is-closing" al logo.
        $logoHeader.classList.add('is-closing');
        // Añadir "is-active" al logo.
        $logoHeader.classList.remove('is-active');
        // Remover "is-open" de body.
        $body.classList.remove('is-open');
    }

    function clickOnLink($link) {
        // Escucha los click salientes del link.
        $link.addEventListener('click', (e) => {
            // Header fixed
            headerFixedInit();
            // Quitar comportamiento por defecto
            e.preventDefault();
            // Traer la altura del header
            const $clientHeight = document.querySelector('.js-header').clientHeight;
            // Traer href del link actual
            const hrefLink = $link.getAttribute('href');
            // Traer el top y restarle el alto de header
            const offsetTop = document.querySelector(hrefLink).offsetTop - $clientHeight;
            scroll({
                // Pasamos el resultado a el top en scroll()
                top: offsetTop,
                behavior: 'smooth'
            });
            // Si checked es true.
            if ($navToggle.checked) {
                hideNav();
                // Pasar checked en false.
                $navToggle.checked = false;
            }
        });
    }

    //eventListeners

    // Escuchar los click salientes de $navToggle.
    $navToggle.addEventListener('click', () => {
        // Header fixed
        $header.classList.remove('is-fixed');
        // Añadir "is-active" al logo.
        $logoHeader.classList.add('is-active');
        // Añadir "is-open" a body.
        $body.classList.add('is-open');
        // Si checked es false.
        if (!$navToggle.checked) {
            // Header fixed
            headerFixedInit();
            hideNav();
        }
        // Si $navList contiene "is-clsoing".
        else if ($navList.classList.contains('is-closing')) {
            // Remover la clase "is-closing".
            $navList.classList.remove('is-closing');
            $logoHeader.classList.remove('is-closing');
        }
    });
    // Escuchar el evento animationend.
    $navList.addEventListener('animationend', () => {
        // Si $navList contiene "is-clsoing".
        if ($navList.classList.contains('is-closing')) {
            // Remover la clase "is-closing".
            $navList.classList.remove('is-closing');
            $logoHeader.classList.remove('is-closing');
        }
    });

    //foreach

    // Recorrer los links de la navegacion.
    navLinks.forEach($link => {
        // Pasar los links a la funcion clickOnLinks().
        clickOnLink($link);
    });
}// fin navInit().
navInit();                                                                                     