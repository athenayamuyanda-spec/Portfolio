const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== 01 — Rideau de chargement (page d’accueil, une fois par visite) =====
const rideau = document.getElementById('rideau');
if (rideau && !sessionStorage.getItem('rideauVu') && !reduit) {
  const barre = document.getElementById('barre');
  const pourcent = document.getElementById('pourcent');
  const astuce = document.getElementById('astuce');
  const messages = [
    'Tissage des toiles en cours…',
    'Calibrage du Spider-Sense…',
    'Ouverture des portails du multivers…',
    'Réticulation des plumbobs…'
  ];
  const DUREE = 2600;   // durée de remplissage de la barre (ms)
  let debut = null, dernierMessage = -1;

  function ouvrir() {
    rideau.classList.add('ouvert');
    sessionStorage.setItem('rideauVu', '1');
    setTimeout(() => rideau.remove(), 1500);
  }

  function tick(t) {
    if (debut === null) debut = t;
    const p = Math.min((t - debut) / DUREE, 1);
    const n = Math.round(p * 100);
    barre.style.width = n + '%';
    const i = Math.min(Math.floor(p * messages.length), messages.length - 1);
    if (i !== dernierMessage) {
      dernierMessage = i;
      astuce.firstChild.textContent = messages[i] + ' ';
    }
    pourcent.textContent = n;
    if (p < 1) requestAnimationFrame(tick);
    else {
      rideau.classList.add('glitch');          // petit glitch cyan/rose à 100 %
      setTimeout(ouvrir, 900);
    }
  }
  requestAnimationFrame(tick);
  setTimeout(ouvrir, 8000);                     // sécurité
} else if (rideau) {
  rideau.remove();
}

// ===== Projets : filtres =====
const filtres = document.querySelectorAll('.filtre');
const projets = document.querySelectorAll('.projet');
filtres.forEach((bouton) => {
  const cat = bouton.dataset.filtre;
  const total = cat === 'tout' ? projets.length
    : [...projets].filter((p) => p.dataset.cat === cat).length;
  bouton.querySelector('.compteur').textContent = total;

  bouton.addEventListener('click', () => {
    filtres.forEach((b) => b.setAttribute('aria-pressed', b === bouton));
    projets.forEach((p) => { p.hidden = cat !== 'tout' && p.dataset.cat !== cat; });
  });
});

// ===== À propos : jauges de compétences =====
document.querySelectorAll('.segments').forEach((jauge) => {
  const niveau = Number(jauge.dataset.niveau) || 0;
  jauge.setAttribute('role', 'img');
  jauge.setAttribute('aria-label', `Niveau ${niveau} sur 10`);
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('span');
    if (i < niveau) s.className = 'plein';
    jauge.append(s);
  }
});

// Onglets Pro / Perso
const onglets = document.querySelectorAll('.onglet');
function montrerOnglet(type) {
  onglets.forEach((o) => o.setAttribute('aria-pressed', o.dataset.onglet === type));
  document.querySelectorAll('.jauge').forEach((j) => { j.hidden = j.dataset.type !== type; });
}
onglets.forEach((o) => o.addEventListener('click', () => montrerOnglet(o.dataset.onglet)));
if (onglets.length) montrerOnglet('pro');
