// Portfólio de Miguel Amaral. JavaScript puro, sem dependência.
// Os dados (projetos, ferramentas, certificados) ficam em dados.js.

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dois = (n) => String(n).padStart(2, '0');

// ---------- Ferramentas ----------
(function montarFerramentas() {
  let n = 0;
  const icone = (ref, nome) => {
    const [fonte, id] = ref.split(':');
    if (fonte === 'svg') return `<svg viewBox="0 0 48 48" role="img" aria-label="${esc(nome)}">${ICONES[id]}</svg>`;
    const src = fonte === 'dv' ? `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${id}.svg` : `https://cdn.simpleicons.org/${id}`;
    return `<img src="${src}" alt="${esc(nome)}" width="44" height="44" loading="lazy">`;
  };
  $('#tools').innerHTML = FERRAMENTAS.flatMap(([cat, itens]) => itens.map(([ref, nome], i) => {
    n += 1;
    return `<div class="tool">${i === 0 ? `<span class="tool__cat">${esc(cat)}</span>` : ''}<span class="tool__n">${dois(n)}</span><span class="tool__g">${icone(ref, nome)}</span><span class="tool__name">${esc(nome)}</span></div>`;
  })).join('');
  $('#toolCount').textContent = `${n} ferramentas`;
  const linha = MARQUEE.map((m) => `<span>${esc(m)}</span><b>■</b>`).join('');
  $('#marquee').innerHTML = linha + linha; // duas cópias: a animação anda 50% e emenda
})();

// ---------- Competências, cada uma com o projeto que prova ----------
(function montarCompetencias() {
  $('#skills').innerHTML = COMPETENCIAS.map(([area, itens], i) =>
    `<div class="skill rv"><div class="skill__head"><span class="mono">(${dois(i + 1)})</span><h4>${esc(area)}</h4><span class="mono">${itens.length} técnicas</span></div><ul>${itens.map(([t, proj, repo]) =>
      `<li><span>${esc(t)}</span><a href="${GITHUB}${repo}" target="_blank" rel="noopener">${esc(proj)} ↗</a></li>`).join('')}</ul></div>`).join('');
})();

// ---------- Projetos com filtro por área ----------
(function montarProjetos() {
  // Destaques primeiro; dentro de cada grupo, a ordem de dados.js.
  const lista = [...PROJETOS].sort((a, b) => b[5] - a[5]);
  $('#tabela').insertAdjacentHTML('beforeend', lista.map(([nome, area, rotulo, oque, url, destaque, tags, painel], i) => {
    const site = !url.includes('github.com');
    // Com painel são dois links: o do código cobre a linha e o do painel fica por cima.
    const abre = painel ? '<div class="row"' : `<a class="row" href="${url}" target="_blank" rel="noopener"`;
    const vai = painel
      ? `<span class="row__go"><a class="row__code" href="${url}" target="_blank" rel="noopener" aria-label="Ver código: ${esc(nome)}">Ver código ↗</a><a class="row__panel" href="${painel}" target="_blank" rel="noopener" aria-label="Ver painel: ${esc(nome)}">Ver painel ↗</a></span></div>`
      : `<span class="row__go">${site ? 'Ver ao vivo' : 'Ver código'} ↗</span></a>`;
    return `${abre} data-area="${area}" data-dest="${destaque}"><span class="row__i mono">(${dois(i + 1)})</span><span class="row__name">${esc(nome)}${destaque ? '<span class="row__star" aria-label="destaque">★</span>' : ''}</span><span class="row__area mono">${esc(rotulo)}</span><span class="row__what">${esc(oque)}<span class="row__tags">${esc(tags)}</span></span>${vai}`;
  }).join(''));
  $('#projCount').textContent = `${PROJETOS.length} projetos`;

  const conta = (f) => PROJETOS.filter((p) => f === 'todos' || (f === 'dest' ? p[5] : p[1] === f)).length;
  const filtros = [['dest', 'Destaques'], ['todos', 'Todos'], ...Object.entries(AREAS)];
  $('#filtros').innerHTML = filtros.map(([k, nome], i) =>
    `<button role="tab" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}" data-f="${k}">${esc(nome)}<span>${conta(k)}</span></button>`).join('');

  const aplicar = (f) => {
    let n = 0;
    $$('#tabela .row:not(.row--head)').forEach((r) => {
      const mostra = f === 'todos' || (f === 'dest' ? r.dataset.dest === '1' : r.dataset.area === f);
      r.classList.toggle('hide', !mostra);
      if (mostra) { n += 1; r.querySelector('.row__i').textContent = `(${dois(n)})`; }
    });
    $$('#filtros button').forEach((b) => { const on = b.dataset.f === f; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
  };
  $('#filtros').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) aplicar(b.dataset.f); });
  aplicar('dest');
})();

// ---------- Insígnias ----------
(function montarBadges() {
  $('#nBadges').textContent = `${BADGES.length} ${BADGES.length === 1 ? 'insígnia' : 'insígnias'}`;
  $('#badges').innerHTML = BADGES.map(([nome, quem, data, img, link]) =>
    `<a class="bdg" href="${link}" target="_blank" rel="noopener" title="Verificar ${esc(nome)}"><img src="${img}" alt="Insígnia ${esc(nome)}, ${esc(quem)}" loading="lazy" width="120" height="120"><span class="bdg__name">${esc(nome)}</span><span class="mono bdg__meta">${esc(quem)} · ${esc(data)}</span><span class="mono bdg__go">Verificar ↗</span></a>`
  ).join('');
})();

// ---------- Certificados em duas abas ----------
(function montarCerts() {
  const total = (k) => CERTS[k].reduce((s, [, itens]) => s + itens.length, 0);
  $('#nEsp').textContent = total('esp');
  $('#nCur').textContent = total('cur');
  $('#certTotal').textContent = `${total('esp') + total('cur')} certificados`;

  const linha = ([data, nome, quem, temas, link, nota], prog) => {
    const tag = link ? 'a' : 'div';
    const attr = link ? ` href="${link}" target="_blank" rel="noopener"` : '';
    return `<${tag} class="cert${prog ? ' cert--prog' : ''}"${attr}><span class="mono">${esc(data)}</span><span class="cert__name">${esc(nome)}${nota ? `<small>${esc(nota)}</small>` : ''}</span><span class="mono cert__issuer">${esc(quem)}</span><span class="cert__tags">${esc(temas)}</span><span class="cert__go">${link ? 'Ver certificado ↗' : 'Certificado'}</span></${tag}>`;
  };
  const mostrar = (k) => {
    $('#certs').innerHTML = CERTS[k].map(([grupo, itens], gi) =>
      `<div class="certs__group">${esc(grupo)} (${itens.length})</div>` + itens.map((c) => linha(c, k === 'esp' && gi < 2)).join('')).join('');
    $$('.tab').forEach((t) => { const on = t.dataset.tab === k; t.classList.toggle('on', on); t.setAttribute('aria-selected', String(on)); });
  };
  $$('.tab').forEach((t) => t.addEventListener('click', () => mostrar(t.dataset.tab)));
  mostrar('esp');
})();

// ---------- Menu do celular ----------
(function menu() {
  const nav = $('#nav'), m = $('#menu'), b = $('#burger');
  const alternar = (abrir) => {
    nav.classList.toggle('open', abrir); m.classList.toggle('open', abrir);
    b.setAttribute('aria-expanded', String(abrir));
    document.body.style.overflow = abrir ? 'hidden' : '';
  };
  b.addEventListener('click', () => alternar(!m.classList.contains('open')));
  $$('a', m).forEach((a) => a.addEventListener('click', () => alternar(false)));
})();

// ---------- Rede de pontos no hero ----------
(function rede() {
  const cv = $('#rede'); const ctx = cv.getContext('2d');
  let w, h, pts = [], dpr = Math.min(devicePixelRatio || 1, 2);
  const mouse = { x: -999, y: -999 };
  function medir() {
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, (w * h) / 16000));
    // Os pontos ficam atrás do retrato, à direita, longe do título.
    pts = Array.from({ length: n }, () => ({
      x: w * (0.58 + Math.random() * 0.42), y: h * (0.08 + Math.random() * 0.8),
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() < 0.18 ? 2.6 : 1.4, hot: Math.random() < 0.22,
    }));
  }
  function quadro() {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      if (!calmo) { p.x += p.vx; p.y += p.vy; }
      if (p.x < w * 0.56 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j]; const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 170) {
          const perto = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) < 160;
          ctx.strokeStyle = (a.hot && b.hot) || perto ? `rgba(229,52,46,${0.75 - d / 260})` : `rgba(243,243,241,${0.16 - d / 1300})`;
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    for (const p of pts) {
      ctx.fillStyle = p.hot ? '#e5342e' : 'rgba(243,243,241,.7)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!calmo) requestAnimationFrame(quadro);
  }
  addEventListener('resize', medir);
  cv.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  medir(); quadro();
})();

// ---------- Manifesto acende palavra por palavra ao rolar ----------
(function manifesto() {
  const el = $('#manifesto');
  const partes = [];
  el.childNodes.forEach((no) => {
    const hl = no.nodeType === 1;
    no.textContent.split(/(\s+)/).forEach((t) => {
      if (!t) return;
      partes.push(/^\s+$/.test(t) ? t : `<span class="w${hl ? ' hl' : ''}">${esc(t)}</span>`);
    });
  });
  el.innerHTML = partes.join('');
  const palavras = $$('.w', el);
  function atualizar() {
    const r = el.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
    const ate = Math.round(prog * palavras.length);
    palavras.forEach((p, i) => p.classList.toggle('on', i < ate));
  }
  addEventListener('scroll', atualizar, { passive: true }); atualizar();
})();

// ---------- Aparecer ao rolar e contadores ----------
const io = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('.rv').forEach((el) => io.observe(el));

new IntersectionObserver((entradas, obs) => {
  entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    $$('[data-to]', e.target).forEach((el) => {
      const fim = Number(el.dataset.to); const t0 = performance.now(); const dur = calmo ? 0 : 1600;
      const passo = (t) => {
        const k = dur ? Math.min(1, (t - t0) / dur) : 1;
        el.textContent = Math.round(fim * (1 - Math.pow(1 - k, 3))).toLocaleString('pt-BR');
        if (k < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    });
  });
}, { threshold: 0.4 }).observe($('#stats'));

// ---------- Mentor Noturno: a seção fica presa e só o celular muda ----------
// A seção é alta (um trecho de rolagem por passo), mas o conteúdo fica
// preso na tela: a rolagem vira o progresso da animação, de 0 a 1.
// Login, floresta, subida até a toca, zoom no buraco e a missão abrindo.
(function tour() {
  const tour = $('#tour'); const passos = $$('.passo'); const N = passos.length;
  const phone = $('.palco .phone'); const sagui = $('#sagui'); const trilha = $('#trilha');
  const POSE = { acena: 'assets/sagui-acena.png', corre: 'assets/sagui-corre.png', pisa: 'assets/sagui-pisa.png', sobe: 'assets/sagui-sobe.png', festa: 'assets/sagui-comemora.png' };
  const MEIO_DA_TRILHA = trilha.getTotalLength() * 0.5; // do pé da árvore feita ao pé da árvore da vez
  const PE = { x: 174, y: 329 }; const TOCA = { x: 174, y: 281 }; const TAM = 40;
  const EMAIL = 'aluno@mentornoturno.app';
  const lim = (v) => Math.min(1, Math.max(0, v));
  const fase = (t, a, b) => lim((t - a) / (b - a));
  let poseAtual = ''; let ativo = -1;

  sagui.setAttribute('x', -TAM / 2); sagui.setAttribute('y', -TAM);
  const pose = (p) => { if (p !== poseAtual) { sagui.setAttribute('href', POSE[p]); poseAtual = p; } };
  const por = (x, y, espelho, escala = 1, giro = 0) => sagui.setAttribute('transform', `translate(${x} ${y}) scale(${espelho ? -escala : escala} ${escala}) rotate(${giro})`);
  const poeira = $('#poeira');
  const mostra = (el, sim) => el.classList.toggle('on', sim);

  function login(passo, t) {
    // Passo 1: a tela parada. Passo 2: digita e-mail, senha e toca em Entrar.
    const k = passo === 0 ? 0 : t;
    const nEmail = Math.round(EMAIL.length * fase(k, 0.05, 0.45));
    const nSenha = Math.round(8 * fase(k, 0.5, 0.72));
    $('#lgEmail').textContent = EMAIL.slice(0, nEmail);
    $('#lgSenha').textContent = '•'.repeat(nSenha);
    mostra($('#lgCursorE'), k > 0.02 && k < 0.47);
    mostra($('#lgCursorS'), k >= 0.47 && k < 0.74);
    mostra($('#lgBtn'), k >= 0.78);
    const entrou = k >= 0.86;
    $('#lgSagui').src = entrou ? 'assets/sagui-comemora.png' : 'assets/sagui-oi.png';
    $('#lgBalao').textContent = entrou ? 'Boa! Vamos para a floresta.' : 'Oi! Eu sou o sagui. Bora estudar pro ENEM?';
  }

  function floresta(passo, t) {
    const mundo = $('#flMundo'); let zoom = 1;
    if (passo === 2) {
      // Chega na Central e corre da árvore feita até a da vez.
      const correr = fase(t, 0.3, 0.95);
      if (correr === 0) { pose('acena'); const p = trilha.getPointAtLength(0); por(p.x, p.y, false); }
      else {
        const l = correr * MEIO_DA_TRILHA; const p = trilha.getPointAtLength(l);
        const adiante = trilha.getPointAtLength(Math.min(MEIO_DA_TRILHA, l + 2));
        const esquerda = adiante.x < p.x;
        if (correr === 1) { pose('acena'); por(p.x, p.y, false); poeira.setAttribute('opacity', '0'); }
        else {
          // Galope de sagui, nas quatro patas: um salto esticado e uma
          // pisada encolhida a cada PASSO, corpo deitado para a frente e
          // poeira saindo de cada pisada (as duas poses de corrida da arte).
          const PASSO = 10; const k = l % (2 * PASSO); const noAr = k < PASSO;
          pose(noAr ? 'corre' : 'pisa');
          const salto = noAr ? Math.sin((k / PASSO) * Math.PI) * 7 : 0;
          por(p.x, p.y - salto, esquerda, 1, noAr ? 16 : 6);
          const pe = trilha.getPointAtLength(l - k + PASSO);
          poeira.setAttribute('transform', `translate(${pe.x} ${pe.y}) scale(${esquerda ? -1 : 1} 1)`);
          poeira.setAttribute('opacity', noAr ? '0' : String(1 - (k - PASSO) / PASSO));
        }
      }
      if (correr === 0) poeira.setAttribute('opacity', '0');
    } else if (passo === 3) {
      poeira.setAttribute('opacity', '0');
      // Sobe o tronco (um braço de cada vez), acena na porta e mergulha.
      const subir = fase(t, 0, 0.4); const mergulho = fase(t, 0.55, 0.7);
      if (t < 0.4) pose('sobe'), por(PE.x - 14, PE.y + (TOCA.y + TAM / 2 - PE.y) * subir, Math.floor(subir * 6) % 2 === 1);
      else if (t < 0.55) pose('acena'), por(TOCA.x - 14, TOCA.y + TAM / 2, false);
      else pose('festa'), por(TOCA.x - 14 + 14 * mergulho, TOCA.y + TAM / 2 - 6 * mergulho, false, 1 - mergulho);
      zoom = 1 + 7 * Math.pow(fase(t, 0.68, 1), 2);
    }
    mundo.style.transform = `scale(${zoom})`;
    // Cutscene: a tela escurece nas bordas, linhas de velocidade puxam o
    // olho para o buraco e um "puf" de estrelas marca a entrada do sagui.
    const z = passo === 3 ? fase(t, 0.62, 1) : 0;
    const zoomEl = $('#flZoom');
    zoomEl.style.opacity = String(z);
    zoomEl.style.setProperty('--giro', `${z * 40}deg`);
    const puf = passo === 3 ? fase(t, 0.64, 0.8) : 0;
    $('#flPuf').style.opacity = puf > 0 && puf < 1 ? String(1 - puf) : '0';
    $('#flPuf').style.setProperty('--r', `${6 + puf * 26}px`);
    // Treme de leve no começo do zoom, no máximo 3 px.
    const treme = passo === 3 && t > 0.68 && t < 0.8 && !calmo ? Math.sin(t * 900) * 3 * (1 - fase(t, 0.68, 0.8)) : 0;
    $('#telaFloresta').style.transform = `translate(${treme}px, ${treme * 0.6}px)`;
    mostra($('#flFala'), passo === 3 && t >= 0.4 && t < 0.56);
    $('#brilhoToca').setAttribute('opacity', passo === 3 ? String(0.4 + 0.6 * Math.abs(Math.sin(t * 12))) : '0');
    mostra($('#flCansaco'), passo === 2 && t > 0.05 && t < 0.9);
    mostra($('#missao'), passo === 2 && t > 0.9);
    $('#arvoreDaVez').textContent = passo === 2 && t < 0.95 ? '1 de 3 feita' : 'Árvore 2 de 3';
  }

  function toca(passo, t) {
    // O círculo cresce do buraco da toca (72% x 60% da tela) até cobrir tudo.
    const abre = passo === 3 ? fase(t, 0.78, 1) : passo > 3 ? 1 : 0;
    $('#telaToca').style.clipPath = `circle(${abre * 120}% at 72.5% 60%)`;
    mostra($('#tcTitulo'), passo === 4 || abre > 0.6);
    mostra($('#tcV'), passo === 4 && t > 0.35);
    mostra($('#tcOk'), passo === 4 && t > 0.5);
  }

  function quadro(total) {
    const x = Math.min(N - 0.0001, total * N);
    const passo = Math.floor(x); const t = x - passo;
    if (passo !== ativo) {
      ativo = passo;
      passos.forEach((p, k) => p.classList.toggle('on', k === passo));
      $('#stepNum').textContent = dois(passo + 1);
    }
    $('#tourBar').style.width = `${total * 100}%`;
    mostra($('#telaLogin'), passo <= 1 && !(passo === 1 && t > 0.97));
    mostra($('#telaFloresta'), passo >= 2 || (passo === 1 && t > 0.97));
    login(passo, t); floresta(passo, t); toca(passo, t);
    // O celular é desenhado em 270 x 540 e ampliado até ocupar o palco:
    // tudo dentro dele cresce junto, sem refazer cada tamanho de fonte.
    const palco = phone.parentElement;
    const escala = Math.min(1.6, (palco.clientHeight - 24) / 556, (palco.clientWidth - 8) / 286);
    const giro = calmo ? 'rotate(-2deg)' : `rotateY(${-12 + 24 * total}deg) rotate(${-3 + 6 * total}deg)`;
    phone.style.transform = `perspective(1400px) scale(${escala}) ${giro}`;
  }
  // Rolagem suave: a roda do mouse anda aos saltos, então a animação
  // persegue o ponto da rolagem em vez de pular junto com ela.
  let alvo = 0; let atual = 0; let rodando = false;
  const medir = () => { const r = tour.getBoundingClientRect(); return lim(-r.top / Math.max(1, r.height - innerHeight)); };
  function seguir() {
    atual += (alvo - atual) * (calmo ? 1 : 0.14);
    if (Math.abs(alvo - atual) < 0.0004) atual = alvo;
    quadro(atual);
    if (atual !== alvo) requestAnimationFrame(seguir); else rodando = false;
  }
  const pedir = () => { alvo = medir(); if (!rodando) { rodando = true; requestAnimationFrame(seguir); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', () => quadro(atual));
  alvo = atual = medir(); quadro(atual);
})();

// ---------- Formulário: sem servidor, abre o e-mail com a mensagem pronta ----------
$('#form').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const f = ev.target; const nota = $('#formNote');
  const vazios = $$('[required]', f).filter((c) => !c.value.trim());
  if (vazios.length) { nota.textContent = 'Preencha nome, sobrenome, e-mail e mensagem.'; vazios[0].focus(); return; }
  if (!f.email.checkValidity()) { nota.textContent = 'Confira o seu e-mail.'; f.email.focus(); return; }
  const nome = `${f.nome.value.trim()} ${f.sobrenome.value.trim()}`;
  const empresa = f.empresa.value.trim();
  const assunto = `${f.assunto.value}: contato pelo portfólio${empresa ? ` (${empresa})` : ''}`;
  const corpo = `Oi, Miguel! Sou ${nome}${empresa ? `, da ${empresa}` : ''}.\n\n${f.mensagem.value.trim()}\n\nResposta para: ${f.email.value.trim()}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
  nota.textContent = 'Seu programa de e-mail abriu com a mensagem pronta. É só enviar.';
});

$('#ano').textContent = new Date().getFullYear();
