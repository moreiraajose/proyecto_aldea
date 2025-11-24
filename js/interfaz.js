/* ***** FUNCIONES ***** */


// ! DEBOUNCE

function debounce(func, wait, immediate) {
    var timeout;
    return function () {
        var context = this, args = arguments;
        var later = function () {
            timeout = null;
            if (!immediate)
                func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow)
            func.apply(context, args);
    };
} // debounce



// ! SCROLL POSITION

const $html = document.querySelector('html');
const $body = document.querySelector('body');

function saveScrollPosition() {
    $html.classList.add('disable-smooth-scroll');

    if( !localStorage.getItem('scrollPosition') ){
        localStorage.setItem('scrollPosition', window.pageYOffset );
    }
} // saveScrollPosition

function resetScrollPosition() {
    if( localStorage.getItem('scrollPosition') ){
        document.documentElement.scrollTop = localStorage.getItem('scrollPosition');
        localStorage.removeItem('scrollPosition');
    }
    $html.classList.remove('disable-smooth-scroll');
} // resetScrollPosition



// ! DISABLE FOCUS

function generalEvents() {

    const els = document.querySelectorAll('a, button, input[type="checkbox"]');
    els.forEach( ($el) => {
        $el.addEventListener('click', () => {
            $el.blur();
        })
    })

} // generalEvents

// HEADER WAYPOINTS

function headerFixedInit() {
    //variables
    const elementId = 'js-header-limit';
    const $header = document.querySelector('.js-header');
    
    //new class
    new Waypoint({
        element: document.getElementById(elementId),
        handler: function (direction) {
            if (direction == 'down') {
                $header.classList.add('is-fixed');
            } else {
                $header.classList.remove('is-fixed');
            }
        }
    });
} // headerFixedInit




/* ***** TRIGGERS ***** */

generalEvents();
headerFixedInit();