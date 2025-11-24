/* ***** FUNCIONES ***** */



document.addEventListener('DOMContentLoaded', function () {
    const select = document.getElementById('languageSelect');
    const currentPath = window.location.pathname;

    if (currentPath.includes('/en/')) {
        select.value = '/en/';
    } else if (currentPath.includes('/de/')) {
        select.value = '/de/';
    } else {
        select.value = '/';
    }
});

function changeLanguage() {
    const select = document.getElementById('languageSelect');
    window.location.href = select.value;
}


/* ***** TRIGGERS ***** */