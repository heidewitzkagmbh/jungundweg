const hotels = {
  caribe: [41.700352, 2.848487],
  'villa-garbi': [41.698971, 2.842530],
  'garbi-park': [41.699329, 2.842840]
};
const places = [
  ['Platja de Lloret', 41.698822, 2.850608],
  ['Busbahnhof', 41.701080, 2.842390],
  ['Disco Tropics', 41.700467, 2.842886],
  ['Kirche Sant Romà', 41.699746, 2.847484],
  ['Museu del Mar', 41.700800, 2.851970],
  ['Aussichtspunkt Dona Marinera', 41.695224, 2.844852]
];
function point(lat, lon) {
  const scale = 256 * 2 ** 16;
  return [(lon + 180) / 360 * scale, (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * scale];
}
export function locationMap(slug, name) {
  const points = [[name, ...hotels[slug]], ...places];
  const [cx, cy] = point(41.69845, 2.8472);
  const left = Math.round(cx - 350), top = Math.round(cy - 275);
  const tiles = [];
  for (let x=Math.floor(left/256); x<=Math.floor((left+700)/256); x++)
    for (let y=Math.floor(top/256); y<=Math.floor((top+550)/256); y++)
      tiles.push(`<image x="${x*256-left}" y="${y*256-top}" width="256" height="256" href="https://tile.openstreetmap.org/16/${x}/${y}.png"/>`);
  const links = [], pins = [];
  points.forEach(([label,lat,lon], i) => {
    const [x,y] = point(lat,lon);
    const url = `https://www.openstreetmap.org/?mlat=${lat}&amp;mlon=${lon}#map=18/${lat}/${lon}`;
    const mark = i || 'H';
    pins.push(`<a href="${url}" aria-label="${label}"><title>${label}</title><g transform="translate(${x-left} ${y-top})"><circle r="13" fill="${i?'#282724':'#964322'}" stroke="white" stroke-width="2"/><text y="5" text-anchor="middle" fill="white" font-size="15" font-weight="bold">${mark}</text></g></a>`);
    links.push(`<li><a href="${url}"><b style="color:${i?'#282724':'#964322'}">${mark}</b> ${label}</a></li>`);
  });
  return `<section id="lage" class="wrap map-section"><p class="rubric">Lloret de Mar</p><h2>Dein Hotel und die Umgebung</h2><div class="map-layout"><figure><svg viewBox="0 0 700 550" aria-label="Stadtplan mit Hotel und sechs Zielen" style="width:100%;display:block;background:#e9e7df">${tiles.join('')}${pins.join('')}</svg><figcaption>© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a></figcaption></figure><ul>${links.join('')}</ul></div></section>`;
}
