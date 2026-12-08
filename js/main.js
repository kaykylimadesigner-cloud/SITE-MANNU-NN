/* =====================================================================
   CONFIG — edite apenas aqui para ir adicionando conteúdo real.
   Deixe '' ou [] onde ainda não houver dado: o site mostra placeholders.
   ===================================================================== */
const CONFIG = {
  // Imagens (caminhos relativos). Coloque os arquivos em assets/img/
  images: {
    heroBg: '',   // fundo do hero; vazio = usa a imagem já embutida
    hero:  '',   // vazio = usa a foto já embutida no HTML. Para trocar: 'assets/img/nova-foto.png'
    about: ['', '', ''],                  // 3 fotos da seção Sobre (Começo, Construção, Propósito). Vazio = usa as fotos embutidas
    next:  '',                            // foto do "Próximo desafio"
    timeline: ['', '', '', ''],           // uma por etapa da linha do tempo
  },

  contact: { email: '', whatsapp: '5521992979596' },   // whatsapp só dígitos com DDI: 5521999999999
  socials: { instagram: 'https://www.instagram.com/bjjmannu/', tiktok: 'https://www.tiktok.com/@bjjmannu', youtube: '', outras: '' },  // URLs completas
  formEndpoint: '',                       // ex.: Formspree/Getform/seu backend (POST JSON)

  // Indicadores (use número real; null = ainda não informado)
  stats: [
    { label: 'Títulos',      value: 60, prefix: '+' },
    { label: 'Pódios',       value: 60, prefix: '+' },
    { label: 'Medalhas',     value: 60, prefix: '+' },
    { label: 'Competições',  value: 60, prefix: '+' },
  ],

  // { name, year, place, category, medal: 'caminho.png' (opcional) }
  achievements: [
    { name: 'Campeonato Brasileiro de Jiu-Jitsu Crianças — Sem Kimono', year: '2026', place: 'Campeã', category: 'CBJJ · No-Gi', photo: 0 },
    { name: 'Campeonato Brasileiro ADCC Latin America', year: '2026', place: 'Campeã', category: 'ADCC', photo: 1 },
    { name: 'Sul-Americano Crianças IBJJF', year: '2026', place: 'Campeã', category: 'IBJJF', photo: 2 },
    { name: 'Abu Dhabi Grand Slam Prime — Rio de Janeiro', year: '2025', place: 'Campeã', category: 'AJP Tour', photo: 3 },
    { name: 'AJP Tour Barcelona — Double Gold Gi & No-Gi', year: '2026', place: 'Campeã · Double Gold', category: 'AJP Tour', photo: 4 },
  ],

  // { year, title, text, image }  — a linha do tempo mostra 4 etapas-modelo se vazio
  career: [],

  // { category: 'training|competitions|behind|moments', type: 'image|video', src, poster, caption, size: 's1..s5' }
  gallery: (window.GAL_DATA || []),

  // AGENDA: para adicionar uma competição, copie um bloco { ... } e troque os dados. A ordem por data é automática.
  //   date / endDate : 'AAAA-MM-DD' (endDate só se durar mais de um dia)
  //   image          : caminho ou data URI da arte (número = foto da galeria; '' = painel "Arte oficial em breve")
  //   featured       : true para o card em destaque
  events: [
    {
      name: 'Rio Summer International Open 2027', shortName: 'Rio Summer Open 2027',
      date: '2027-01-08', endDate: '2027-01-09',
      modality: 'Gi (com kimono)', extra: 'Também disputa No-Gi em 08/01',
      venue: 'Centro Esportivo Miécimo da Silva', city: 'Campo Grande, Rio de Janeiro — RJ',
      org: 'CBJJ / IBJJF', status: 'Inscrição confirmada', featured: true,
      image: 'assets/img/agenda/evento-1.webp', imageAlt: 'Arte oficial do Rio Summer International Open 2027',
    },
    {
      name: 'Campeonato Brasileiro Kids 2027', shortName: 'Brasileiro Kids 2027',
      date: '2027-02-25', endDate: '2027-02-28',
      modality: 'Gi (com kimono)',
      venue: 'Ginásio Poliesportivo José Corrêa', city: 'Barueri — São Paulo',
      org: 'CBJJ / IBJJF', status: 'Inscrição confirmada', tag: 'Próximo desafio',
      image: 'assets/img/agenda/evento-2.webp', imageAlt: 'Arte oficial do Campeonato Brasileiro de Jiu-Jitsu Crianças 2027',
    },
  ],

  // Patrocinadores atuais: { name, logo, url }
  sponsors: [
    { name: "Brutus Açaí", logo: "assets/img/patrocinadores/brutus-acai.jpg", bg: "#322457" },
    { name: "Ágape Pizzaria", logo: "assets/img/patrocinadores/agape-pizzaria.jpg", bg: "#2f3034" },
    { name: "Academia Fusion Fit", logo: "assets/img/patrocinadores/academia-fusion-fit.jpg", bg: "#060807" },
    { name: "Stahl's Combat", logo: "assets/img/patrocinadores/stahl-s-combat.jpg", bg: "#010101" },
    { name: "Patrocinador", logo: "assets/img/patrocinadores/patrocinador.png", bg: "#000000" }
  ],

};

/* ====================== helpers ====================== */
const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const el = (html) => { const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#yr').textContent = new Date().getFullYear();

/* ====================== hero photo ====================== */
(() => {
  const media = $('#heroMedia'), img = $('#heroPhoto');
  if (CONFIG.images.hero) img.src = CONFIG.images.hero;
  if (CONFIG.images.heroBg) $('#heroBg').src = CONFIG.images.heroBg;
  const miss = () => media.classList.add('missing');
  img.addEventListener('error', miss);
  if (img.complete && img.naturalWidth === 0) miss();
  if (reduceMotion) media.classList.remove('drift');
})();

/* ====================== slots (imagens substituíveis) ====================== */
function fillSlot(node, src, label) {
  node.querySelectorAll('.ph,img').forEach(n => n.remove());
  if (src) {
    const im = new Image(); im.loading = 'lazy'; im.decoding = 'async'; im.alt = label || ''; im.src = src;
    im.onerror = () => { im.remove(); addPh(); };
    node.prepend(im);
  } else addPh();
  function addPh() {
    node.prepend(el(`<div class="ph mono"><b>FOTO</b>${esc(label||'Imagem')}<small>assets/img/…</small></div>`));
  }
}
$$('[data-slot]').forEach(n => {
  const k = n.dataset.slot;
  fillSlot(n, CONFIG.images[k], n.dataset.label);
});

/* ====================== marquee ====================== */
(() => {
  const words = ['Disciplina','Performance','Resiliência','Identidade','Evolução constante','Representatividade','Mentalidade vencedora'];
  const row = words.map(w => `<span>${w}</span>`).join('');
  $('#marq').innerHTML = row + row;
})();

/* ====================== header / nav ====================== */
const hdr = $('.hdr');
addEventListener('scroll', () => hdr.classList.toggle('stuck', scrollY > 30), {passive:true});
const burger = $('#burger'), drawer = $('#drawer');
function toggleMenu(open) {
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', !open);
  document.documentElement.classList.toggle('menu-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
burger.addEventListener('click', () => toggleMenu(burger.getAttribute('aria-expanded') !== 'true'));
$$('a', drawer).forEach(a => a.addEventListener('click', () => toggleMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') { toggleMenu(false); closeLb(); } });
addEventListener('resize', () => { if (innerWidth > 960) toggleMenu(false); });

// seção ativa
(() => {
  const links = $$('a.l');
  const secs = ['inicio','sobre','conquistas','carreira','galeria','agenda','alcance','patrocinadores','contato'].map(id => document.getElementById(id));
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => io.observe(s));
})();

/* ====================== contatos & redes ====================== */
(() => {
  $$('[data-social]').forEach(a => {
    const url = CONFIG.socials[a.dataset.social];
    if (url) {
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      const f = a.querySelector('.fill'); if (f) { f.textContent = url.replace(/^https?:\/\/(www\.)?/, ''); f.classList.remove('fill'); }
    } else {
      a.setAttribute('aria-disabled', 'true'); a.title = 'Link a configurar';
      a.addEventListener('click', e => e.preventDefault());
    }
  });
})();

/* ====================== estatísticas ====================== */
(() => {
  const box = $('#stats');
  CONFIG.stats.forEach(s => {
    const has = s.value !== null && s.value !== undefined;
    box.append(el(`<div class="stat rv" role="listitem"><b data-count="${has ? s.value : 0}" data-prefix="${esc(s.prefix || '')}" ${has ? '' : 'data-empty'}>${has ? (s.prefix || '') + '0' : '00'}</b><span class="mono">${esc(s.label)}</span>${has ? '' : '<em>Dado a inserir</em>'}</div>`));
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const n = e.target, end = +n.dataset.count;
    if (n.hasAttribute('data-empty')) return;
    const pre = n.dataset.prefix || '';
    if (reduceMotion) { n.textContent = pre + end; return; }
    const t0 = performance.now(), dur = 1600;
    (function tick(t) { const p = Math.min((t - t0) / dur, 1); n.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
  }), { threshold: .6 });
  $$('[data-count]', box).forEach(n => io.observe(n));
})();

const ACH_PHOTOS = ["assets/img/conquistas/conquista-01.jpg", "assets/img/conquistas/conquista-02.jpg", "assets/img/conquistas/conquista-03.jpg", "assets/img/conquistas/conquista-04.jpg", "assets/img/conquistas/conquista-05.jpg"];

/* ====================== conquistas ====================== */
(() => {
  const grid = $('#achGrid');
  const list = CONFIG.achievements.length ? CONFIG.achievements : Array.from({length: 3}, () => null);
  if (list.length === 5) grid.classList.add('ach-5');
  list.forEach((a, i) => {
    const d = a || {};
    const ph = !a;
    const photo = typeof d.photo === 'number' ? (ACH_PHOTOS[d.photo] || '') : (d.photo || '');
    grid.append(el(`<article class="ach rv ${ph ? 'placeholder' : ''}">
      ${photo ? `<figure class="ach-photo"><img src="${photo}" alt="${esc(d.name || '')} — Mannú NN, campeã" width="760" height="1000" decoding="async" data-ph="${i}"></figure>` : ''}
      <div class="ach-top"><div class="medal">${d.medal ? `<img src="${esc(d.medal)}" alt="" loading="lazy">` : '★'}</div><span class="year">${esc(d.year || '[ANO]')}</span></div>
      <h3 class="display">${esc(d.name || '[Nome da competição]')}</h3>
      <dl><dt>Colocação</dt><dd>${esc(d.place || '[PREENCHER]')}</dd><dt>Circuito</dt><dd>${esc(d.category || '[PREENCHER]')}</dd></dl>
    </article>`));
  });
})();

/* ====================== carreira ====================== */
(() => {
  const tl = $('#timeline');
  const I = window.TL_IMGS || [];
  const stages = [
    { year: '2023', title: 'Início no Jiu-Jitsu', text: 'Primeiro contato com o tatame.',
      imgs: [{ i: 0, pos: '50% 50%', alt: 'Mannú criança, de kimono preto e faixa branca, nos primeiros passos no Jiu-Jitsu' }] },
    { year: '2024', title: 'Primeiras competições', text: 'Estreia nos campeonatos e os primeiros aprendizados.',
      imgs: [{ i: 1, pos: '50% 38%', alt: 'Mannú no lugar mais alto do pódio, com a medalha de ouro, em uma competição de Jiu-Jitsu' }] },
    { year: '2025', title: '220 Pro Team', sub: 'Equipe profissional fundada pelo atleta kids Daniel 220v', text: 'Tornou-se integrante da 220 Pro Team.',
      imgs: [{ i: 2, pos: '50% 40%', alt: 'Mannú de costas, com o kimono preto da 220 Pro Team (Projeto 220V)' }] },
    { year: '2026', title: 'Viagem para a Europa', sub: 'Viagem com a equipe para competições internacionais', text: '',
      imgs: [
        { i: 5, pos: '50% 42%', alt: 'Mannú no aeroporto, com passaporte e cartão de embarque, a caminho da Europa' },
        { i: 3, pos: '50% 62%', alt: 'Mannú e amigos de equipe em frente ao letreiro de boas-vindas em Barcelona' },
        { i: 4, pos: '50% 70%', alt: 'Mannú sentada diante da Sagrada Família, em Barcelona' }] },
    { year: '2026', title: 'Campeã double gold internacional', sub: 'AJP Tour Barcelona', text: '',
      imgs: [
        { i: 6, pos: '50% 36%', alt: 'Mannú sorrindo com duas medalhas de ouro do AJP Tour Barcelona' },
        { i: 7, pos: '50% 56%', alt: 'Mannú no pódio do AJP Tour Barcelona, no lugar mais alto' }] },
    { year: 'Em breve', title: 'ADCC Youth World Championship', sub: 'Objetivo principal', text: 'O próximo grande capítulo: o mundial juvenil de submission grappling.', adcc: true,
      imgs: [{ i: 8, pos: '50% 50%', alt: 'Pôster do ADCC 2026 Youth World Championship' }] },
  ];

  const mkCarousel = (c, idx) => {
    const n = c.imgs.length;
    const slides = c.imgs.map((m, k) => `<figure class="car-slide" ${k ? 'aria-hidden="true"' : ''}><img src="${I[m.i] || ''}" alt="${esc(m.alt)}" style="object-position:${m.pos}" decoding="async" draggable="false"></figure>`).join('');
    const ui = n > 1 ? `
      <button type="button" class="car-btn prev" aria-label="Foto anterior"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 2L4 8l6 6"/></svg></button>
      <button type="button" class="car-btn next" aria-label="Próxima foto"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2l6 6-6 6"/></svg></button>
      <span class="car-count mono" aria-hidden="true">01 / ${String(n).padStart(2, '0')}</span>
      <div class="car-dots" role="group" aria-label="Escolher foto">${c.imgs.map((_, k) => `<button type="button" class="${k ? '' : 'on'}" aria-label="Foto ${k + 1} de ${n}" ${k ? '' : 'aria-current="true"'}></button>`).join('')}</div>` : '';
    return el(`<div class="car ${n > 1 ? 'multi' : ''}" role="group" aria-roledescription="carrossel" aria-label="Fotos — ${esc(c.title)}">
      <div class="car-view"><div class="car-track">${slides}</div>${ui}</div></div>`);
  };

  const initCarousel = (root) => {
    const n = root.querySelectorAll('.car-slide').length;
    if (n < 2) return;
    const view = $('.car-view', root), track = $('.car-track', root), slides = [...root.querySelectorAll('.car-slide')];
    const dots = [...root.querySelectorAll('.car-dots button')], count = $('.car-count', root);
    let cur = 0, timer = null, stopped = false, visible = false, drag = null;
    const go = (i, user) => {
      cur = (i + n) % n;
      track.style.transform = `translate3d(${-cur * 100}%,0,0)`;
      slides.forEach((s, k) => s.setAttribute('aria-hidden', k === cur ? 'false' : 'true'));
      dots.forEach((d, k) => { d.classList.toggle('on', k === cur); k === cur ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'); });
      count.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
      if (user) stop();
    };
    const stop = () => { stopped = true; clearInterval(timer); timer = null; };
    const play = () => {
      if (stopped || timer || !visible || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
      timer = setInterval(() => go(cur + 1), 5200);
    };
    $('.prev', root).addEventListener('click', () => go(cur - 1, true));
    $('.next', root).addEventListener('click', () => go(cur + 1, true));
    dots.forEach((d, k) => d.addEventListener('click', () => go(k, true)));
    root.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, true); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, true); }
    });
    /* arrastar / deslizar (mouse, toque e caneta) sem bloquear a rolagem vertical */
    view.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      drag = { x: e.clientX, y: e.clientY, w: view.clientWidth, dx: 0, lock: null, id: e.pointerId };
    });
    view.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.lock && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) drag.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (drag.lock === 'x') {
        if (!drag.cap) { try { view.setPointerCapture(e.pointerId); } catch (_) {} drag.cap = true; track.classList.add('dragging'); stop(); }
        drag.dx = dx;
        const edge = (cur === 0 && dx > 0) || (cur === n - 1 && dx < 0) ? .35 : 1;
        track.style.transform = `translate3d(calc(${-cur * 100}% + ${dx * edge}px),0,0)`;
      } else if (drag.lock === 'y') drag = null;
    });
    const end = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const { dx, w, cap } = drag; drag = null; track.classList.remove('dragging');
      if (!cap) return;
      if (Math.abs(dx) > Math.max(40, w * .16)) go(dx < 0 ? Math.min(cur + 1, n - 1) : Math.max(cur - 1, 0), true);
      else go(cur, true);
    };
    view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
    view.addEventListener('dragstart', e => e.preventDefault());
    root.addEventListener('mouseenter', () => { clearInterval(timer); timer = null; });
    root.addEventListener('mouseleave', play);
    root.addEventListener('focusin', () => { clearInterval(timer); timer = null; });
    root.addEventListener('focusout', play);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? play() : (clearInterval(timer), timer = null); }, { threshold: .35 }).observe(root);
    }
    document.addEventListener('visibilitychange', () => { document.hidden ? (clearInterval(timer), timer = null) : play(); });
    go(0);
  };

  (CONFIG.career.length ? CONFIG.career : stages).forEach((c, i) => {
    const node = el(`<article class="tl rv ${c.adcc ? 'adcc' : ''}">
      <div class="txt">
        ${c.adcc ? '<span class="adcc-badge mono"><i></i>Em breve</span>' : ''}
        <div class="yr"><small class="mono">Etapa ${String(i + 1).padStart(2, '0')}</small>${c.adcc ? '' : esc(c.year)}</div>
        <h3 class="display h3">${esc(c.title)}</h3>
        ${c.sub ? `<p class="sub mono">${esc(c.sub)}</p>` : ''}
        ${c.text ? `<p>${esc(c.text)}</p>` : ''}
      </div>
      <div class="tl-media"></div></article>`);
    const car = mkCarousel(c, i);
    $('.tl-media', node).append(car);
    tl.append(node);
    initCarousel(car);
  });
})();

/* ====================== galeria + lightbox ====================== */
const gal = $('#gallery');
let items = [], visible = [], cur = 0;
(() => {
  const sizes = ['s1','s2','s3','s4','s5','s1','s3','s2'];
  const cats = ['training','competitions','behind','moments','training','moments','competitions','behind'];
  const data = CONFIG.gallery.length ? CONFIG.gallery : sizes.map((s,i) => ({ category: cats[i], type: 'image', src: '', caption: 'Espaço reservado ' + String(i+1).padStart(2,'0'), size: s }));
  items = data;
  const names = { training:'Treinos', competitions:'Competições', behind:'Bastidores', moments:'Momentos' };
  data.forEach((g, i) => {
    const b = el(`<button class="g ${g.size || 's1'}" data-cat="${esc(g.category)}" data-i="${i}" aria-label="Abrir ${esc(g.caption || 'item')}">
      <figure class="slot"></figure>
      ${g.type === 'video' ? '<span class="play"><svg viewBox="0 0 10 12"><path d="M0 0l10 6-10 6z"/></svg></span>' : ''}
      <span class="cap mono"><span>${esc(g.caption || '')}</span><b>${names[g.category] || ''}</b></span></button>`);
    gal.append(b);
    fillSlot($('.slot', b), g.type === 'video' ? g.poster : g.src, g.caption || 'Galeria');
    if (g.pos) { const im = $('.slot img', b); if (im) im.style.objectPosition = g.pos; }
    b.addEventListener('click', () => openLb(i));
  });
  visible = items.map((_, i) => i);
})();
$$('.chip').forEach(c => c.addEventListener('click', () => {
  $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
  const f = c.dataset.f;
  visible = [];
  $$('.g').forEach(g => { const show = f === 'all' || g.dataset.cat === f; g.hidden = !show; if (show) visible.push(+g.dataset.i); });
}));
const lb = $('#lb'), lbBody = $('#lbBody'); let lastFocus;
function renderLb() {
  const g = items[cur]; lbBody.innerHTML = '';
  if (g.type === 'video' && g.src) lbBody.append(el(`<video src="${esc(g.src)}" ${g.poster ? `poster="${esc(g.poster)}"` : ''} controls playsinline></video>`));
  else if (g.src) lbBody.append(el(`<img src="${esc(g.src)}" alt="${esc(g.caption || '')}">`));
  else lbBody.append(el(`<div class="ph mono">Espaço reservado para foto/vídeo<br>${esc(g.caption || '')}</div>`));
  if (g.caption) lbBody.append(el(`<p class="mono" style="color:var(--muted)">${esc(g.caption)}</p>`));
}
function openLb(i) { lastFocus = document.activeElement; cur = i; renderLb(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('#lbX').focus(); }
function closeLb() { if (!lb.classList.contains('open')) return; lb.classList.remove('open'); document.body.style.overflow = ''; lbBody.innerHTML = ''; lastFocus && lastFocus.focus(); }
function step(d) { const p = visible.indexOf(cur); cur = visible[(p + d + visible.length) % visible.length]; renderLb(); }
/* deslizar para os lados troca de foto no celular */
(() => { let x0 = null, y0 = 0;
  lb.addEventListener('touchstart', e => { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 === null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4 && visible.length > 1) step(dx < 0 ? 1 : -1); }, { passive: true });
})();
$('#lbX').onclick = closeLb; $('#lbP').onclick = () => step(-1); $('#lbN').onclick = () => step(1);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });

/* ====================== agenda ====================== */
/* Os cards são gerados a partir de CONFIG.events, em ordem de data. */
(() => {
  const list = $('#agList');
  const day = d => d.slice(8, 10);
  const month = d => ['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'][+d.slice(5, 7) - 1];
  const long = d => new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  const n = new Date(), today = [n.getFullYear(), n.getMonth() + 1, n.getDate()].map(v => String(v).padStart(2, '0')).join('-');
  [...CONFIG.events].sort((a, b) => a.date.localeCompare(b.date)).forEach((e, i) => {
    const end = e.endDate || e.date, done = end < today;
    const sep = end === e.date ? '' : (+day(end) - +day(e.date) === 1 ? ' e ' : ' a ');
    const days = sep ? `${day(e.date)}<i>${sep.trim()}</i>${day(end)}` : day(e.date);
    const src = typeof e.image === 'number' ? (window.GAL_DATA || [])[e.image]?.src : e.image;
    const media = src
      ? `<img src="${esc(src)}" alt="${esc(e.imageAlt || e.name)}" loading="lazy" decoding="async">`
      : `<div class="ag-wait" aria-hidden="true"><b>${esc(e.shortName || e.name)}</b><span class="mono">Arte oficial em breve</span></div>`;
    list.append(el(`<li class="ag-item rv${e.featured ? ' featured' : ''}${done ? ' done' : ''}">
      <article class="ag-card" aria-labelledby="ag-t${i}">
        <span class="ag-halo" aria-hidden="true"></span>
        <header class="ag-head"><span class="mono ag-num">Evento ${String(i + 1).padStart(2, '0')}${e.tag && !done ? ' · ' + esc(e.tag) : ''}</span><h3 class="display" id="ag-t${i}">${esc(e.name)}</h3></header>
        <p class="ag-date"><span class="sr">${long(e.date)}${sep ? sep + long(end) : ''}</span><b aria-hidden="true">${days}</b><span class="mono" aria-hidden="true">${month(e.date)} ${e.date.slice(0, 4)}</span></p>
        <figure class="ag-media">${media}${src && e.imageNote ? `<figcaption class="mono">${esc(e.imageNote)}</figcaption>` : ''}</figure>
        <dl class="ag-info">
          <div class="wide"><dt>Local</dt><dd><strong>${esc(e.city)}</strong>${esc(e.venue)}</dd></div>
          <div><dt>Modalidade</dt><dd>${esc(e.modality)}${e.extra ? `<small>${esc(e.extra)}</small>` : ''}</dd></div>
          <div><dt>Organização</dt><dd>${esc(e.org)}</dd></div>
        </dl>
        <p class="ag-status mono"><span class="ag-ping" aria-hidden="true"></span>${done ? 'Evento realizado' : esc(e.status)}</p>
      </article></li>`));
  });
  if (!list.children.length) list.replaceWith(el('<p class="lead" style="margin-top:48px">A agenda de competições será atualizada em breve.</p>'));
})();

/* ====================== patrocinadores & alcance ====================== */
(() => {
  const box = $('#logos');
  const s = CONFIG.sponsors;
  const n = Math.max(5, s.length);
  for (let i = 0; i < n; i++) {
    const x = s[i];
    box.append(el(x ? `<div${x.logo ? ` class="brand" style="--lg:${esc(x.bg || '#000')}"` : ''}>${x.logo ? `<img src="${esc(x.logo)}" alt="${esc(x.name)}" loading="lazy">` : esc(x.name)}</div>` : `<div>Logo ${String(i+1).padStart(2,'0')}<br>a inserir</div>`));
  }
})();

/* ====================== formulário ====================== */
/* E-mail: preencha CONFIG.contact.email (usa o FormSubmit, que pede uma confirmação no primeiro envio)
   ou CONFIG.formEndpoint (outro serviço). Sem nenhum dos dois, a mensagem segue pelo WhatsApp. */
(() => {
  const form = $('#form'), st = $('#status'), btn = $('#send');
  const { email, whatsapp } = CONFIG.contact;
  const endpoint = CONFIG.formEndpoint || (email ? 'https://formsubmit.co/ajax/' + email : '');
  $('#ctNote').hidden = !!endpoint;
  const fields = $$('[required]', form);
  const check = f => {
    const v = f.value.trim();
    const text = !v ? 'Preencha este campo.' : (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Digite um e-mail válido.' : '');
    f.setAttribute('aria-invalid', !!text); document.getElementById(f.getAttribute('aria-describedby')).textContent = text;
    return !text;
  };
  fields.forEach(f => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); }));
  const say = (type, text) => { st.className = 'status ' + type; st.textContent = text; };

  form.addEventListener('submit', async e => {
    e.preventDefault(); say('', '');
    if (form.website.value) return;                       // honeypot
    const bad = fields.filter(f => !check(f));
    if (bad.length) { bad[0].focus(); say('err', 'Revise os campos destacados.'); return; }
    const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()])); delete d.website;

    if (!endpoint) {
      const text = `Olá! Tenho interesse em conversar sobre uma possível parceria com a Mannú.\n\nNome: ${d.nome}${d.empresa ? '\nEmpresa/marca: ' + d.empresa : ''}\nE-mail: ${d.email}\n\n${d.mensagem}`;
      const url = 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');
      say('info', 'Falta um passo: toque em enviar no WhatsApp. Se ele não abriu, ');
      const a = el('<a target="_blank" rel="noopener noreferrer"><u>abra por aqui</u></a>'); a.href = url; st.append(a, '.');
      return;
    }
    btn.disabled = true; btn.textContent = 'Enviando…'; say('info', 'Enviando sua mensagem…');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...d, _subject: 'Proposta de parceria pelo site — ' + (d.empresa || d.nome) }) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || String(out.success) === 'false') throw new Error(res.status);
      form.reset(); say('ok', 'Mensagem enviada com sucesso. Obrigado pelo interesse!');
    } catch (err) {
      say('err', 'Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.');
    } finally { btn.disabled = false; btn.textContent = 'Enviar mensagem →'; }
  });
})();

/* ====================== sobre: fotos trocam conforme a rolagem ====================== */
const ABOUT_EMBED = ["assets/img/sobre/sobre-01.jpg", "assets/img/sobre/sobre-02.jpg", "assets/img/sobre/sobre-03.jpg"];
(() => {
  const cfg = Array.isArray(CONFIG.images.about) ? CONFIG.images.about : [];
  /* cada foto embutida vira um único blob: as versões desktop e mobile reaproveitam o mesmo arquivo em memória */
  const aboutSrc = [0, 1, 2].map(i => cfg[i] || (ABOUT_EMBED[i] || ''));
  $$('[data-about-img]').forEach(im => { const s = aboutSrc[+im.dataset.aboutImg]; if (s) im.src = s; });
  const chaps = $$('.chap'), pics = $$('.stack .pic'), ticks = $$('.prog i'), tag = $('#aboutTag'), flash = $('.stack .flash'), stack = $('#aboutStack');
  if (!chaps.length || !stack) return;
  const labels = ['01 — O Começo', '02 — A Construção', '03 — O Propósito'];
  let cur = 0, z = 1, started = false, ticking = false;
  const setActive = (i, animate) => {
    if (i === cur && started) return;
    cur = i;
    chaps.forEach((c, k) => c.classList.toggle('active', k === i));
    ticks.forEach((t, k) => t.classList.toggle('on', k <= i));
    tag.textContent = labels[i];
    const p = pics[i]; p.style.zIndex = ++z;
    if (!animate || reduceMotion) { p.classList.add('on'); return; }
    p.classList.remove('on'); void p.offsetWidth; p.classList.add('on');
    flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
  };
  const update = () => {
    ticking = false;
    if (stack.offsetParent === null) return; /* mobile/tablet: a pilha de fotos está oculta, não gasta processamento */
    const line = innerHeight * 0.5; let idx = 0;
    chaps.forEach((c, k) => { if (c.getBoundingClientRect().top <= line) idx = k; });
    if (!started) {
      if (stack.getBoundingClientRect().top < innerHeight * 0.85 && stack.offsetParent !== null) { started = true; cur = -1; pics.forEach((p, k) => { if (k < idx) p.classList.add('on'); }); setActive(idx, true); }
      else { chaps.forEach((c, k) => c.classList.toggle('active', k === 0)); }
      return;
    }
    setActive(idx, true);
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); addEventListener('load', req);
  setInterval(update, 900);
  update();
})();

/* ====================== alcance: carrossel de prints ====================== */
(() => {
  const track = $('#mkTrack'); if (!track) return;
  const slides = $$('.mk-slide', track), prev = $('#mkPrev'), next = $('#mkNext'), status = $('#mkStatus');
  const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const update = () => {
    const per = Math.max(1, Math.round(track.clientWidth / step()));
    const first = Math.round(track.scrollLeft / step());
    const last = Math.min(slides.length, first + per);
    status.textContent = (per > 1 ? `${first + 1}–${last}` : `${first + 1}`) + ` de ${slides.length}`;
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
  };
  const go = d => track.scrollBy({ left: d * step(), behavior: reduceMotion ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(e.key === 'ArrowLeft' ? -1 : 1); } });
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  addEventListener('resize', update);
  update();

  const zoom = $('#mkZoom'), big = $('img', zoom);
  $$('.mk-shot', track).forEach(b => b.addEventListener('click', () => {
    const im = $('img', b); big.src = im.src; big.alt = im.alt; zoom.showModal(); zoom.scrollTop = 0;
  }));
  $('button', zoom).addEventListener('click', () => zoom.close());
  zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
})();

/* ====================== reveal ====================== */
/* Não depende de IntersectionObserver: verifica a posição ao rolar, ao redimensionar e a cada 800 ms (rede de segurança). */
(() => {
  const nodes = $$('.rv');
  if (reduceMotion || !nodes.length) { nodes.forEach(n => n.classList.add('in')); return; }
  document.documentElement.classList.add('rv-on');
  let pending = nodes.slice(), ticking = false, timer;
  const check = () => {
    ticking = false;
    const limit = innerHeight * 0.94;
    pending = pending.filter(n => { if (n.getBoundingClientRect().top < limit) { n.classList.add('in'); return false; } return true; });
    if (!pending.length) { clearInterval(timer); ['scroll','resize','load','hashchange'].forEach(ev => removeEventListener(ev, req)); }
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(check); } };
  ['scroll','resize','load','hashchange'].forEach(ev => addEventListener(ev, req, { passive: true }));
  timer = setInterval(check, 800);
  check();
})();
