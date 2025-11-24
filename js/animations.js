// LIMITS IDS

function animateIds() {
    let count = 1;

    let $animateTriggerWaypointsArray = document.querySelectorAll('.js-transition');
    $animateTriggerWaypointsArray.forEach($el => {
        
        if( !$el.getAttribute('id') ){
            $el.setAttribute('id','dy-el-'+count);
            count++;
        }

    });

} // animateIds



// WAYPOINTS

function waypointsInit() {

    // TRANSITION

    let $transitionWaypointsArray = document.querySelectorAll('.js-transition');
    $transitionWaypointsArray.forEach($element => {

        let elementId = $element.getAttribute('id');


        // APPEAR

        // Scrolling Down
        
        new Waypoint({
            element: document.getElementById( elementId ),
            handler: function(direction){
                if( direction === 'down' ){

                    // console.log('ENTRA scrolling DOWN')
                    let $el = this.element;
                    $el.classList.add('is-visible', 'down');

                }
            },
            offset: '65%'
        });

        // Scrolling Up
        
        new Waypoint({
            element: document.getElementById( elementId ),
            handler: function(direction){
                if( direction === 'up' ){

                    // console.log('ENTRA scrolling UP')
                    let $el = this.element;
                    $el.classList.add('is-visible', 'up');

                }
            },
            offset: '10%'
        });
        
        // DISAPPEAR

        // Scrolling Down

        /*
        new Waypoint({
            element: document.getElementById( elementId ),
            handler: function(direction){
                if( direction === 'down' ){

                    // console.log('SE VA scrolling DOWN')
                    let $el = this.element;
                    $el.classList.remove('is-visible', 'up', 'down');

                }
            },
            offset: function(){
                return -this.element.clientHeight
            }
        });

        // Scrolling Up
        
        new Waypoint({
            element: document.getElementById( elementId ),
            handler: function(direction){
                if( direction === 'up' ){

                    // console.log('SE VA scrolling UP')
                    let $el = this.element;
                    $el.classList.remove('is-visible', 'up', 'down');

                }
            },
            offset: '100%'
        });
        */

    }); // forEach Transition


} // waypointsInit


// INIT
animateIds();
waypointsInit();