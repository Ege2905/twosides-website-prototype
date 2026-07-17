// Add future positions by creating one more entry in this array.
const jobs = [
  {
    id: 'product-artist-management',
    number: 'TS-001',
    title: 'Produkt- & Artist Management',
    shortTitle: 'P&A',
    type: 'Werkstudent*in (m/w/d)',
    accent: '#d9ff00',
    subject: 'Bewerbung Werkstudent Produkt- & Artist Management',
    intro: 'Zur Unterstützung unseres Teams suchen wir ab sofort eine*n Werkstudent*in im Produkt- und Artist Management.',
    sections: [
      { title: 'Deine Aufgaben', items: ['Planung und Umsetzung von Veröffentlichungen unterstützen', 'Marketingbudgets erstellen und verwalten', 'Schnittstelle zwischen Artist/Management und Vertrieb', 'Release-Planungen, Videodrehs, Fotoshoots und Artworks begleiten', 'Vermarktungspotenziale und Kooperationen identifizieren', 'Neue Vermarktungsstrategien recherchieren und entwickeln', 'Projekte analysieren und bei der Erfolgskontrolle unterstützen'] },
      { title: 'Dein Profil', items: ['Eingeschriebene*r Student*in in einem relevanten Studiengang', 'Erste praktische Erfahrung in der Musik-, Medien- oder Agenturbranche', 'Große Leidenschaft für Musik und idealerweise Deutschrap-Kenntnisse', 'Kreative, strukturierte und analytische Arbeitsweise', 'Interesse an Streaming Services und Social Media Trends', 'Teamgeist, Eigeninitiative sowie sehr gutes Deutsch und Englisch'] },
      { title: 'Was wir bieten', items: ['Kreatives Team mit flachen Hierarchien', 'Direkte Einblicke in die Musikbranche', 'Raum für eigene Ideen und Verantwortung', 'Flexible, studienfreundliche Arbeitszeiten', 'Weiterentwicklungsmöglichkeiten und langfristige Perspektiven'] }
    ]
  },
  {
    id: 'junior-product-manager',
    number: 'TS-002',
    title: '(Junior) Product ManagerIn',
    shortTitle: 'JPM',
    type: 'Vollzeit · m/w/d',
    accent: '#ff4f87',
    subject: 'Bewerbung Junior Product ManagerIn',
    intro: 'Wir suchen ab sofort eine*n (Junior) Product ManagerIn zur Unterstützung unseres Teams und unserer Releases.',
    sections: [
      { title: 'Deine Aufgaben', items: ['Veröffentlichungen planen und umsetzen', 'Marketingbudgets erstellen und verwalten', 'Marketingkampagnen und Promo-Konzepte entwickeln', 'Videodrehs, Fotoshoots, Artworks und Kampagnen-Bausteine steuern', 'Neue Vermarktungsstrategien entwickeln und umsetzen', 'Kooperationen und Vermarktungspotenziale identifizieren', 'Projekte analysieren und Erfolge kontrollieren'] },
      { title: 'Dein Profil', items: ['Erste Erfahrung in der Musik-, Medien- oder Agenturbranche', 'Leidenschaft für Musik und Popkultur', 'Kreative, strukturierte und analytische Arbeitsweise', 'Interesse an Music Streaming Services und Social Media Trends', 'Teamfähigkeit, Flexibilität und Eigeninitiative', 'Organisationstalent und sehr gutes Deutsch und Englisch'] },
      { title: 'Was wir bieten', items: ['Motiviertes Team mit flachen Hierarchien', 'Spannende Projekte und direkte Brancheneinblicke', 'Raum, eigene Ideen umzusetzen', 'Weiterentwicklungsmöglichkeiten und langfristige Perspektiven'] }
    ]
  },
  {
    id: 'initiativbewerbung',
    number: 'TS-OPEN',
    title: 'Initiativbewerbung',
    shortTitle: 'YOU',
    type: 'Always open',
    accent: '#8d7dff',
    subject: 'Initiativbewerbung bei Two Sides',
    intro: 'Keine passende Stelle dabei? Wenn du für Musik, Artists und kreative Projekte brennst, möchten wir trotzdem von dir hören.',
    sections: [
      { title: 'Schick uns', items: ['Eine kurze Vorstellung und deine Motivation', 'Deinen Lebenslauf und relevante Arbeitsproben oder Referenzen', 'Den Bereich, in dem du dich bei Two Sides siehst', 'Deinen möglichen Startzeitpunkt'] },
      { title: 'Was uns interessiert', items: ['Was du besonders gut kannst', 'Welche Perspektive du in unser Team einbringst', 'Welche Musik und Projekte dich bewegen'] }
    ]
  }
];

const grid = document.querySelector('#jobs-grid');
const count = document.querySelector('#job-count');
const dialog = document.querySelector('#job-dialog');
const dialogCover = document.querySelector('#job-dialog-cover');
const dialogTitle = document.querySelector('#job-dialog-title');
const dialogMeta = document.querySelector('#job-dialog-meta');
const dialogBody = document.querySelector('#job-dialog-body');
const dialogApply = document.querySelector('#job-dialog-apply');
const closeButton = document.querySelector('.job-dialog-close');

document.querySelector('#jobs-year').textContent = new Date().getFullYear();

document.addEventListener('mousemove', event => {
  const glow = document.querySelector('.cursor-glow');
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

count.textContent = `${String(jobs.length).padStart(2, '0')} CURRENT RELEASES`;

grid.innerHTML = jobs.map((job, index) => `
  <button class="job-cover-card" type="button" data-job-id="${job.id}" style="--job-accent:${job.accent}" aria-label="${job.title} – Stellenbeschreibung öffnen">
    <span class="job-cover-art">
      <span class="job-cover-index">${String(index + 1).padStart(2, '0')}</span>
      <span class="job-cover-code">${job.number}</span>
      <strong>${job.shortTitle}</strong>
      <span class="job-cover-orbit"></span>
    </span>
    <span class="job-cover-info"><span>${job.title}</span><small>${job.type}</small></span>
  </button>
`).join('');

function openJob(job) {
  dialog.classList.remove('is-closing');
  dialog.style.setProperty('--job-accent', job.accent);
  dialogCover.innerHTML = `<span>${job.number}</span><strong>${job.shortTitle}</strong><i></i>`;
  dialogMeta.textContent = `${job.number} · ${job.type}`;
  dialogTitle.textContent = job.title;
  dialogBody.innerHTML = `<p class="job-dialog-intro">${job.intro}</p>${job.sections.map(section => `
    <section><h3>${section.title}</h3><ul>${section.items.map(item => `<li>${item}</li>`).join('')}</ul></section>
  `).join('')}`;
  dialogApply.href = `mailto:bewerbung@twosides.de?subject=${encodeURIComponent(job.subject)}`;
  dialog.showModal();
  document.body.classList.add('dialog-open');
}

grid.addEventListener('click', event => {
  const card = event.target.closest('[data-job-id]');
  if (!card) return;
  openJob(jobs.find(job => job.id === card.dataset.jobId));
});

function closeJob() {
  if (!dialog.open || dialog.classList.contains('is-closing')) return;
  dialog.classList.add('is-closing');

  const finishClose = event => {
    if (event && (event.target !== dialog || event.animationName !== 'jobDialogOut')) return;
    dialog.removeEventListener('animationend', finishClose);
    dialog.classList.remove('is-closing');
    dialog.close();
    document.body.classList.remove('dialog-open');
  };

  dialog.addEventListener('animationend', finishClose);
}

closeButton.addEventListener('click', closeJob);
dialog.addEventListener('click', event => { if (event.target === dialog) closeJob(); });
dialog.addEventListener('cancel', event => { event.preventDefault(); closeJob(); });
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
