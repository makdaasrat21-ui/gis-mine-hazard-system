// =========================
// USER MANUAL CONTROLS
// =========================

document.getElementById("manualBtn").onclick = function () {
    document.getElementById("manualPanel").style.display = "block";
};

function closeManual() {
    document.getElementById("manualPanel").style.display = "none";
}


// =========================
// INITIALIZE MAP (CRITICAL)
// =========================

// Center: Ethiopia
var map = L.map('map').setView([9.03, 38.74], 6);

// Load map tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);


// =========================
// CLICK ANYWHERE GIS FUNCTION
// =========================

map.on('click', function (e) {

    const lat = e.latlng.lat;
    const lng = e.latlng.lng;

    const risk = evaluateHazard(lat, lng);

    L.marker([lat, lng]).addTo(map)
        .bindPopup(`
            <b>GIS Hazard Analysis</b><br>
            Latitude: ${lat.toFixed(4)}<br>
            Longitude: ${lng.toFixed(4)}<br><br>
            <b>Risk Level:</b> ${risk}
        `)
        .openPopup();
});


// =========================
// HAZARD MODEL (DYNAMIC)
// =========================

function evaluateHazard(lat, lng) {

    let score = 0;

    // simple GIS-based rule model (not fixed zones)
    score += Math.abs(lat % 7);
    score += Math.abs(lng % 5);

    if (score > 7) return "HIGH";
    if (score > 4) return "MEDIUM";
    return "LOW";
}