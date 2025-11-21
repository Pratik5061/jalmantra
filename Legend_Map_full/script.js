var map = L.map('map').setView([17.7, 74.4], 10);

// Base OSM Layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

L.control.scale().addTo(map);

// Base URLs via Nginx proxy
var WMS = '/geoserver/Pratik/wms?';
var WCS = '/geoserver/wcs?';

// WMS Layers
var DD = L.tileLayer.wms(WMS, { layers:'Pratik:DD', format:'image/png', transparent:true }).addTo(map);
var DTM = L.tileLayer.wms(WMS, { layers:'Pratik:DTM', format:'image/png', transparent:true });
var Geology = L.tileLayer.wms(WMS, { layers:'Pratik:Geology', format:'image/png', transparent:true });
var Geomorphology = L.tileLayer.wms(WMS, { layers:'Pratik:Geomorphology', format:'image/png', transparent:true });
var LULC = L.tileLayer.wms(WMS, { layers:'Pratik:LULC', format:'image/png', transparent:true });
var Lithology = L.tileLayer.wms(WMS, { layers:'Pratik:Lithology', format:'image/png', transparent:true });
var Rainfall = L.tileLayer.wms(WMS, { layers:'Pratik:Rainfall', format:'image/png', transparent:true });
var Runoff = L.tileLayer.wms(WMS, { layers:'Pratik:Runoff', format:'image/png', transparent:true });
var Slope = L.tileLayer.wms(WMS, { layers:'Pratik:Slope', format:'image/png', transparent:true });
var Soil = L.tileLayer.wms(WMS, { layers:'Pratik:Soil', format:'image/png', transparent:true });

// Base and overlay maps
var baseMaps = {
    "OpenStreetMap": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')
};

var overlayMaps = {
    "DD": DD,
    "DTM": DTM,
    "Geology": Geology,
    "Geomorphology": Geomorphology,
    "LULC": LULC,
    "Lithology": Lithology,
    "Rainfall": Rainfall,
    "Runoff": Runoff,
    "Slope": Slope,
    "Soil": Soil
};

L.control.layers(baseMaps, overlayMaps).addTo(map);
L.Control.geocoder().addTo(map);

// Export function using WCS GetCoverage
function exportLayer(layer) {
    const coverageMap = {
        "DD": "Pratik:DD",
        "DTM": "Pratik:DTM",
        "Geology": "Pratik:Geology",
        "Geomorphology": "Pratik:Geomorphology",
        "LULC": "Pratik:LULC",
        "Lithology": "Pratik:Lithology",
        "Rainfall": "Pratik:Rainfall",
        "Runoff": "Pratik:Runoff",
        "Slope": "Pratik:Slope",
        "Soil": "Pratik:Soil"
    };

    var coverageId = coverageMap[layer];
    if(!coverageId) {
        alert('Layer not exportable: ' + layer);
        return;
    }

    var params = {
        service: 'WCS',
        version: '2.0.1',
        request: 'GetCoverage',
        coverageId: coverageId,
        format: 'image/tiff'
    };

    var query = Object.keys(params).map(function(k){
        return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
    }).join('&');

    var url = WCS + query;

    var link = document.createElement('a');
    link.href = url;
    link.download = coverageId.replace(':','_') + '.tif';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Export control UI
var exportControl = L.control({ position: 'bottomleft' });
exportControl.onAdd = function(map) {
    var div = L.DomUtil.create('div', 'export-button');
    var select = L.DomUtil.create('select', 'layer-select', div);
    select.innerHTML = `
        <option value="DD">DD</option>
        <option value="DTM">DTM</option>
        <option value="Geology">Geology</option>
        <option value="Geomorphology">Geomorphology</option>
        <option value="LULC">LULC</option>
        <option value="Lithology">Lithology</option>
        <option value="Rainfall">Rainfall</option>
        <option value="Runoff">Runoff</option>
        <option value="Slope">Slope</option>
        <option value="Soil">Soil</option>
    `;
    var button = L.DomUtil.create('button', '', div);
    button.innerHTML = 'Export GeoTIFF';
    L.DomEvent.on(button, 'click', function() {
        var selected = select.value;
        exportLayer(selected);
    });
    return div;
};
exportControl.addTo(map);

// Legend toggle mapping
const legendMap = {
    "LULC": "legend-landuse",
    "Geology": "legend-geology",
    "Lithology": "legend-lithology",
    "Geomorphology": "legend-geomorphology",
    "DD": "legend-drainage",
    "Rainfall": "legend-rainfall",
    "Runoff": "legend-runoff",
    "Slope": "legend-slope",
    "Soil": "legend-soil"
};

map.on('overlayadd', function(e) {
    let id = legendMap[e.name];
    if (id) document.getElementById(id).style.display = 'block';
});

map.on('overlayremove', function(e) {
    let id = legendMap[e.name];
    if (id) document.getElementById(id).style.display = 'none';
});

