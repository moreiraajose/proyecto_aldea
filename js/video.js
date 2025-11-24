/* ***** VARIABLES ***** */

const videoContainerList = document.querySelectorAll('.js-videoContainer');

function checkMedia($video, $videoSrcMobile, $videoSrcDesktop) {
    let $videoSrc = $video.querySelector('.js-videoSrc');
    if (window.matchMedia("(min-width: 980px)").matches) {
        if ($video.innerHTML !== '') {
            if ($videoSrc.classList.contains('c-video__src--mobile')) {
                $video.innerHTML = "<source class='c-video__src c-video__src--desktop js-videoSrc' src='" + $videoSrcDesktop +  "' type='video/mp4'>";
                $videoSrc = document.querySelector('.js-videoSrc');
                $video.load();
            }
        } else {
            $video.innerHTML = "<source class='c-video__src c-video__src--desktop js-videoSrc' src='" + $videoSrcDesktop +  "' type='video/mp4'>";
            $videoSrc = document.querySelector('.js-videoSrc');
        }
    } else {
        if ($video.innerHTML !== '') {
            if ($videoSrc.classList.contains('c-video__src--desktop')) {
                $video.innerHTML = "<source class='c-video__src c-video__src--mobile js-videoSrc' src='" + $videoSrcMobile +  "' type='video/mp4'>";
                $videoSrc = document.querySelector('.js-videoSrc');
                $video.load();
            }
        } else {
            $video.innerHTML = "<source class='c-video__src c-video__src--mobile js-videoSrc' src='" + $videoSrcMobile +  "' type='video/mp4'>";
            $videoSrc = document.querySelector('.js-videoSrc');
        }
    }
}

function videoInit($video, $videoContainer, $soundBtn) {
    // FALTA WAYPOINT PARA PAUSA EN SCROLL
    playVideo();

    // VIDEO

    // Events

    $video.onloadstart = () => {
        $videoContainer.classList.add('is-loading')
        // console.log('Loading...')
    }
    $video.oncanplaythrough = () => {
        $video.play()
        $videoContainer.classList.add('is-playing')
    }
    $video.onplaying = () => {
        $videoContainer.classList.remove('is-loading')
        $videoContainer.classList.remove('has-error')
        $videoContainer.classList.add('is-playing')
        // console.log('Playing...')
    }
    $video.onwaiting = () => {
        $videoContainer.classList.add('is-loading')
        $videoContainer.classList.remove('is-playing')
        // console.log('Loading...')
    }
    $video.oprogress = () => {
        $videoContainer.classList.add('is-loading')
        $videoContainer.classList.remove('is-playing')
        // console.log('Loading...')
    }
    $video.onerror = () => {
        $videoContainer.classList.add('has-error')
        $videoContainer.classList.remove('is-playing')
        // console.warning('Error')
    }
    $video.onabort = () => {
        $videoContainer.classList.add('has-error')
        $videoContainer.classList.remove('is-playing')
        // console.warning('Error')
    }

    // Functions

    function playVideo() {
        $videoContainer.classList.add('is-loading')
        $videoContainer.classList.remove('is-paused')
        $video.play()
    } // playVideo

    if ($soundBtn) {
        $soundBtn.addEventListener('click', () => {
            if ($video.muted) {
                console.log('is muted');
                $videoContainer.classList.remove('is-muted');
                $video.muted = false;
                $soundBtn.setAttribute('title', 'Disable Sound');
            } else {
                $videoContainer.classList.add('is-muted');
                $video.muted = true;
                $soundBtn.setAttribute('title', 'Enable Sound');
            }
        });
    }
} // videoInit

videoContainerList.forEach(($videoContainer) => {
    /* ***** VARIABLES ***** */
    const $video = $videoContainer.querySelector('.js-video__video');
    const $videoHolder = $videoContainer.querySelector('.js-video');
    const $videoSrcDesktop = $videoHolder.getAttribute('data-src-desktop');
    const $videoSrcMobile = $videoHolder.getAttribute('data-src-mobile');
    const $soundBtn = $videoContainer.querySelector('.js-video__sound');

    /* ***** FUNCIONES ***** */
    checkMedia($video, $videoSrcMobile, $videoSrcDesktop);
    
    window.addEventListener('resize', () => { checkMedia($video, $videoSrcMobile, $videoSrcDesktop); }, 300);

    // VIDEO
    videoInit($video, $videoContainer, $soundBtn);
});
