const map = L.map('map').setView([13.0827, 80.2707], 10);

const googleStreets = L.tileLayer('http://{s}.google.com/vt?lyrs=m&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
});

const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
});

const googleSat = L.tileLayer('http://{s}.google.com/vt?lyrs=s&x={x}&y={y}&z={z}', {
    maxZoom: 20,
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
});

const baseMaps: { [key: string]: L.TileLayer } = {
    "Google Streets": googleStreets,
    "Satellite View": googleSat,
    "OpenStreetMap": osm
};

const layerControl = L.control.layers(baseMaps).addTo(map);

let marker: L.Marker;
let popup: L.Popup;

function onMapClick(e): void {
    marker = L.marker(e.latlng, { draggable: true }).on('mouseover', onOver).addTo(map);
    marker.on('dragstart', function () {
        marker.closePopup(); // Close popup when marker is dragged
    });
}

function onOver(e): void {
    const marker = e.target as L.Marker;
    const latlng = marker.getLatLng();
    const apiKey = 'a7d85a7ef7f34993bb4d3c6aec4feb2a';
    const apiUrl = 'https://api.opencagedata.com/geocode/v1/json';
    fetch(`${apiUrl}?key=${apiKey}&q=${latlng.lat}+${latlng.lng}&pretty=1`)
        .then(response => response.json())
        .then(data => {
            const results = data.results;
            if (results.length > 0) {
                const locationName = results[0].formatted;
                marker.bindPopup(locationName).openPopup();
            }
        })
        .catch(error => console.error('Error fetching location data:', error));
    marker.on('mouseout', function () {
        marker.closePopup();
    });
}

map.on('click', onMapClick);
googleStreets.addTo(map);


