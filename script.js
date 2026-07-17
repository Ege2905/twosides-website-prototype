const artists = [
  { slug:'jumpa', name:'Jumpa', group:'label', year:'2025', img:'./assets/artists/jumpa.png', tagline:'Producer. Artist. Sound architect.', bio:'Between hard-hitting drums and melodic precision, Jumpa creates tracks that stay with you. A sound with attitude, built for big rooms and long nights.' },
  { slug:'yung-saint-paul', name:'Yung Saint Paul', group:'label', year:'2025', img:'./assets/artists/yung-saint-paul.jpg', tagline:'New wave, no rules.', bio:'Yung Saint Paul combines raw energy with an intuitive instinct for hooks. Direct, unfiltered and always one step ahead of the next trend.' },
  { slug:'kani-82', name:'Kani 82', group:'label', year:'2022', img:'./assets/artists/kani-82.jpg', tagline:'Street poetry in high definition.', bio:'Kani 82 tells stories up close: precise observations, clear language and productions with maximum impact. Music that never hides where it comes from.' },
  { slug:'dilla', name:'Dilla', group:'label', year:'2023', img:'./assets/artists/dilla.jpg', tagline:'Pop instinct. Independent spirit.', bio:'Dilla approaches pop from her own perspective: emotional, edgy and beyond categories. Every song is a new scene in the same uncompromising world.' },
  { slug:'sonos-cliq', name:'$ONO$ CLIQ', group:'label', year:'2023', img:'./assets/artists/sonos-cliq.jpg', tagline:'Two minds. One frequency.', bio:'$ONO$ CLIQ translate friendship, nightlife and escapism into a sound between club, street and pop. Distinctive, playful and impossible to ignore.' },
  { slug:'lucifer-xo', name:'Lucifer XO', group:'label', year:'2023', img:'./assets/artists/lucifer-xo.jpg', tagline:'Dark tones, bright vision.', bio:'Lucifer XO moves through the shadows between alternative and rap. Atmospheric productions meet a voice that creates intimacy and distance at once.' },
  { slug:'nya-polo', name:'Nya Polo', group:'label', year:'2023', img:'./assets/artists/nya-polo.jpg', tagline:'Soft voice. Sharp edges.', bio:'Nya Polo combines intimate moments with a confident aesthetic. A modern, cinematic sound that begins quietly and resonates long after.' },
  { slug:'rex', name:'Rex', group:'label', year:'2024', img:'./assets/artists/rex.jpg', tagline:'Next chapter loading.', bio:'Rex stands for movement: new sounds, shifting perspectives and energy that needs no permission. Music as a snapshot of a generation in transition.' },
  { slug:'bozza', name:'Bozza', group:'management', year:'2025', img:'./assets/artists/bozza.png', tagline:'Honest words. Heavy feeling.', bio:'Bozza turns personal moments into major songs. His lyrics stay close, his voice is unmistakable and every line feels lived.' },
  { slug:'nimo', name:'Nimo', group:'management', year:'2025', img:'./assets/artists/nimo.jpg', tagline:'Energy without borders.', bio:'Nimo combines melodic instinct, street rap and international influences. An artist who turns contrasts into a sound of his own.' },
  { slug:'bausa', name:'Bausa', group:'management', year:'2025', img:'./assets/artists/bausa.png', tagline:'Melody meets attitude.', bio:'Bausa moves confidently between rap, pop and R&B. Big melodies, a clear point of view and an instinct for songs that become part of culture.' },
  { slug:'azet', name:'Azet', group:'management', year:'2024', img:'./assets/artists/azet.jpeg', tagline:'Built from real life.', bio:'Azet stands for direct language and instantly recognizable melodies. His music carries origin, ambition and loyalty without a filter.' },
  { slug:'miksu-macloud', name:'Miksu / Macloud', group:'management', year:'2025', img:'./assets/artists/miksu-macloud.png', tagline:'Culture-shaping production.', bio:'Miksu / Macloud treat production as an art form of its own. Their signature combines technical precision, surprising sounds and an instinct for the moment.' },
  { slug:'celine', name:'Céline', group:'management', year:'2025', img:'./assets/artists/celine.png', tagline:'Emotion, amplified.', bio:'Céline combines emotional openness with a modern pop and rap aesthetic. Her voice gives even the quietest thoughts a big stage.' },
  { slug:'mero', name:'Mero', group:'management', year:'2023', img:'./assets/artists/mero.jpg', tagline:'Fast flow. Global pulse.', bio:'Mero brings together speed, melody and international influences. His sound is direct, agile and made for an audience without borders.' },
  { slug:'apache207', name:'Apache 207', group:'distribution', year:'2025', img:'./assets/artists/apache207.png', tagline:'Bigger than genre.', bio:'Apache 207 combines iconic imagery, big melodies and a unique way of storytelling. Music that effortlessly leaves genre boundaries behind.' },
  { slug:'reezy', name:'Reezy', group:'distribution', year:'2024', img:'./assets/artists/reezy.jpg', tagline:'Detail is the flex.', bio:'Reezy builds a world of sound, style and precise details. Elegant, minimal and driven by an instinct for atmosphere that makes every track recognizable.' },
  { slug:'lucry-suena', name:'Lucry & Suena', group:'distribution', year:'2025', img:'./assets/artists/lucry-suena.png', tagline:'Sound in motion.', bio:'Lucry & Suena produce with maximum range and a clear signature. Between bass, melody and texture, they create music that is always moving forward.' },
  { slug:'selmon', name:'Selmon', group:'distribution', year:'2025', img:'./assets/artists/selmon.png', tagline:'Quiet confidence.', bio:'Selmon combines reflective lyrics with warm, modern productions. A sound that never needs to be loud to stay in the room.' },
  { slug:'badchieff', name:'Badchieff', group:'distribution', year:'2024', img:'./assets/artists/badchieff.jpg', tagline:'No lane required.', bio:'Badchieff moves freely between rap, pop and electronic energy. His sound follows no lane; it creates the next one.' }
];

const groups = { label:'Label', management:'Management', distribution:'Distribution' };
const platforms = [
  { name:'Spotify', logo:'./assets/platforms/spotify.svg', action:'Play', url:n=>`https://open.spotify.com/search/${encodeURIComponent(n)}` },
  { name:'Apple Music', logo:'./assets/platforms/apple-music.svg', action:'Play', url:n=>`https://music.apple.com/de/search?term=${encodeURIComponent(n)}` },
  { name:'Amazon Music', logo:'./assets/platforms/amazon-music.svg', wide:true, action:'Open', url:n=>`https://music.amazon.de/search/${encodeURIComponent(n)}` },
  { name:'YouTube Music', logo:'./assets/platforms/youtube-music.svg', action:'Play', url:n=>`https://music.youtube.com/search?q=${encodeURIComponent(n)}` },
  { name:'Deezer', logo:'./assets/platforms/deezer.svg', action:'Play', url:n=>`https://www.deezer.com/search/${encodeURIComponent(n)}` },
  { name:'TIDAL', logo:'./assets/platforms/tidal.svg', action:'Play', url:n=>`https://listen.tidal.com/search?q=${encodeURIComponent(n)}` }
];

const instagramHandles = {
  jumpa: ['jumpa275'],
  'yung-saint-paul': ['yungsaintpaul'],
  'kani-82': ['kani82'],
  dilla: ['dilla.mp3'],
  'sonos-cliq': ['sonos_cliq'],
  'nya-polo': ['nyaapolo'],
  rex: ['haramburg'],
  nimo: ['nimo'],
  bausa: ['bausashaus'],
  azet: ['kmn_azet'],
  apache207: ['apache'],
  mero: ['mero_428'],
  'miksu-macloud': ['miksu', 'macloud'],
  badchieff: ['badchieff'],
  selmon: ['diggiduwaist'],
  'lucry-suena': ['prodby_lucry'],
  reezy: ['reezysupreem']
};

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
  return `<a class="artist-card reveal" data-group="${a.group}" href="?artist=${a.slug}" aria-label="Open ${a.name} profile">
    <img src="${a.img}" alt="${a.name}" loading="lazy" onerror="this.style.opacity='.18'" />
    <div class="artist-card-meta">
      <div><small>${String(i + 1).padStart(2,'0')} · ${groups[a.group]}</small><h3>${a.name}</h3></div>
      <span class="card-arrow">→</span>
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
    <nav class="ticker" aria-label="Quick navigation"><div class="ticker-track">${tickerGroup()}${tickerGroup(true)}</div></nav>
    <section class="section" id="artists">
      <div class="section-head reveal">
        <p class="eyebrow">01 · Our roster</p>
        <div><h2>THE<br/>FAMILY.</h2><p class="section-note">CURRENT ROSTER · ${artists.length} ARTISTS<br/>SELECT A FACE. ENTER THEIR WORLD.</p></div>
      </div>
      <div class="roster-controls" role="group" aria-label="Filter artists">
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
        <div class="service-row reveal"><span>01/03</span><h3>LABEL</h3><p>From the first demo to release: creative development, campaigns and a team that listens.</p></div>
        <div class="service-row reveal"><span>02/03</span><h3>MANAGEMENT</h3><p>Long-term strategies, honest partnerships and decisions tailored to the person behind the music.</p></div>
        <div class="service-row reveal"><span>03/03</span><h3>DISTRIBUTION</h3><p>Global reach, transparent data and releases delivered exactly where fans are listening.</p></div>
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
      <div class="studio-copy reveal"><h2>WHERE<br/>MAGIC<br/>HAPPENS.</h2><p><span class="eyebrow">o2 Music Studio Berlin</span>A place for first ideas, loud sessions and the moment a track becomes an entire world.</p></div>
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
      <div class="listen-head reveal"><h2>PRESS<br/>PLAY.</h2><p>Choose your platform and open the matching artist search. No detours, just music.</p></div>
      <div class="platforms">${platforms.map((p,i)=>`<a class="platform reveal" href="${p.url(a.name)}" target="_blank" rel="noreferrer"><span class="platform-index">${String(i+1).padStart(2,'0')}</span><span class="platform-name"><img class="platform-logo${p.wide ? ' platform-logo--wide' : ''}" src="${p.logo}" alt="${p.wide ? p.name : ''}" />${p.wide ? '' : p.name}</span><span class="platform-action">${p.action} ↗</span></a>`).join('')}</div>
    </section>
    <section class="story">
      <div class="story-title reveal"><p class="eyebrow">The story · 001</p><div><h2>NO<br/>FILTER.</h2><p>${a.bio}</p></div></div>
      <div class="story-grid reveal" data-instagram-feed>
        <div class="story-shot"><img src="${a.img}" alt="${a.name} Instagram fallback 1" /><span>Instagram / 01</span></div>
        <div class="story-shot"><img src="${a.img}" alt="${a.name} Instagram fallback 2" /><span>Instagram / 02</span></div>
        <div class="story-shot"><img src="${a.img}" alt="${a.name} Instagram fallback 3" /><span>Instagram / 03</span></div>
      </div>
    </section>
    <a class="next-artist" href="?artist=${next.slug}"><div><small>Next artist · ${String((index+2)>artists.length?1:index+2).padStart(2,'0')}</small><h2>${next.name}</h2></div><span class="card-arrow">↗</span></a>`;
  loadInstagramFeed(a);
}

async function loadInstagramFeed(artist) {
  const handles = instagramHandles[artist.slug];
  const feed = document.querySelector('[data-instagram-feed]');
  if (!feed || !handles?.length) return;

  try {
    const results = await Promise.all(handles.map(async username => {
      const response = await fetch(`/api/instagram?username=${encodeURIComponent(username)}`);
      if (!response.ok) return [];
      const data = await response.json();
      return data.media || [];
    }));
    const media = results.flat()
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 3);
    if (!media.length) return;

    feed.innerHTML = media.map((post, index) => `
      <a class="story-shot instagram-shot" href="${post.permalink}" target="_blank" rel="noreferrer" aria-label="Open ${artist.name} Instagram post ${index + 1}">
        <img src="${post.imageUrl}" alt="${artist.name} Instagram post ${index + 1}" loading="lazy" />
        <span>Instagram / ${String(index + 1).padStart(2, '0')} ↗</span>
      </a>
    `).join('');
  } catch (error) {
    console.warn('Instagram feed unavailable; using local images.', error);
  }
}

function setupHomeInteractions() {
  let filterRun = 0;
  const applyFilter = async filter => {
    const activeFilter = document.querySelector('.filter.active')?.dataset.filter;
    if (activeFilter === filter) return;

    const run = ++filterRun;
    const grid = document.querySelector('.artist-grid');
    const cards = [...document.querySelectorAll('.artist-card')];
    const outgoing = cards.filter(card => !card.classList.contains('hidden'));
    const incoming = cards.filter(card => filter === 'all' || card.dataset.group === filter);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    document.querySelector(`.filter[data-filter="${filter}"]`)?.classList.add('active');
    grid?.classList.add('is-filtering');

    let exitAnimations = [];
    if (!reduced) {
      exitAnimations = outgoing.map((card, index) => card.animate([
        { opacity:1, transform:'scale(1) translateY(0)', filter:'blur(0)' },
        { opacity:0, transform:`scale(.88) translateY(${index % 2 ? '18px' : '-18px'})`, filter:'blur(8px)' }
      ], {
        duration:240,
        delay:Math.min(index, 6) * 18,
        easing:'cubic-bezier(.55,0,1,.45)',
        fill:'forwards'
      }));
      await Promise.all(exitAnimations.map(animation => animation.finished.catch(() => {})));
    }

    if (run !== filterRun) return;
    exitAnimations.forEach(animation => animation.cancel());
    cards.forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.group !== filter);
    });

    if (!reduced) {
      incoming.forEach((card, index) => card.animate([
        { opacity:0, transform:'scale(.82) translateY(34px)', filter:'blur(10px)' },
        { opacity:1, transform:'scale(1.025) translateY(-4px)', filter:'blur(0)', offset:.72 },
        { opacity:1, transform:'scale(1) translateY(0)', filter:'blur(0)' }
      ], {
        duration:580,
        delay:index * 55,
        easing:'cubic-bezier(.16,1,.3,1)',
        fill:'both'
      }));
    }

    window.setTimeout(() => grid?.classList.remove('is-filtering'), reduced ? 0 : 580 + incoming.length * 55);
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
