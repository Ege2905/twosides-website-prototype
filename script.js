const CDN = 'https://cdn-p.smehost.net/sites/070f326a2cdf431da5a62975de37f3dc/wp-content/uploads';

const artists = [
  { slug:'jumpa', name:'Jumpa', group:'label', year:'2025', img:`${CDN}/2021/08/two-sides-music-label-website-jumpa.png`, tagline:'Producer. Artist. Sound architect.', bio:'Zwischen druckvollen Drums und melodischer Präzision baut Jumpa Tracks, die sofort im Kopf bleiben. Ein Sound mit Haltung – gemacht für große Räume und lange Nächte.' },
  { slug:'yung-saint-paul', name:'Yung Saint Paul', group:'label', year:'2025', img:`${CDN}/2023/07/YUNGSAINTPAULI_BY_KANESCANS-1-2-scaled.jpg`, tagline:'New wave, no rules.', bio:'Yung Saint Paul verbindet rohe Energie mit einem intuitiven Gespür für Hooks. Direkt, ungefiltert und immer einen Schritt vor dem nächsten Trend.' },
  { slug:'kani-82', name:'Kani 82', group:'label', year:'2022', img:`${CDN}/2022/10/two-sides-music-label-website-kani82.jpg`, tagline:'Street poetry in high definition.', bio:'Kani 82 erzählt aus nächster Nähe: präzise Beobachtungen, klare Sprache und Produktionen mit maximalem Druck. Musik, die ihre Herkunft nicht versteckt.' },
  { slug:'dilla', name:'Dilla', group:'label', year:'2023', img:`${CDN}/2023/07/DILLA_STAR_PRESSPIC_c_Nire%CC%81n_Mahajan-2.jpg`, tagline:'Pop instinct. Independent spirit.', bio:'Dilla denkt Pop aus einer eigenen Perspektive – emotional, kantig und frei von Schubladen. Jeder Song ist eine neue Szene in derselben kompromisslosen Welt.' },
  { slug:'sonos-cliq', name:'$ONO$ CLIQ', group:'label', year:'2023', img:`${CDN}/2023/07/Sonos-Cliq-2-scaled.jpg`, tagline:'Two minds. One frequency.', bio:'$ONO$ CLIQ übersetzen Freundschaft, Nachtleben und Eskapismus in einen Sound zwischen Club, Straße und Pop. Unverwechselbar, verspielt und maximal präsent.' },
  { slug:'lucifer-xo', name:'Lucifer XO', group:'label', year:'2023', img:`${CDN}/2023/07/Kopie-von-DSC04203-scaled.jpg`, tagline:'Dark tones, bright vision.', bio:'Lucifer XO bewegt sich in den Schatten zwischen Alternative und Rap. Atmosphärische Produktionen treffen auf eine Stimme, die Nähe und Distanz gleichzeitig erzeugt.' },
  { slug:'nya-polo', name:'Nya Polo', group:'label', year:'2023', img:`${CDN}/2023/07/NYA-2-scaled.jpg`, tagline:'Soft voice. Sharp edges.', bio:'Nya Polo verbindet intime Momente mit selbstbewusster Ästhetik. Ein moderner, cineastischer Sound, der leise beginnt und lange nachwirkt.' },
  { slug:'rex', name:'Rex', group:'label', year:'2024', img:`${CDN}/2024/11/twosides-website-artist-rex-schwarz-weiss.jpg`, tagline:'Next chapter loading.', bio:'Rex steht für Bewegung: neue Sounds, wechselnde Perspektiven und eine Energie, die keine Erlaubnis braucht. Musik als Momentaufnahme einer Generation im Wandel.' },
  { slug:'bozza', name:'Bozza', group:'management', year:'2025', img:`${CDN}/2021/08/two-sides-music-label-website-bozza.png`, tagline:'Honest words. Heavy feeling.', bio:'Bozza macht aus persönlichen Momenten große Songs. Seine Texte bleiben nah, seine Stimme unverkennbar und jede Zeile fühlt sich erlebt an.' },
  { slug:'nimo', name:'Nimo', group:'management', year:'2025', img:`${CDN}/2023/07/Nimo-2-scaled.jpg`, tagline:'Energy without borders.', bio:'Nimo vereint melodisches Gespür, Straßenrap und internationale Einflüsse. Ein Artist, der Gegensätze nicht auflöst, sondern zum eigenen Sound macht.' },
  { slug:'bausa', name:'Bausa', group:'management', year:'2025', img:`${CDN}/2021/08/two-sides-music-label-website-bausa.png`, tagline:'Melody meets attitude.', bio:'Bausa bewegt sich souverän zwischen Rap, Pop und R&B. Große Melodien, klare Haltung und ein Instinkt für Songs, die Teil der Kultur werden.' },
  { slug:'azet', name:'Azet', group:'management', year:'2024', img:`${CDN}/2024/04/Bild-15.04.24-um-16.24-1.jpeg`, tagline:'Built from real life.', bio:'Azet steht für eine direkte Sprache und Melodien mit Wiedererkennungswert. Seine Musik trägt Herkunft, Ambition und Loyalität ohne Filter nach außen.' },
  { slug:'miksu-macloud', name:'Miksu / Macloud', group:'management', year:'2025', img:`${CDN}/2021/08/two-sides-music-label-website-miksu-macloud.png`, tagline:'Culture-shaping production.', bio:'Miksu / Macloud denken Produktion als eigene Kunstform. Ihre Handschrift verbindet technische Präzision, überraschende Sounds und ein sicheres Gespür für den Moment.' },
  { slug:'celine', name:'Céline', group:'management', year:'2025', img:`${CDN}/2021/08/two-sides-music-label-website-ce%CC%81line.png`, tagline:'Emotion, amplified.', bio:'Céline verbindet emotionale Offenheit mit moderner Pop- und Rap-Ästhetik. Ihre Stimme gibt auch den leisesten Gedanken eine große Bühne.' },
  { slug:'mero', name:'Mero', group:'management', year:'2023', img:`${CDN}/2023/07/momobayram-x-Mero-12-scaled.jpg`, tagline:'Fast flow. Global pulse.', bio:'Mero bringt Geschwindigkeit, Melodie und internationale Einflüsse zusammen. Sein Sound ist direkt, beweglich und für ein Publikum ohne Grenzen gemacht.' },
  { slug:'apache207', name:'Apache 207', group:'distribution', year:'2025', img:`${CDN}/2021/08/two-sides-music-label-website-apache207.png`, tagline:'Bigger than genre.', bio:'Apache 207 verbindet ikonische Bilder, große Melodien und eine ganz eigene Erzählweise. Musik, die Genregrenzen mühelos hinter sich lässt.' },
  { slug:'reezy', name:'Reezy', group:'distribution', year:'2024', img:`${CDN}/2024/11/twosides-website-artist-reezy-schwarz-weiss.jpg`, tagline:'Detail is the flex.', bio:'Reezy baut eine Welt aus Sound, Style und präzisen Details. Elegant, reduziert und mit einem Gespür für Atmosphäre, das jeden Track sofort erkennbar macht.' },
  { slug:'lucry-suena', name:'Lucry & Suena', group:'distribution', year:'2025', img:`${CDN}/2021/08/two-sides-music-label-website-lucry-suena.png`, tagline:'Sound in motion.', bio:'Lucry & Suena produzieren mit maximaler Bandbreite und klarer Handschrift. Zwischen Bass, Melodie und Textur entsteht Musik, die sich ständig weiterbewegt.' },
  { slug:'selmon', name:'Selmon', group:'distribution', year:'2025', img:`${CDN}/2021/08/two-sides-music-label-website-selmon.png`, tagline:'Quiet confidence.', bio:'Selmon verbindet reflektierte Texte mit warmen, modernen Produktionen. Ein Sound, der nicht laut sein muss, um im Raum zu bleiben.' },
  { slug:'badchieff', name:'Badchieff', group:'distribution', year:'2024', img:`${CDN}/2024/11/twosides-website-artists-badchieff-schwarz-weiss.jpg`, tagline:'No lane required.', bio:'Badchieff bewegt sich frei zwischen Rap, Pop und elektronischer Energie. Sein Sound folgt keiner Spur – er legt die nächste.' }
];

const groups = { label:'Label', management:'Management', distribution:'Distribution' };
const platforms = [
  { name:'Spotify', color:'#1ed760', action:'Abspielen', url:n=>`https://open.spotify.com/search/${encodeURIComponent(n)}` },
  { name:'Apple Music', color:'#fa2d48', action:'Abspielen', url:n=>`https://music.apple.com/de/search?term=${encodeURIComponent(n)}` },
  { name:'Amazon Music', color:'#25d1da', action:'Laden', url:n=>`https://music.amazon.de/search/${encodeURIComponent(n)}` },
  { name:'YouTube Music', color:'#ff0000', action:'Abspielen', url:n=>`https://music.youtube.com/search?q=${encodeURIComponent(n)}` },
  { name:'Deezer', color:'#a238ff', action:'Abspielen', url:n=>`https://www.deezer.com/search/${encodeURIComponent(n)}` },
  { name:'TIDAL', color:'#111111', action:'Abspielen', url:n=>`https://listen.tidal.com/search?q=${encodeURIComponent(n)}` }
];

const app = document.querySelector('#app');

function artistCard(a, i) {
  return `<a class="artist-card reveal" data-group="${a.group}" href="?artist=${a.slug}" aria-label="${a.name} Profil öffnen">
    <img src="${a.img}" alt="${a.name}" loading="lazy" onerror="this.style.opacity='.18'" />
    <div class="artist-card-meta">
      <div><small>${String(i + 1).padStart(2,'0')} · ${groups[a.group]}</small><h3>${a.name}</h3></div>
      <span class="card-arrow">↗</span>
    </div>
  </a>`;
}

function renderHome() {
  document.title = 'Two Sides — Music Company';
  app.innerHTML = `
    <section class="hero">
      <div class="orbit" aria-hidden="true"><span class="orbit-dot"></span></div>
      <span class="hero-index">52°31′N — 13°24′E</span>
      <div class="hero-copy">
        <p class="eyebrow">Independent music company · Berlin</p>
        <h1><span>ONE</span><br/><span class="outline offset">VISION.</span><br/><span>TWO SIDES.</span></h1>
      </div>
      <div class="hero-aside reveal">
        <p>Wir bauen Karrieren, die länger halten als ein Trend. Label, Management und Distribution – unter einem Dach, auf Augenhöhe.</p>
        <a class="round-link" href="#artists">Meet the roster <span>↓</span></a>
      </div>
    </section>
    <div class="ticker" aria-hidden="true"><div class="ticker-track">
      ${Array(2).fill('<span>LABEL <b>✦</b> MANAGEMENT <b>✦</b> DISTRIBUTION <b>✦</b> BERLIN SOUNDS DIFFERENT <b>✦</b> ARTIST FIRST <b>✦</b></span>').join('')}
    </div></div>
    <section class="section" id="artists">
      <div class="section-head reveal">
        <p class="eyebrow">01 · Our roster</p>
        <div><h2>THE<br/>FAMILY.</h2><p class="section-note">CURRENT ROSTER · ${artists.length} ARTISTS<br/>SELECT A FACE. ENTER THEIR WORLD.</p></div>
      </div>
      <div class="roster-controls" role="group" aria-label="Artists filtern">
        <button class="filter active" data-filter="all">All ${artists.length}</button>
        <button class="filter" data-filter="label">Label</button>
        <button class="filter" data-filter="management">Management</button>
        <button class="filter" data-filter="distribution">Distribution</button>
      </div>
      <div class="artist-grid">${artists.map(artistCard).join('')}</div>
    </section>
    <section class="section services" id="services">
      <div class="section-head reveal"><p class="eyebrow">02 · What we do</p><h2>ALL SIDES<br/>COVERED.</h2></div>
      <div class="service-list">
        <div class="service-row reveal"><span>01/03</span><h3>LABEL</h3><p>Von der ersten Demo bis zum Release: kreative Entwicklung, Kampagnen und ein Team, das zuhört.</p></div>
        <div class="service-row reveal"><span>02/03</span><h3>MANAGEMENT</h3><p>Langfristige Strategien, ehrliche Partnerschaften und Entscheidungen, die zur Person hinter der Musik passen.</p></div>
        <div class="service-row reveal"><span>03/03</span><h3>DISTRIBUTION</h3><p>Globale Reichweite, transparente Daten und Releases, die genau dort landen, wo Fans zuhören.</p></div>
      </div>
    </section>
    <section class="section">
      <div class="section-head reveal"><p class="eyebrow">03 · In numbers</p><h2>MAKE<br/>NOISE.</h2></div>
      <div class="numbers reveal">
        <div class="number"><strong>360°</strong><span>Artist development</span></div>
        <div class="number"><strong>${artists.length}</strong><span>Current artist profiles</span></div>
        <div class="number"><strong>1</strong><span>Family · two sides</span></div>
      </div>
    </section>
    <section class="studio" id="studio">
      <img class="studio-bg" src="${CDN}/2024/04/twosides-Website-o2Music-Studio-Berlin_StudioB_1920x1080.jpg" alt="o2 Music Studio Berlin" loading="lazy" />
      <div class="studio-copy reveal"><h2>WHERE<br/>MAGIC<br/>HAPPENS.</h2><p><span class="eyebrow">o2 Music Studio Berlin</span>Ein Ort für erste Ideen, laute Sessions und den Moment, in dem aus einem Track eine Welt wird.</p></div>
    </section>`;
  setupHomeInteractions();
}

function renderArtist(a) {
  const index = artists.indexOf(a);
  const next = artists[(index + 1) % artists.length];
  document.title = `${a.name} — Two Sides`;
  app.innerHTML = `
    <section class="artist-hero">
      <div class="artist-intro">
        <a class="back-link" href="./#artists">← Back to all artists</a>
        <div class="artist-title">
          <small>${String(index+1).padStart(2,'0')} · ${groups[a.group]}</small>
          <h1>${a.name}</h1>
          <p>${a.tagline}</p>
        </div>
        <div class="artist-facts"><span>Division<b>${groups[a.group]}</b></span><span>Based<b>Germany</b></span><span>Visual archive<b>${a.year}</b></span></div>
      </div>
      <div class="artist-portrait"><img src="${a.img}" alt="${a.name} Portrait" /><span class="portrait-tag">Two Sides Artist</span></div>
    </section>
    <section class="listen">
      <div class="listen-head reveal"><h2>PRESS<br/>PLAY.</h2><p>Wähle deine Plattform und öffne direkt die passende Artist-Suche. Keine Umwege, nur Musik.</p></div>
      <div class="platforms">${platforms.map((p,i)=>`<a class="platform reveal" href="${p.url(a.name)}" target="_blank" rel="noreferrer" style="--platform:${p.color}"><span class="platform-index">${String(i+1).padStart(2,'0')}</span><span class="platform-name"><i class="platform-mark"></i>${p.name}</span><span class="platform-action">${p.action} ↗</span></a>`).join('')}</div>
    </section>
    <section class="story">
      <div class="story-title reveal"><p class="eyebrow">The story · 001</p><div><h2>NO<br/>FILTER.</h2><p>${a.bio}</p></div></div>
      <div class="story-grid reveal">
        <div class="story-shot"><img src="${a.img}" alt="${a.name} Story portrait 1" /><span>Portrait / 01</span></div>
        <div class="story-shot"><img src="${a.img}" alt="${a.name} Story portrait 2" /><span>Detail / 02</span></div>
        <div class="story-shot"><img src="${a.img}" alt="${a.name} Story portrait 3" /><span>Archive / 03</span></div>
      </div>
    </section>
    <a class="next-artist" href="?artist=${next.slug}"><div><small>Next artist · ${String((index+2)>artists.length?1:index+2).padStart(2,'0')}</small><h2>${next.name}</h2></div><span class="card-arrow">↗</span></a>`;
}

function setupHomeInteractions() {
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.artist-card').forEach(card => card.classList.toggle('hidden', filter !== 'all' && card.dataset.group !== filter));
  }));
}

function setupReveal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('visible')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold:.08, rootMargin:'0px 0px -40px' });
  items.forEach(el => observer.observe(el));
}

function route() {
  const slug = new URLSearchParams(location.search).get('artist');
  const artist = artists.find(a => a.slug === slug);
  artist ? renderArtist(artist) : renderHome();
  document.querySelector('.site-footer').style.display = '';
  window.scrollTo(0,0);
  setupReveal();
}

document.querySelector('#year').textContent = new Date().getFullYear();
document.addEventListener('mousemove', e => {
  const glow = document.querySelector('.cursor-glow'); glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`;
});
window.addEventListener('scroll', () => document.querySelector('.site-header').classList.toggle('scrolled', scrollY > 24), {passive:true});

const menu = document.querySelector('.mobile-menu');
const toggle = document.querySelector('.menu-toggle');
function setMenu(open) { menu.classList.toggle('open',open); menu.setAttribute('aria-hidden',String(!open)); toggle.setAttribute('aria-expanded',String(open)); document.body.style.overflow = open ? 'hidden' : ''; }
toggle.addEventListener('click',()=>setMenu(true));
document.querySelector('.menu-close').addEventListener('click',()=>setMenu(false));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

route();
