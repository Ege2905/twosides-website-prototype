const artists = [
  { slug:'jumpa', name:'Jumpa', group:'label', year:'2025', img:'./assets/artists/jumpa.png', tagline:'Producer. Artist. Sound architect.', bio:'Zwischen druckvollen Drums und melodischer Präzision baut Jumpa Tracks, die sofort im Kopf bleiben. Ein Sound mit Haltung – gemacht für große Räume und lange Nächte.' },
  { slug:'yung-saint-paul', name:'Yung Saint Paul', group:'label', year:'2025', img:'./assets/artists/yung-saint-paul.jpg', tagline:'New wave, no rules.', bio:'Yung Saint Paul verbindet rohe Energie mit einem intuitiven Gespür für Hooks. Direkt, ungefiltert und immer einen Schritt vor dem nächsten Trend.' },
  { slug:'kani-82', name:'Kani 82', group:'label', year:'2022', img:'./assets/artists/kani-82.jpg', tagline:'Street poetry in high definition.', bio:'Kani 82 erzählt aus nächster Nähe: präzise Beobachtungen, klare Sprache und Produktionen mit maximalem Druck. Musik, die ihre Herkunft nicht versteckt.' },
  { slug:'dilla', name:'Dilla', group:'label', year:'2023', img:'./assets/artists/dilla.jpg', tagline:'Pop instinct. Independent spirit.', bio:'Dilla denkt Pop aus einer eigenen Perspektive – emotional, kantig und frei von Schubladen. Jeder Song ist eine neue Szene in derselben kompromisslosen Welt.' },
  { slug:'sonos-cliq', name:'$ONO$ CLIQ', group:'label', year:'2023', img:'./assets/artists/sonos-cliq.jpg', tagline:'Two minds. One frequency.', bio:'$ONO$ CLIQ übersetzen Freundschaft, Nachtleben und Eskapismus in einen Sound zwischen Club, Straße und Pop. Unverwechselbar, verspielt und maximal präsent.' },
  { slug:'lucifer-xo', name:'Lucifer XO', group:'label', year:'2023', img:'./assets/artists/lucifer-xo.jpg', tagline:'Dark tones, bright vision.', bio:'Lucifer XO bewegt sich in den Schatten zwischen Alternative und Rap. Atmosphärische Produktionen treffen auf eine Stimme, die Nähe und Distanz gleichzeitig erzeugt.' },
  { slug:'nya-polo', name:'Nya Polo', group:'label', year:'2023', img:'./assets/artists/nya-polo.jpg', tagline:'Soft voice. Sharp edges.', bio:'Nya Polo verbindet intime Momente mit selbstbewusster Ästhetik. Ein moderner, cineastischer Sound, der leise beginnt und lange nachwirkt.' },
  { slug:'rex', name:'Rex', group:'label', year:'2024', img:'./assets/artists/rex.jpg', tagline:'Next chapter loading.', bio:'Rex steht für Bewegung: neue Sounds, wechselnde Perspektiven und eine Energie, die keine Erlaubnis braucht. Musik als Momentaufnahme einer Generation im Wandel.' },
  { slug:'bozza', name:'Bozza', group:'management', year:'2025', img:'./assets/artists/bozza.png', tagline:'Honest words. Heavy feeling.', bio:'Bozza macht aus persönlichen Momenten große Songs. Seine Texte bleiben nah, seine Stimme unverkennbar und jede Zeile fühlt sich erlebt an.' },
  { slug:'nimo', name:'Nimo', group:'management', year:'2025', img:'./assets/artists/nimo.jpg', tagline:'Energy without borders.', bio:'Nimo vereint melodisches Gespür, Straßenrap und internationale Einflüsse. Ein Artist, der Gegensätze nicht auflöst, sondern zum eigenen Sound macht.' },
  { slug:'bausa', name:'Bausa', group:'management', year:'2025', img:'./assets/artists/bausa.png', tagline:'Melody meets attitude.', bio:'Bausa bewegt sich souverän zwischen Rap, Pop und R&B. Große Melodien, klare Haltung und ein Instinkt für Songs, die Teil der Kultur werden.' },
  { slug:'azet', name:'Azet', group:'management', year:'2024', img:'./assets/artists/azet.jpeg', tagline:'Built from real life.', bio:'Azet steht für eine direkte Sprache und Melodien mit Wiedererkennungswert. Seine Musik trägt Herkunft, Ambition und Loyalität ohne Filter nach außen.' },
  { slug:'miksu-macloud', name:'Miksu / Macloud', group:'management', year:'2025', img:'./assets/artists/miksu-macloud.png', tagline:'Culture-shaping production.', bio:'Miksu / Macloud denken Produktion als eigene Kunstform. Ihre Handschrift verbindet technische Präzision, überraschende Sounds und ein sicheres Gespür für den Moment.' },
  { slug:'celine', name:'Céline', group:'management', year:'2025', img:'./assets/artists/celine.png', tagline:'Emotion, amplified.', bio:'Céline verbindet emotionale Offenheit mit moderner Pop- und Rap-Ästhetik. Ihre Stimme gibt auch den leisesten Gedanken eine große Bühne.' },
  { slug:'mero', name:'Mero', group:'management', year:'2023', img:'./assets/artists/mero.jpg', tagline:'Fast flow. Global pulse.', bio:'Mero bringt Geschwindigkeit, Melodie und internationale Einflüsse zusammen. Sein Sound ist direkt, beweglich und für ein Publikum ohne Grenzen gemacht.' },
  { slug:'apache207', name:'Apache 207', group:'distribution', year:'2025', img:'./assets/artists/apache207.png', tagline:'Bigger than genre.', bio:'Apache 207 verbindet ikonische Bilder, große Melodien und eine ganz eigene Erzählweise. Musik, die Genregrenzen mühelos hinter sich lässt.' },
  { slug:'reezy', name:'Reezy', group:'distribution', year:'2024', img:'./assets/artists/reezy.jpg', tagline:'Detail is the flex.', bio:'Reezy baut eine Welt aus Sound, Style und präzisen Details. Elegant, reduziert und mit einem Gespür für Atmosphäre, das jeden Track sofort erkennbar macht.' },
  { slug:'lucry-suena', name:'Lucry & Suena', group:'distribution', year:'2025', img:'./assets/artists/lucry-suena.png', tagline:'Sound in motion.', bio:'Lucry & Suena produzieren mit maximaler Bandbreite und klarer Handschrift. Zwischen Bass, Melodie und Textur entsteht Musik, die sich ständig weiterbewegt.' },
  { slug:'selmon', name:'Selmon', group:'distribution', year:'2025', img:'./assets/artists/selmon.png', tagline:'Quiet confidence.', bio:'Selmon verbindet reflektierte Texte mit warmen, modernen Produktionen. Ein Sound, der nicht laut sein muss, um im Raum zu bleiben.' },
  { slug:'badchieff', name:'Badchieff', group:'distribution', year:'2024', img:'./assets/artists/badchieff.jpg', tagline:'No lane required.', bio:'Badchieff bewegt sich frei zwischen Rap, Pop und elektronischer Energie. Sein Sound folgt keiner Spur – er legt die nächste.' }
];

const groups = { label:'Label', management:'Management', distribution:'Distribution' };
const platforms = [
  { name:'Spotify', logo:'./assets/platforms/spotify.svg', action:'Abspielen', url:n=>`https://open.spotify.com/search/${encodeURIComponent(n)}` },
  { name:'Apple Music', logo:'./assets/platforms/apple-music.svg', action:'Abspielen', url:n=>`https://music.apple.com/de/search?term=${encodeURIComponent(n)}` },
  { name:'Amazon Music', logo:'./assets/platforms/amazon-music.svg', wide:true, action:'Laden', url:n=>`https://music.amazon.de/search/${encodeURIComponent(n)}` },
  { name:'YouTube Music', logo:'./assets/platforms/youtube-music.svg', action:'Abspielen', url:n=>`https://music.youtube.com/search?q=${encodeURIComponent(n)}` },
  { name:'Deezer', logo:'./assets/platforms/deezer.svg', action:'Abspielen', url:n=>`https://www.deezer.com/search/${encodeURIComponent(n)}` },
  { name:'TIDAL', logo:'./assets/platforms/tidal.svg', action:'Abspielen', url:n=>`https://listen.tidal.com/search?q=${encodeURIComponent(n)}` }
];

const app = document.querySelector('#app');

function tickerGroup(isDuplicate = false) {
  const tabIndex = isDuplicate ? ' tabindex="-1"' : '';
  return `<div class="ticker-group"${isDuplicate ? ' aria-hidden="true"' : ''}>
    <button class="ticker-link" type="button" data-ticker-filter="label"${tabIndex}>Label</button><b>✦</b>
    <button class="ticker-link" type="button" data-ticker-filter="management"${tabIndex}>Management</button><b>✦</b>
    <button class="ticker-link" type="button" data-ticker-filter="distribution"${tabIndex}>Distribution</button><b>✦</b>
    <button class="ticker-link" type="button" data-ticker-filter="all"${tabIndex}>All Artists</button><b>✦</b>
    <a class="ticker-link" href="#studio"${tabIndex}>Studio</a><b>✦</b>
  </div>`;
}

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
    <section class="hero" aria-labelledby="hero-title">
      <div class="orbit" aria-hidden="true"><span class="orbit-dot"></span></div>
      <span class="hero-index">52°31′N — 13°24′E</span>
      <div class="hero-copy">
        <p class="eyebrow">Independent music company · Berlin</p>
        <h1 id="hero-title" class="sr-only">Two Sides</h1>
        <div class="hero-logo" aria-hidden="true"><span>TWO</span><span>SIDES</span></div>
        <div class="hero-actions reveal">
          <span class="hero-division">Label · Management · Distribution</span>
          <a class="round-link" href="#artists">Meet the roster <span>↓</span></a>
        </div>
      </div>
    </section>
    <nav class="ticker" aria-label="Schnellnavigation"><div class="ticker-track">${tickerGroup()}${tickerGroup(true)}</div></nav>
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
    <section class="achievements" id="achievements" aria-labelledby="achievements-title">
      <div class="achievements-head">
        <p class="eyebrow">03 · In numbers</p>
        <h2 id="achievements-title">OUR<br/>ACHIEVEMENTS.</h2>
      </div>
      <div class="record-awards">
        <article class="achievement-card record-award record-award--gold" style="--i:0" aria-label="153 Gold Records">
          <div class="record-frame"><div class="record-disc" aria-hidden="true"></div><strong class="achievement-count" data-count="153" aria-hidden="true">0</strong><span>Gold<br/>Records</span><small>Two Sides</small></div>
        </article>
        <article class="achievement-card record-award record-award--platinum" style="--i:1" aria-label="45 Platinum Records">
          <div class="record-frame"><div class="record-disc" aria-hidden="true"></div><strong class="achievement-count" data-count="45" aria-hidden="true">0</strong><span>Platinum<br/>Records</span><small>Two Sides</small></div>
        </article>
        <article class="achievement-card record-award record-award--diamond" style="--i:2" aria-label="2 Diamond Records">
          <div class="record-frame"><div class="record-disc" aria-hidden="true"></div><strong class="achievement-count" data-count="2" aria-hidden="true">0</strong><span>Diamond<br/>Records</span><small>Two Sides</small></div>
        </article>
      </div>
      <div class="chart-awards" id="chart-achievements">
        <article class="achievement-card chart-award" style="--i:3" aria-label="45 Singles Top Ten">
          <div class="chart-trophy">
            <div class="trophy-glass"><strong class="achievement-count" data-count="45" aria-hidden="true">0</strong><span class="trophy-category">Singles</span><span class="trophy-rank">Top Ten</span><small>Two Sides</small></div>
            <div class="trophy-base" aria-hidden="true"><span class="charts-mark">${'<i></i>'.repeat(12)}</span><span class="charts-name">Offizielle<br/>Deutsche<br/>Charts</span></div>
          </div>
        </article>
        <article class="achievement-card chart-award" style="--i:4" aria-label="21 Alben Top Ten">
          <div class="chart-trophy">
            <div class="trophy-glass"><strong class="achievement-count" data-count="21" aria-hidden="true">0</strong><span class="trophy-category">Alben</span><span class="trophy-rank">Top Ten</span><small>Two Sides</small></div>
            <div class="trophy-base" aria-hidden="true"><span class="charts-mark">${'<i></i>'.repeat(12)}</span><span class="charts-name">Offizielle<br/>Deutsche<br/>Charts</span></div>
          </div>
        </article>
      </div>
    </section>
    <section class="studio" id="studio">
      <img class="studio-bg" src="./assets/studio/o2-music-studio.jpg" alt="o2 Music Studio Berlin" loading="lazy" />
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
      <div class="platforms">${platforms.map((p,i)=>`<a class="platform reveal" href="${p.url(a.name)}" target="_blank" rel="noreferrer"><span class="platform-index">${String(i+1).padStart(2,'0')}</span><span class="platform-name"><img class="platform-logo${p.wide ? ' platform-logo--wide' : ''}" src="${p.logo}" alt="${p.wide ? p.name : ''}" />${p.wide ? '' : p.name}</span><span class="platform-action">${p.action} ↗</span></a>`).join('')}</div>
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
  const applyFilter = filter => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    document.querySelector(`.filter[data-filter="${filter}"]`)?.classList.add('active');
    document.querySelectorAll('.artist-card').forEach(card => card.classList.toggle('hidden', filter !== 'all' && card.dataset.group !== filter));
  };
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
  document.querySelectorAll('[data-ticker-filter]').forEach(link => link.addEventListener('click', () => {
    applyFilter(link.dataset.tickerFilter);
    document.querySelector('#artists')?.scrollIntoView({ behavior:'smooth' });
  }));
  setupAchievements();
}

function setupAchievements() {
  const section = document.querySelector('.achievements');
  if (!section) return;
  const counters = [...section.querySelectorAll('[data-count]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finish = () => counters.forEach(counter => { counter.textContent = counter.dataset.count; });
  const start = () => {
    if (section.classList.contains('visible')) return;
    section.classList.add('visible');
    if (reduced) { finish(); return; }
    const startedAt = performance.now();
    const duration = 1450;
    const stagger = 110;
    const tick = now => {
      let running = false;
      counters.forEach((counter, index) => {
        const progress = Math.min(1, Math.max(0, (now - startedAt - index * stagger) / duration));
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(Number(counter.dataset.count) * eased);
        if (progress < 1) running = true;
      });
      if (running) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (reduced || !('IntersectionObserver' in window)) { start(); return; }
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) { start(); observer.disconnect(); }
  }, { threshold:.18, rootMargin:'0px 0px -8%' });
  observer.observe(section);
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
