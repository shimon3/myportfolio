// =========================================================
// Assemblage de la page par des « agents » (branche design-affiche)
// Chaque agent est un petit processus d'admin système (pwsh, dns, gpo…)
// qui vient tracer le gabarit d'un bloc avant de le mettre en ligne.
// =========================================================
(function () {
  const root = document.documentElement;
  if (!root.classList.contains('asm-on')) return;
  window.__asmBooted = true;

  const SELECTOR = [
    '.logo', '.nav-menu > li', '.controls-wrapper',
    '.hero-poster-word', '.eyebrow', '.hero-name', '.hero h1', '.hero-role', '.hero-bio',
    '.hero-actions > *', '.hero-highlights > li', '.hero-ring', '.hero-photo', '.terminal-card', '.hero-sticker',
    '.hero-bench-title', '.bench-item', '.section-word',
    '.section-kicker', '.section-title', '.section-intro', '.lead', '.about-grid p:not(.lead)', '.value-card', '.stat',
    '.timeline-card', '.skill-card', '.project-filters', '.project-card', '.contact-copy', '.contact-links > a',
    '.contact-form > label', '.contact-form > .btn', '.footer-inner > *'
  ].join(',');

  const AGENTS = [
    { n: 'pwsh', g: '>_', c: '#ffb547' }, { n: 'dns', g: '@', c: '#9b8cff' },
    { n: 'gpo', g: '§', c: '#ff6b4a' }, { n: 'vpn', g: '⇄', c: '#4cc9f0' },
    { n: 'm365', g: '◆', c: '#ff7ac6' }, { n: 'backup', g: '↻', c: '#ffe066' },
    { n: 'ad', g: '#', c: '#f4a261' }, { n: 'fw', g: '▲', c: '#c77dff' },
    { n: 'bash', g: '$', c: '#ffb547' }, { n: 'dhcp', g: '%', c: '#4cc9f0' },
    { n: 'intune', g: '●', c: '#ff7ac6' }, { n: 'veeam', g: '▣', c: '#ffe066' }
  ];

  const T = {
    fr: { press: 'Appuyez sur <kbd>Espace</kbd> ou touchez l’écran — {n} agents déploient cette page',
          agents: 'agents', layers: 'couches', ready: 'Prêt', build: 'Déploiement', tour: 'Visite', pause: 'En pause', done: 'En ligne ✓',
          skip: 'Tout afficher', replay: 'Rejouer', touch: 'Touchez l’écran — {n} agents déploient cette page' },
    en: { press: 'Press <kbd>Space</kbd> or tap — {n} agents will deploy this page',
          agents: 'agents', layers: 'layers', ready: 'Ready', build: 'Deploying', tour: 'Touring', pause: 'Paused', done: 'Online ✓',
          skip: 'Show all', replay: 'Replay', touch: 'Tap the screen — {n} agents will deploy this page' },
    he: { press: 'לחצו <kbd>רווח</kbd> או געו במסך — {n} סוכנים יבנו את הדף',
          agents: 'סוכנים', layers: 'שכבות', ready: 'מוכן', build: 'בפריסה', tour: 'סיור', pause: 'מושהה', done: 'באוויר ✓',
          skip: 'הצג הכל', replay: 'הפעל שוב', touch: 'געו במסך — {n} סוכנים יבנו את הדף' }
  };
  const tr = k => (T[root.lang] || T.fr)[k];

  const mobile = window.matchMedia('(max-width: 700px)').matches;
  const agentCount = mobile ? 8 : 12;
  const crew = AGENTS.slice(0, agentCount);

  // ---------- Calques ----------
  const layer = document.createElement('div');
  layer.id = 'asm-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);
  const sizeLayer = () => { layer.style.height = document.documentElement.scrollHeight + 'px'; };
  sizeLayer();
  window.addEventListener('resize', sizeLayer);

  const items = Array.from(document.querySelectorAll(SELECTOR));
  const total = items.length;
  let doneCount = 0;
  const pending = new Set(items);
  const queue = [];           // éléments prêts à être construits (visibles)
  const queuedAt = new Map();

  let state = 'ready';        // ready | build | pause | done
  let speed = 1;
  let auto = true;            // défilement automatique vers le bas
  let touring = false;
  let settledSince = 0;
  let userHoldUntil = 0;      // pause du défilement auto après une action de l'utilisateur

  // ---------- Agents ----------
  const makeAgent = (a, parent, withTag) => {
    const el = document.createElement('div');
    el.className = 'asm-agent';
    el.style.setProperty('--c', a.c);
    el.innerHTML = `<span class="asm-node">${a.g}</span>${withTag ? `<span class="asm-tag">${a.n}</span>` : ''}`;
    parent.appendChild(el);
    return el;
  };
  const agents = crew.map((a, i) => ({
    el: makeAgent(a, layer, i % 2 === 0 || !mobile), busy: false, x: 0, y: 0
  }));
  const place = (ag, x, y, dur) => {
    ag.x = x; ag.y = y;
    ag.el.style.setProperty('--t', dur + 'ms');
    ag.el.style.transform = `translate(${x}px, ${y}px)`;
  };
  // Position de départ : autour du centre de l'écran
  agents.forEach((ag, i) => {
    const a = (i / agents.length) * Math.PI * 2;
    place(ag, innerWidth / 2 + Math.cos(a) * 140 - 10, scrollY + innerHeight / 2 + Math.sin(a) * 120, 0);
    ag.el.classList.add('gone');
  });

  // ---------- Révélation ----------
  const reveal = el => {
    if (!pending.has(el)) return;
    pending.delete(el);
    el.classList.add('asm-done');
    doneCount++;
    render();
    if (doneCount >= total) finish();
  };

  const wait = ms => new Promise(r => setTimeout(r, ms / speed));

  const work = async (ag, el) => {
    ag.busy = true;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) { reveal(el); ag.busy = false; return; }
    // En hébreu (RTL), les blocs commencent à droite : l'agent s'accroche au coin haut-droit
    const rtl = root.dir === 'rtl';
    const x = (rtl ? r.right - 22 : r.left) + scrollX, y = r.top + scrollY;
    const travel = Math.min(650, 180 + Math.hypot(x - ag.x, y - ag.y) * 0.35) / speed;
    ag.el.classList.remove('gone');
    place(ag, x - 6, y - 6, travel);
    await wait(travel * speed);
    ag.el.classList.add('busy');

    const box = document.createElement('div');
    box.className = 'asm-box';
    box.style.cssText = `left:${r.left + scrollX}px;top:${y}px;width:${r.width}px;height:${r.height}px;border-color:${ag.el.style.getPropertyValue('--c')}`;
    box.innerHTML = `<i></i><b>${Math.round(r.width)} × ${Math.round(r.height)}</b>`;
    layer.appendChild(box);
    // L'agent parcourt le gabarit en diagonale
    place(ag, rtl ? r.left + scrollX + 4 : x + r.width - 10, y + r.height - 10, 260 / speed);
    await wait(290);

    reveal(el);
    ag.el.classList.remove('busy');
    box.classList.add('out');
    setTimeout(() => box.remove(), 400);
    ag.busy = false;
  };

  // ---------- Ordonnanceur ----------
  const dispatch = () => {
    if (state !== 'build') return;
    // Un bloc qui attend trop longtemps s'affiche tout seul (on ne laisse jamais de trou)
    const now = performance.now();
    for (let i = queue.length - 1; i >= 0; i--) {
      if (now - queuedAt.get(queue[i]) > 2600) { reveal(queue[i]); queue.splice(i, 1); }
    }
    for (const ag of agents) {
      if (ag.busy) continue;
      const el = queue.shift();
      if (!el) break;
      if (!pending.has(el)) continue;
      work(ag, el);
    }
    // Défilement automatique : quand l'écran courant est construit, on descend
    tour(now);
    // Agents libres : flânent dans l'écran
    if (!queue.length) {
      agents.forEach(ag => {
        if (ag.busy || Math.random() > 0.04) return;
        place(ag, Math.random() * (innerWidth - 80) + 20, scrollY + Math.random() * (innerHeight - 160) + 60, 1400);
      });
    }
  };
  // Même zone que l'IntersectionObserver (haut de l'écran → 88 % de la hauteur),
  // sinon le défilement attend un bloc qu'aucun agent ne viendra jamais chercher.
  const seenAt = new Map();
  const pendingInView = () => {
    const now = performance.now();
    let any = false;
    for (const el of Array.from(pending)) {
      const r = el.getBoundingClientRect();
      if (r.width < 2 && r.height < 2) { reveal(el); continue; }
      if (r.bottom > 0 && r.top < innerHeight * 0.88 - 4) {
        // Filet de sécurité : un bloc visible depuis trop longtemps s'affiche directement
        if (!seenAt.has(el)) seenAt.set(el, now);
        else if (now - seenAt.get(el) > 3000 / speed) { reveal(el); continue; }
        any = true;
      }
    }
    return any;
  };
  function tour(now) {
    const busy = agents.some(a => a.busy);
    const wasTouring = touring;
    touring = false;
    if (!auto || now < userHoldUntil || busy || queue.length || pendingInView()) { settledSince = 0; if (wasTouring) render(); return; }
    if (!settledSince) { settledSince = now; return; }
    if (now - settledSince < 650 / speed) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (scrollY >= max - 4) {
      // Bas de page : les derniers blocs (pied de page) sont confiés aux agents, le reste s'affiche
      Array.from(pending).forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0 && !queue.includes(el)) { queue.push(el); queuedAt.set(el, now); }
        else if (!queue.includes(el)) reveal(el);
      });
      return;
    }
    settledSince = 0;
    touring = true;
    window.scrollTo({ top: Math.min(max, scrollY + innerHeight * 0.7), behavior: 'smooth' });
    render();
  }
  setInterval(dispatch, 60);

  // L'utilisateur fait défiler lui-même : on lui laisse la main quelques secondes
  const hold = () => { userHoldUntil = performance.now() + 4000; };
  ['wheel', 'touchstart'].forEach(ev => window.addEventListener(ev, hold, { passive: true }));
  window.addEventListener('keydown', e => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) hold(); });

  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    io.unobserve(el);
    if (!pending.has(el)) return;
    queue.push(el);
    queuedAt.set(el, performance.now());
  }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });

  // Les blocs masqués par un filtre ou de taille nulle sont validés directement
  const observeAll = () => items.forEach(el => {
    if (!pending.has(el)) return;
    // Menu mobile replié : ses liens s'affichent directement
    const burger = document.getElementById('mobile-menu');
    if (el.closest('.nav-menu') && burger && getComputedStyle(burger).display !== 'none') { reveal(el); return; }
    const r = el.getBoundingClientRect();
    if (r.width < 2 && r.height < 2) { reveal(el); return; }
    io.observe(el);
  });

  // ---------- Barre de contrôle ----------
  const bar = document.createElement('div');
  bar.id = 'asm-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Animation');
  bar.innerHTML = `
    <span class="dots">${crew.slice(0, 5).map(a => `<i style="background:${a.c}"></i>`).join('')}</span>
    <span class="count"><span data-k="agents"></span> · <span data-k="layers"></span></span>
    <span class="track"><b></b></span>
    <span class="status" aria-live="polite"></span>
    <button type="button" class="main" data-act="play" aria-label="Play / pause">▶</button>
    <button type="button" data-act="auto" aria-pressed="true">Auto</button>
    <button type="button" data-act="speed" aria-label="Vitesse">1x</button>
    <button type="button" data-act="skip"></button>
    <button type="button" data-act="replay" aria-label="Rejouer">↻</button>`;
  document.body.appendChild(bar);
  const $ = s => bar.querySelector(s);

  function render() {
    $('[data-k="agents"]').textContent = `${agentCount} ${tr('agents')}`;
    $('[data-k="layers"]').textContent = `${doneCount} / ${total} ${tr('layers')}`;
    $('.track b').style.width = (doneCount / total * 100) + '%';
    $('.status').textContent = tr(state === 'build' && touring ? 'tour' : state);
    $('[data-act="auto"]').classList.toggle('on', auto);
    $('[data-act="auto"]').setAttribute('aria-pressed', String(auto));
    $('[data-act="play"]').textContent = state === 'build' ? '❚❚' : '▶';
    $('[data-act="speed"]').textContent = speed + 'x';
    $('[data-act="skip"]').textContent = mobile ? '⏭' : tr('skip');
    $('[data-act="skip"]').setAttribute('aria-label', tr('skip'));
    $('[data-act="replay"]').setAttribute('title', tr('replay'));
    const txt = document.querySelector('.asm-intro-text');
    if (txt) txt.innerHTML = tr(mobile ? 'touch' : 'press').replace('{n}', agentCount);
  }

  // ---------- Intro ----------
  const intro = document.createElement('div');
  intro.id = 'asm-intro';
  intro.innerHTML = `<div class="asm-intro-inner"><div class="asm-orbit"></div><div class="asm-logo">SB</div><p class="asm-intro-text"></p></div>`;
  document.body.appendChild(intro);
  const orbit = intro.querySelector('.asm-orbit');
  crew.forEach((a, i) => {
    const el = makeAgent(a, orbit, i % 2 === 0);
    const ang = (i / crew.length) * Math.PI * 2;
    const rad = 95 + (i % 3) * 22;
    el.style.left = `calc(50% + ${Math.cos(ang) * rad}px)`;
    el.style.top = `calc(45% + ${Math.sin(ang) * rad}px)`;
    el.style.transform = 'none';
  });
  document.body.style.overflow = 'hidden';

  const start = () => {
    if (state !== 'ready') return;
    intro.classList.add('out');
    document.body.style.overflow = '';
    setTimeout(() => intro.remove(), 600);
    state = 'build';
    sizeLayer();
    observeAll();
    render();
  };
  intro.addEventListener('click', start);
  const autoTimer = setTimeout(start, 2800);

  // ---------- Fin / commandes ----------
  function finish() {
    state = 'done';
    render();
    agents.forEach((ag, i) => setTimeout(() => {
      place(ag, innerWidth / 2, scrollY + innerHeight + 60, 900);
      ag.el.classList.add('gone');
    }, i * 60));
    setTimeout(() => { if (state === 'done') bar.classList.add('mini'); }, 2200);
  }

  const skipAll = () => {
    clearTimeout(autoTimer);
    if (state === 'ready') start();
    queue.length = 0;
    Array.from(pending).forEach(reveal);
  };

  const replay = () => {
    clearTimeout(autoTimer);
    io.disconnect();
    queue.length = 0;
    items.forEach(el => { el.classList.remove('asm-done'); pending.add(el); });
    seenAt.clear();
    layer.querySelectorAll('.asm-box').forEach(b => b.remove());
    doneCount = 0;
    bar.classList.remove('mini');
    window.scrollTo({ top: 0, behavior: 'auto' });
    state = 'build';
    agents.forEach(ag => { ag.busy = false; ag.el.classList.remove('gone'); });
    setTimeout(observeAll, 80);
    render();
  };

  bar.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'play') {
      if (state === 'ready') start();
      else if (state === 'build') state = 'pause';
      else if (state === 'pause') state = 'build';
      else if (state === 'done') replay();
    } else if (act === 'auto') {
      auto = !auto; userHoldUntil = 0;
    } else if (act === 'speed') {
      speed = speed === 1 ? 2 : speed === 2 ? 4 : 1;
    } else if (act === 'skip') skipAll();
    else if (act === 'replay') replay();
    render();
  });

  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select, button, a, [contenteditable]')) return;
    if (e.code === 'Space') {
      e.preventDefault();
      if (state === 'ready') start();
      else if (state === 'build') state = 'pause';
      else if (state === 'pause') state = 'build';
      render();
    } else if (e.key === 'r' || e.key === 'R') replay();
    else if (e.key === 'Escape') skipAll();
  });

  // Changement de langue : mettre à jour les libellés
  // Les textes changent de longueur : on recalcule la hauteur du calque
  document.addEventListener('click', e => { if (e.target.closest('.lang-btn')) setTimeout(() => { sizeLayer(); render(); }, 50); });

  render();
})();
