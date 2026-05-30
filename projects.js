/* ── PROJECT DATA ──────────────────────────────────────────── */
const projects = [
  {
    image:    'tennis_proj.png',
    tag:      '✦ machine learning · 2026',
    title:    'Tennis Win Predictor',
    note:     'Can you predict a tennis match winner before it\'s played? I cleaned 15,980 ATP matches spanning 2019–2024, then compared four tree-based models to find out. XGBoost came out on top at 63.97% accuracy — and ranking difference turned out to be the single strongest signal.',
    cardColor:'linear-gradient(135deg, #c8dff0, #d9cff0)',
    chips:    [
      { label: 'Python',      cls: '' },
      { label: 'XGBoost',     cls: 'blue' },
      { label: 'LightGBM',   cls: 'blue' },
      { label: 'scikit-learn',cls: 'purple' },
      { label: 'pandas',      cls: '' },
    ],
    github: '#',
    pdfLink: 'tennisReport.pdf',
    demo:   null,
  },
  {
    image:    'car_proj.png',
    tag:      '✦ full-stack · hackathon · 2024',
    title:    'Clean Cars',
    note:     'TerraHacks 2024 — Built a React web app that surfaces CO₂ emission data for any vehicle by make and model, displaying charts and an ESG-style environment score. Flask REST API retrieves and processes structured data from a SQL database, while intuitive dashboards communicate environmental impact clearly.',
    cardColor:'linear-gradient(135deg, #f5d5e4, #d9cff0)',
    chips:    [
      { label: 'Python',     cls: '' },
      { label: 'Flask',      cls: 'purple' },
      { label: 'React',      cls: 'blue' },
      { label: 'JavaScript', cls: '' },
      { label: 'SQL',        cls: 'purple' },
      { label: 'CSS',        cls: 'blue' },
    ],
    github: '#',
    demo:   null,
  },
  {
    image:    'crochet_prog.png',
    tag:      '✦ full-stack · nlp · 2025',
    title:    'Crochet Recommender',
    note:     'A full-stack app that recommends crochet patterns tailored to you. The backend (FastAPI) uses NLP similarity scoring to match patterns based on content — the more you interact, the better the suggestions get. Built with a clean React frontend and a REST API connecting both ends.',
    cardColor:'linear-gradient(135deg, #d9cff0, #c8dff0)',
    chips:    [
      { label: 'Python',  cls: '' },
      { label: 'FastAPI', cls: 'purple' },
      { label: 'React',   cls: 'blue' },
      { label: 'NLP',     cls: 'purple' },
      { label: 'CSS',     cls: '' },
    ],
    github: '#',
    demo:   null,
  },
];

/* ── MODAL (board click) ───────────────────────────────────── */
const overlay    = document.getElementById('modal-overlay');
const modalInner = document.getElementById('modal-inner');
const closeBtn   = document.getElementById('modal-close');

function openModal(idx) {
  const p = projects[idx];
  const chipsHTML = p.chips.map(c => `<span class="scrap-chip ${c.cls}">${c.label}</span>`).join('');
  const linksHTML = (() => {
    if (p.pdfLink) {
      return `<a href="${p.pdfLink}" class="btn btn-ghost" target="_blank">View PDF ↗</a>
      ${p.demo ? `<a href="${p.demo}" class="btn btn-primary" target="_blank">Live demo ↗</a>` : ''}`;
    }
    return `<a href="${p.github}" class="btn btn-ghost" target="_blank">GitHub ↗</a>
    ${p.demo ? `<a href="${p.demo}" class="btn btn-primary" target="_blank">Live demo ↗</a>` : ''}`;
  })();
  modalInner.innerHTML = `
    <p class="modal-tag">${p.tag}</p>
    <h2 class="modal-title">${p.title}</h2>
    <div class="scrapbook-grid">
      <div class="scrap-card" style="background:${p.cardColor}">
        <img src="${p.image}" alt="${p.title} preview" class="modal-project-img" />
      </div>
      <div class="scrap-note">${p.note}</div>
    </div>
    <div class="scrap-chips">${chipsHTML}</div>
    <div class="modal-links">${linksHTML}</div>
  `;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = diaryOpen ? 'hidden' : '';
}

document.querySelectorAll('.board-item').forEach(item => {
  item.addEventListener('click', () => openModal(parseInt(item.dataset.project)));
});
closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

/* ── SAY HELLO POPUP ───────────────────────────────────────── */
const helloPopup  = document.getElementById('hello-popup');
const navSayHello = document.getElementById('nav-sayhello');

navSayHello.addEventListener('click', e => {
  e.preventDefault();
  e.stopPropagation();
  helloPopup.classList.toggle('open');
  navSayHello.classList.toggle('open');
});

document.addEventListener('click', e => {
  if (helloPopup && !helloPopup.contains(e.target) && e.target !== navSayHello) {
    helloPopup.classList.remove('open');
    navSayHello.classList.remove('open');
  }
});

/* ── DIARY VIEW ────────────────────────────────────────────── */
const diaryOverlay  = document.getElementById('diary-overlay');
const diaryStage    = document.getElementById('diary-stage');
const diaryDots     = document.getElementById('diary-dots');
const diaryPrev     = document.getElementById('diary-prev');
const diaryNext     = document.getElementById('diary-next');
const diaryCurrent  = document.getElementById('diary-current');
const diaryTotal    = document.getElementById('diary-total');
const diaryCloseBtn = document.getElementById('diary-close');
const navProjects   = document.getElementById('nav-projects');

let currentCard = 0;
let diaryOpen   = false;

function buildDiaryCards() {
  diaryStage.innerHTML = '';
  diaryDots.innerHTML  = '';
  diaryTotal.textContent = projects.length;

  projects.forEach((p, i) => {
    const chipsHTML = p.chips.map(c =>
      `<span class="scrap-chip ${c.cls}">${c.label}</span>`
    ).join('');
    const linksHTML = (() => {
      if (p.pdfLink) {
        return `<a href="${p.pdfLink}" class="btn btn-ghost" target="_blank">View PDF ↗</a>
        ${p.demo ? `<a href="${p.demo}" class="btn btn-primary" target="_blank">Live demo ↗</a>` : ''}`;
      }
      return `<a href="${p.github}" class="btn btn-ghost" target="_blank">GitHub ↗</a>
      ${p.demo ? `<a href="${p.demo}" class="btn btn-primary" target="_blank">Live demo ↗</a>` : ''}`;
    })();
    const card = document.createElement('div');
    card.className = 'diary-card' + (i === 0 ? ' active' : '');
    card.innerHTML = `
      <div class="diary-card-top">
        <div class="diary-card-image" style="background:${p.cardColor}">
          <img src="${p.image}" alt="${p.title} preview" class="modal-project-img" />
        </div>
        <div class="diary-card-body">
          <p class="diary-card-tag">${p.tag}</p>
          <h2 class="diary-card-title">${p.title}</h2>
          <div class="diary-card-note">${p.note}</div>
        </div>
      </div>
      <div class="diary-card-chips">${chipsHTML}</div>
      <div class="diary-card-footer">
        <div class="diary-card-links">${linksHTML}</div>
        <span class="diary-page-stamp">pg. ${String(i + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}</span>
      </div>
    `;
    diaryStage.appendChild(card);

    const dot = document.createElement('button');
    dot.className = 'diary-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToCard(i));
    diaryDots.appendChild(dot);
  });
}

function goToCard(idx) {
  const cards = diaryStage.querySelectorAll('.diary-card');
  const dots  = diaryDots.querySelectorAll('.diary-dot');
  const prev  = cards[currentCard];
  prev.classList.add('exiting');
  prev.classList.remove('active');
  setTimeout(() => prev.classList.remove('exiting'), 250);
  currentCard = idx;
  cards[currentCard].classList.add('active');
  dots.forEach((d, i) => d.classList.toggle('active', i === currentCard));
  diaryCurrent.textContent = currentCard + 1;
  diaryPrev.disabled = currentCard === 0;
  diaryNext.disabled = currentCard === projects.length - 1;
}

function openDiary() {
  if (!diaryStage.children.length) buildDiaryCards();
  currentCard = 0;
  const cards = diaryStage.querySelectorAll('.diary-card');
  const dots  = diaryDots.querySelectorAll('.diary-dot');
  cards.forEach((c, i) => { c.classList.toggle('active', i === 0); c.classList.remove('exiting'); });
  dots.forEach((d, i)  => d.classList.toggle('active', i === 0));
  diaryCurrent.textContent = 1;
  diaryPrev.disabled = true;
  diaryNext.disabled = projects.length === 1;
  diaryOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  diaryOpen = true;
  navProjects.classList.add('active');
}

function closeDiary() {
  diaryOverlay.classList.remove('open');
  document.body.style.overflow = '';
  diaryOpen = false;
  navProjects.classList.remove('active');
}

diaryPrev.addEventListener('click', () => { if (currentCard > 0) goToCard(currentCard - 1); });
diaryNext.addEventListener('click', () => { if (currentCard < projects.length - 1) goToCard(currentCard + 1); });
diaryCloseBtn.addEventListener('click', closeDiary);
diaryOverlay.addEventListener('click', e => { if (e.target === diaryOverlay) closeDiary(); });

navProjects.addEventListener('click', e => {
  e.preventDefault();
  diaryOpen ? closeDiary() : openDiary();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeDiary();
    if (helloPopup) { helloPopup.classList.remove('open'); navSayHello.classList.remove('open'); }
  }
  if (!diaryOpen) return;
  if (e.key === 'ArrowRight' && currentCard < projects.length - 1) goToCard(currentCard + 1);
  if (e.key === 'ArrowLeft'  && currentCard > 0) goToCard(currentCard - 1);
});
