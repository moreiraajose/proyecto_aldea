
/* ***** VARS ***** */

let formTimer = null;
/* ***** FUNCIONES ***** */


function formValidationInit() {

    const locale = document.querySelectorAll('html')[0].getAttribute('lang');
    // FORM INIT

    let pristine = [];
    let $formsArray = document.querySelectorAll('.js-genericFormInit');
    $formsArray.forEach(($form, i) => {

        // INIT VALIDATION

        let config = {
            // class of the parent element where the error/success class is added
            classTo: 'js-form__label',
            errorClass: 'has-error',
            successClass: 'has-success',
            // class of the parent element where error text element is appended
            errorTextParent: 'js-form__label',
            // type of element to create for the error text
            errorTextTag: 'span',
            // class of the error text element
            errorTextClass: 'c-form__input--error'
        };
        pristine[i] = new Pristine($form, config);
        // locale esta definido arriba en base al lang del html
        Pristine.setLocale(locale)
        Pristine.addMessages(locale, {
            'required': 'Este campo es obligatorio',
            'email': 'Por favor ingrese un email válido',
            'tel': 'Por favor ingrese un teléfono válido',
            'minlength': 'Este campo debe tener al menos ${1} caracteres'
        })

        $form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (pristine[i].validate()) {
                sendForm($form);
            } // if Valid

        });
    }); // foreach $formsArray

} // formValidatformValidationInit


function sendForm($form) {


    // BEFORE SEND

    function beforeSend() {

        // Reset form
        clearTimeout(formTimer);
        formTimer = null;
        $form.classList.remove('is-sent', 'is-success', 'is-error');
        // Set submit values

        const $submit = $form.querySelectorAll('.js-form__submit')[0];
        $submit.setAttribute('disabled', 'disabled');
        $submit.classList.add('is-loading');
        $submit.innerHTML = 'Enviando...';
    } // beforeSend
    
    /********** FETCH Version *********/
    
    beforeSend();
    // SEND FORM
    sendFormDataToApi($form).then(data => {
        // SIMPLE FORM
        const $response = document.querySelectorAll('.js-form__response')[0];
        const $responseText = document.querySelectorAll('.js-form__response-text')[0];
        const $submit = $form.querySelectorAll('.js-form__submit')[0];


        $submit.innerHTML = 'Enviar';
        $submit.classList.remove('is-loading');
        $submit.removeAttribute('disabled');

        $response.classList.add('is-showing');

        if (!$form) {
            $responseText.innerHTML = '503 Servicio no disponible';
            $response.classList.add('is-error');
        } else {
            $responseText.innerHTML = 'Tu mensaje ha sido enviado correctamente!';
            $response.classList.add('is-success');
            gtag('event', 'generate_lead', {
              'lead_source': $form.getAttribute('name'),
              'debug_mode':true
            });
        }

        $form.reset();

        formTimer = setTimeout(function () {
            $response.classList.remove('is-showing');
            $response.classList.remove('is-error');
            $response.classList.remove('is-success');
        }, 5000);
    })

} // sendForm


async function sendFormDataToApi($form) {

    const formData = new FormData($form);

    let method = $form.getAttribute('method') ? $form.getAttribute('method') : 'POST';

    await fetch($form.getAttribute('action'), {
        method: method,
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        body: formData
    });
}

/* ***** TRIGGERS ***** */

formValidationInit();
