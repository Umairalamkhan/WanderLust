// Ensure mapToken and listing are passed correctly from your EJS script tags
mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: 'map', // ID of the div element
    style: 'mapbox://styles/mapbox/streets-v12', // Try a classic stable style to test layout
    center: listing.geometry.coordinates, // [longitude, latitude]
    zoom: 9 // Clean view scale for regional cities
});

// Add zoom and rotation controls
map.addControl(new mapboxgl.NavigationControl());
map.scrollZoom.disable();

// Create a marker and add it to the map
const marker = new mapboxgl.Marker({ color: '#fe424d' }) // Match your WanderLust theme color!
    .setLngLat(listing.geometry.coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 })
            .setHTML(`<h5>${listing.title}</h5><p>Exact location provided after booking</p>`)
    )
    .addTo(map);