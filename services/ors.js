const ORS_API_KEY = 'API_KEY';


export async function generateIsochrones(latlng, settings) {
const body = {
locations: [[latlng.lng, latlng.lat]],
range: [settings.range],
interval: settings.interval,
range_type: settings.type
};


const res = await fetch(`https://api.openrouteservice.org/v2/isochrones/${settings.profile}`, {
method: 'POST',
headers: {
'Authorization': ORS_API_KEY,
'Content-Type': 'application/json'
},
body: JSON.stringify(body)
});


return res.json();
}