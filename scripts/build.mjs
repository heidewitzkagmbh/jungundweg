import { locationMap } from './location.mjs';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { hotels, photos } from '../data/hotels.mjs';

const base = '/jugendreisen/lloret-de-mar/';
const schedule = JSON.parse(await readFile('data/ruf-lloret-2027.json', 'utf8'));
const labels = { sommer: 'Sommerreise', abireise: 'Abireise', ostern: 'Osterreise' };
const order = ['sommer', 'ostern', 'abireise'];
const euro = price => new Intl.NumberFormat('de-DE').format(price) + ' €';
const date = (iso, options) => new Intl.DateTimeFormat('de-DE', { ...options, timeZone: 'UTC' }).format(new Date(iso));
const shortDate = iso => date(iso, { day: '2-digit', month: '2-digit' });
const monthName = iso => date(iso, { month: 'long' });
const longDate = iso => date(iso, { day: 'numeric', month: 'long', year: 'numeric' });
const minimum = group => Math.min(...group.dates.map(row => row.price));
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);

function icon(name) {
  const paths = {
    pin: '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    bed: '<path d="M3 19V7m18 12v-7a2 2 0 0 0-2-2H7v5M3 15h18M7 10V7h5a2 2 0 0 1 2 2v1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a6 6 0 0 1 3 5"/>',
    wave: '<path d="M2 11q3 4 6 0t6 0t7 0M2 16q3 4 6 0t6 0t7 0"/>'
  };
  return `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

function variantsOf(groups) {
  return order.filter(id => groups[id]);
}

function destinationCards() {
  const cards = [];
  for (const [slug, hotel] of Object.entries(hotels)) {
    for (const id of variantsOf(schedule[slug])) {
      const group = schedule[slug][id];
      const price = minimum(group);
      const summary = id === 'ostern' ? 'Sechs Nächte in der Villa Garbi. Barcelona und zwei Clubbesuche gehören zum Osterprogramm.' : hotel.card;
      const tag = id === 'abireise' ? 'Abi 2027 · ab 10 Personen' : id === 'ostern' ? 'Ostern 2027' : 'Sommer 2027';
      const link = base + slug + '/' + (id === 'sommer' ? '' : '#'+id);
      const days = [...new Set(group.dates.map(r => r.days))].join(' / ');
      cards.push({price, html:`<article class="trip" data-min="16" data-max="" data-season="${id === 'abireise' ? 'abi' : id}" data-mode="${esc(group.transport)}" data-price="${price}">
        <div class="trip-top"><p class="eyebrow">ruf Jugendreisen</p><span class="tag">${tag}</span></div>
        <h3><a href="${link}">${hotel.name}</a></h3><p class="facts">Ab 16 Jahren · ${days} Reisetage · ${group.transport}</p><p>${summary}</p>
        <div class="trip-bottom"><div><strong>ab ${euro(price)}</strong><small>${id === 'abireise' ? 'pro Person bei Gruppen ab 10' : 'pro Person im Mehrbettzimmer'}</small></div><a class="button" href="${link}" aria-label="${hotel.name}, ${labels[id]} ansehen">Hotel &amp; Termine ↗</a></div>
      </article>`});
    }
  }
  return cards.sort((a,b) => a.price-b.price).map(card => card.html).join('\n');
}

function photoUrl(p) {
  return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${p.hash}/${p.file}/1280px-${p.file}`;
}

// Keep reusable destination photos on the same origin when the build can fetch them.
const photoSources = new Map(Object.entries(photos).map(([key, photo]) => [key, photoUrl(photo)]));

async function cacheDestinationPhotos() {
  const folder = 'dist/assets/lloret';
  await mkdir(folder, { recursive: true });
  for (const [key, photo] of Object.entries(photos)) {
    const url = photoUrl(photo);
    for (const host of ['thumb.wikimedia.org', 'upload.wikimedia.org']) {
      try {
        const result = await fetch(url.replace('thumb.wikimedia.org', host), {
          signal: AbortSignal.timeout(6000),
          headers: { 'User-Agent': 'JungUndWeg/1.0 (https://jungundweg.vercel.app)' }
        });
        if (!result.ok || !result.headers.get('content-type')?.startsWith('image/')) continue;
        await writeFile(folder+'/'+key+'.jpg', new Uint8Array(await result.arrayBuffer()));
        photoSources.set(key, '/assets/lloret/'+key+'.jpg');
        break;
      } catch {
        // The credited original thumbnail is also suitable for direct display.
      }
    }
  }
}

function gallery(hotel) {
  const slides = hotel.gallery.map((id, i) => {
    const p = photos[id];
    return `<figure class="slide" ${i ? 'hidden' : ''}>
      <img ${i ? 'loading="lazy"' : 'fetchpriority="high"'} src="${esc(photoSources.get(id))}" alt="${esc(p.alt)}" width="1280" height="900">
      <figcaption>${icon('pin')}${p.title}</figcaption>
    </figure>`;
  });
  return `<div class="gallery" aria-label="Bilder aus Lloret de Mar">${slides.join('')}
    <div class="gallery-controls" hidden><button type="button" data-step="-1" aria-label="Vorheriges Ortsbild">‹</button><span class="image-count" aria-live="polite">1 / ${slides.length}</span><button type="button" data-step="1" aria-label="Nächstes Ortsbild">›</button></div>
  </div>`;
}

function facts(hotel) {
  const items = [['people','Mindestalter','Ab 16 Jahren'],['wave','Zu Fuß zum Strand',hotel.beach],['bed','Hotelkategorie',hotel.stars+' Sterne'],['sun','Verpflegung','All-inclusive']];
  return `<dl class="facts-strip">${items.map(([symbol,label,value]) => `<div>${icon(symbol)}<div><dt>${label}</dt><dd>${value}</dd></div></div>`).join('')}</dl>`;
}

function included(id) {
  if (id === 'ostern') return 'Busfahrt, sechs Hotelnächte, All-inclusive und ruf-Reiseleitung. Der Tagesausflug nach Barcelona und je ein Eintritt ins Privé und ins Tropics gehören zum Osterpreis.';
  if (id === 'abireise') return 'Busfahrt, Hotel, All-inclusive, ruf-Abireiseleitung und der tägliche Eintritt ins Tropics sind im Gruppenpreis enthalten. Er gilt ab zehn Personen.';
  return 'Busfahrt, Hotel, All-inclusive und ruf-Jugendreiseleitung sind im Preis enthalten. Der Eintritt ins Tropics ist jeden Abend dabei.';
}

function offerSection(id, group) {
  const rows = [...group.dates].sort((a,b) => a.start.localeCompare(b.start) || a.price-b.price);
  const months = [...new Set(rows.map(r => r.start.slice(0,7)))];
  const days = [...new Set(rows.map(r=>r.days))].join(' / ');
  const range = months.length === 1 ? monthName(rows[0].start) : monthName(rows[0].start) + ' – ' + monthName(rows.at(-1).start);
  const extra = id === 'ostern' ? 'Coasteering ist vor Ort zubuchbar.' : 'Optional bei ruf: Barcelona 25 €, Waterworld 35 € oder Katamaranfahrt 45 €.';
  return `<details class="offer" id="${id}" ${id === 'sommer' ? 'open' : ''}>
    <summary><span><strong>${labels[id]}</strong><small>${id === 'abireise' ? 'Gruppen ab 10' : 'Einzeln buchbar'} · ${range} 2027</small></span><span class="offer-price">ab ${euro(minimum(group))} <i aria-hidden="true"></i></span></summary>
    <div class="offer-content">
      <p class="package"><b>Inklusive</b> ${included(id)}</p>
      <p class="extra"><b>Extras</b> ${extra}</p>
      <div class="date-tools" hidden><label>Abreisemonat <select aria-label="Abreisemonat für ${labels[id]}"><option value="">Alle Monate</option>${months.map(m => `<option value="${m}">${monthName(m+'-01')}</option>`).join('')}</select></label><span role="status"></span></div>
      <p class="terms-info">${group.transport} · ${days} Reisetage · ${esc(group.extras)} · Preis pro Person</p>
      <ul class="dates">${rows.map(row => `<li data-month="${row.start.slice(0,7)}">
        <div><strong><time datetime="${row.start}">${shortDate(row.start)}</time> – <time datetime="${row.end}">${shortDate(row.end)}2027</time></strong><small>${esc(row.room)}</small></div>
        <b>${euro(row.price)}</b><a href="${esc(row.url || group.source)}" aria-label="${row.url ? 'Termin' : 'Angebot'} für ${shortDate(row.start)} bis ${shortDate(row.end)} bei ruf prüfen">${row.url ? 'Termin bei ruf' : 'Angebot bei ruf'} ↗</a>
      </li>`).join('')}</ul>
      <button class="more" hidden type="button">Weitere Termine zeigen</button>
    </div></details>`;
}

function hotelPage(slug, hotel) {
  const group = schedule[slug];
  const primary = group.sommer;
  const price = minimum(primary);
  const cheap = primary.dates.find(r=>r.price===price);
  const variants = variantsOf(group);
  const siblings = Object.entries(hotels).filter(([key])=>key!==slug);
  const credits = hotel.gallery.map(id => {
    const p = photos[id];
    return `<li><a href="https://commons.wikimedia.org/wiki/File:${p.file}">${p.title}</a> · ${p.author} · <a href="https://creativecommons.org/licenses/by-sa/${p.license}/">CC BY-SA ${p.license}</a></li>`;
  }).join('');
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>${hotel.name} · Lloret de Mar 2027 | Jung &amp; Weg</title><meta name="description" content="${esc(hotel.intro)} Termine und Preise für 2027 vergleichen.">
<meta name="theme-color" content="#fbf7ee"><link rel="stylesheet" href="/assets/hotel.css"><script defer src="/assets/hotel.js"></script></head>
<body><a class="skip" href="#main">Zum Inhalt</a>
<header class="mast"><div class="wrap"><a class="brand" href="/">jung<span>&amp;</span>weg.</a><nav aria-label="Hauptnavigation"><a href="${base}#angebote">Reisen vergleichen</a><a href="#termine">Termine</a></nav></div></header>
<main id="main"><div class="wrap"><nav class="crumb" aria-label="Brotkrumennavigation"><a href="/">Start</a><span>/</span><a href="${base}">Lloret de Mar</a><span>/</span><span aria-current="page">${hotel.name}</span></nav>
<section class="deal-head"><div><p class="rubric">Spanien · Costa Brava · Lloret de Mar</p><h1>${hotel.name}</h1><p class="deal-meta">ruf Jugendreisen &nbsp;·&nbsp; Ab 16 Jahren &nbsp;·&nbsp; ${cheap.days} Reisetage im Sommer</p></div>
<div class="deal-price"><small>Sommerreise pro Person</small><strong>ab ${euro(price)}</strong><a class="primary" href="#termine">Preise &amp; Termine anzeigen</a></div></section>
<div class="inclusions"><span>✓ Busanreise</span><span>✓ All-inclusive</span><span>✓ Reiseleitung vor Ort</span></div>
<div class="album">${gallery(hotel)}<div class="contact-sheet">${hotel.gallery.slice(1).map(key=>`<figure><img src="${esc(photoSources.get(key))}" alt="${photos[key].alt}"><figcaption>${photos[key].title}</figcaption></figure>`).join('')}</div></div>
<div class="picture-note"><span>Impressionen aus Lloret de Mar</span><a href="${hotel.hotelPhotos}">${hotel.galleryLabel} ↗</a></div>
<p class="standfirst">${hotel.intro}</p>${facts(hotel)}</div>
<div class="section-nav"><nav class="wrap" aria-label="Auf dieser Seite"><a href="#hotel">Hotel &amp; Zimmer</a><a href="#programm">Programm</a><a href="#termine">Termine &amp; Preise</a><a href="#lage">Karte</a><a href="#betreuung">Betreuung</a></nav></div>
<div class="wrap story-grid"><div class="story"><section id="hotel"><p class="rubric">Das Hotel</p><h2>${hotel.headline}</h2><p class="lead">${hotel.description}</p>
<div class="notes"><div><h3>Dein Zimmer</h3><p>${hotel.roomText}</p></div><div><h3>Essen &amp; Trinken</h3><p>${hotel.food}</p></div></div></section>
<section id="programm"><p class="rubric">Das Programm</p><h2>Was hier dazugehört</h2><div class="features">${hotel.highlights.map(([title,desc])=>`<article><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div></section></div>
<aside class="pass"><p class="pass-head"><span>ruf Jugendreisen</span><span>2027</span></p><div class="pass-body"><p class="rubric">Sommerreise</p><p class="big-price">ab <strong>${euro(price)}</strong></p><p>pro Person im ${esc(cheap.room)}</p><dl><div><dt>Günstigster Termin¹</dt><dd>${shortDate(cheap.start)} – ${shortDate(cheap.end)}2027</dd></div><div><dt>Anreise</dt><dd>${primary.transport} · ${cheap.days} Reisetage</dd></div></dl><a class="primary" href="#sommer">Sommertermine ansehen ↓</a><small>¹ Preisstand ${longDate(primary.asOf)}.</small></div></aside></div>
<section class="booking" id="termine"><div class="wrap booking-inner"><div><p class="rubric">Reisesaison 2027</p><h2>Termine &amp; Preise</h2><p>Wähle deine Reise und vergleiche die Abfahrten. Den aktuellen Preis und freie Plätze prüfst du bei ruf.</p><p class="fine">Preisstand ${longDate(primary.asOf)}.</p></div><div class="offers">${variants.map(id=>offerSection(id,group[id])).join('')}</div></div></section>
${locationMap(slug,hotel.name)}<div class="wrap lower"><section id="betreuung"><p class="rubric">Für dich &amp; deine Eltern</p><h2>Wer vor Ort für dich da ist</h2><p>Tagsüber kannst du selbst entscheiden, ob du beim Programm mitmachst. Bei den ruf-Partyreisen begleitet das Team die Clubbesuche und bietet nachts einen Rückgehservice zum Hotel an.</p>${group.abireise ? '<p>Auf Abireisen sind die Partyguides während der Fahrt eure Ansprechpersonen.</p>' : ''}<a class="text-link" href="https://www.ruf.de/service/elterninformationen">Betreuung bei ruf nachlesen ↗</a></section>
<section class="alternatives"><h2>Weitere Hotels in Lloret</h2>${siblings.map(([key,h])=>`<a href="${base}${key}/"><span>${h.name}<small>${h.stars} Sterne · ${h.beach} zum Strand</small></span><span aria-hidden="true">↗</span></a>`).join('')}<a class="text-link" href="${base}#angebote">Alle Lloret-Reisen vergleichen →</a></section></div>
</main><footer><div class="wrap"><a class="brand" href="/">jung<span>&amp;</span>weg.</a><details><summary>Quellen &amp; Bildnachweise</summary><p>Reiseinformationen von ruf Jugendreisen. Angebote: ${variants.map(id=>`<a href="${esc(group[id].source)}">${labels[id]}</a>`).join(' · ')}. Die Ortsbilder zeigen Lloret de Mar, je nach Bildschirm als Ausschnitt.</p><ul>${credits}</ul></details></div></footer></body></html>`;
}

await mkdir('dist/assets', { recursive:true });
await cp('assets', 'dist/assets', { recursive:true });
if (process.env.VERCEL) await cacheDestinationPhotos();
await cp('index.html', 'dist/index.html');
await cp('jugendreisen', 'dist/jugendreisen', { recursive:true });
const overviewPath = 'jugendreisen/lloret-de-mar/index.html';
const overview = await readFile(overviewPath, 'utf8');
await writeFile('dist/'+overviewPath, overview.replace('<!-- ruf-hotels -->',destinationCards()));
for (const [slug, hotel] of Object.entries(hotels)) {
  const dir = 'dist'+base+slug;
  await mkdir(dir, { recursive:true });
  await writeFile(dir+'/index.html', hotelPage(slug, hotel));
}
