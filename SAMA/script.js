// Create the map and set the initial view to New York
const map = L.map('map').setView([30.724484, 31.795906], 13);

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Add a marker
L.marker([30.724484, 31.795906])
  .addTo(map)
  .bindPopup('sama-phone')
  .openPopup();
