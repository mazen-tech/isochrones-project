import './components/isochrone-panel.js';
import { generateIsochrones } from './services/ors.js';


const map = L.map('map').setView([52.2297, 21.0122], 12);


L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);


let isochroneLayer = L.geoJSON().addTo(map);


const colors = [
'#2b83ba','#64abb0','#9dd3a7','#c7e9ad','#edf8b9',
'#ffedaa','#fec980','#f99e59','#e85b3a','#d7191c'
];


let contextMenu;


map.on('contextmenu', e => {
if (contextMenu) contextMenu.remove();


contextMenu = document.createElement('div');
contextMenu.className = 'context-menu';
contextMenu.style.left = e.originalEvent.pageX + 'px';
contextMenu.style.top = e.originalEvent.pageY + 'px';


const btn = document.createElement('button');
btn.innerText = 'Ustaw jako centrum izochrony';


btn.onclick = async () => {
const data = document.querySelector('isochrone-panel').getSettings();
const geojson = await generateIsochrones(e.latlng, data);


isochroneLayer.clearLayers();
geojson.features.forEach((f, i) => {
L.geoJSON(f, {
style: {
color: colors[i],
map.on('click', () => contextMenu?.remove());