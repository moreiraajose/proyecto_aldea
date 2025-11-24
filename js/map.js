// ! LOAD SCRIPT
function loadScript(url, callback) {
    let script = document.createElement('script');
    script.type = 'text/javascript';
    if (script.readyState) {
      // only required for IE <9
      script.onreadystatechange = () => {
        if (script.readyState === 'loaded' || script.readyState === 'complete') {
          script.onreadystatechange = null;
          callback();
        }
      };
    } else {
      //Others
      script.onload = () => {
        callback();
      };
    }
  
    script.src = url;
    document.getElementsByTagName('head')[0].appendChild(script);
  } // loadScript



// ! LAZY MAP

let mapRendered = false;

function lazyMapWaypoints(){
    
    const $map = document.getElementById('mapa');
    
    // Scrolling Down

    new Waypoint({
        element: $map,
        handler: function(direction) {
            if( direction === 'down' ){

                // console.log('ENTRA scrolling DOWN')
                lazyLoadMap();

            }
        },
        offset: '100%'
    });
    // Scrolling Up
    new Waypoint({
        element: $map,
        handler: function(direction) {
            if( direction === 'up' ){

                // console.log('ENTRA scrolling UP')
                lazyLoadMap();

            }
        },
        offset: function() {
            return -this.element.clientHeight
        }
    });
    
} // lazyMapWaypoints


function lazyLoadMap(){
    
    if (mapRendered === false){
        loadScript('//maps.googleapis.com/maps/api/js?sensor=true&key=AIzaSyBNPfAHguivwJS4rlDcuu5xTjZuyWtQSwk&amp&callback=initMap&v=weekly', () => {
            mapRendered = true;
           console.log('rendered map');
        });
    }
    
} // lazyLoadMap


const mapStyles = [
    {
        "featureType": "all",
        "elementType": "labels.text",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "all",
        "elementType": "labels.icon",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "landscape",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#f1efe8"
            }
        ]
    },
    {
        "featureType": "landscape.natural",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#f1efe8"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#b2ac83"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry.stroke",
        "stylers": [
            {
                "color": "#b2ac83"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "labels.icon",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#8ac0c4"
            }
        ]
    }
]


// MAP INIT
// https://developers.google.com/maps/documentation/javascript/examples/map-simple

let map;
function initMap() {
    const myLatLng = { lat: -34.785776757058706, lng: -55.907644328944514 };
    map = new google.maps.Map(document.getElementById('mapa'), {
        center: myLatLng,
        zoom: 15,
        disableDefaultUI: true,
        styles: mapStyles
    });
    const icon = {
        url: '/assets/images/static/marker.svg',
        scaledSize: new google.maps.Size(50, 50), // scaled size
        // origin: new google.maps.Point(0,0), // origin
        // anchor: new google.maps.Point(0, 0) // anchor
    };
    new google.maps.Marker({
        position: myLatLng,
        map,
        title: 'Aldea El Pinar',
        icon: icon,
    });
}




// ! INIT

lazyMapWaypoints();