// Coordenadas do Campus principal da Universidade de Rio Verde (Bloco 1)
const CENTER = [-17.78639579149053, -50.962095099313075];
const ZOOM = 16; // nível sugerido para visualizar claramente o campus

// Inicializa o mapa no elemento #map
const map = L.map('map', {
  zoomControl: true,
  attributionControl: true,
}).setView(CENTER, ZOOM);

// Camada de tiles padrão do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap contributors',
}).addTo(map);

// Marcador padrão do Leaflet exatamente no ponto central
L.marker(CENTER).addTo(map);