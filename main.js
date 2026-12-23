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
  // Projetos com painel publicado viram estudos de caso, com o gráfico principal à vista.
  $('#cases').innerHTML = PROJETOS.filter((p) => p[7]).map(([nome, , rotulo, oque, url, , tags, painel]) =>
    `<article class="case"><a class="case__img" href="${painel}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="assets/paineis/${url.split('/').pop()}.webp" alt="" width="720" height="446" loading="lazy"></a><span class="case__area">${esc(rotulo)}</span><h3><a href="${painel}" target="_blank" rel="noopener">${esc(nome)}</a></h3><p>${esc(oque)}</p><span class="case__tags">${esc(tags)}</span><div class="case__links"><a href="${painel}" target="_blank" rel="noopener">Ver painel</a><a href="${url}" target="_blank" rel="noopener">Ver código</a></div></article>`).join('');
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

  const conta = (f) => PROJETOS.filter((p) => f === 'todos' || (f === 'dest' ? p[5] && !p[7] : p[1] === f)).length;
  const filtros = [['dest', 'Mais destaques'], ['todos', 'Todos'], ...Object.entries(AREAS)];
  $('#filtros').innerHTML = filtros.map(([k, nome], i) =>
    `<button role="tab" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}" data-f="${k}">${esc(nome)}<span>${conta(k)}</span></button>`).join('');

  const aplicar = (f) => {
    let n = 0;
    $$('#tabela .row:not(.row--head)').forEach((r) => {
      const mostra = f === 'todos' || (f === 'dest' ? r.dataset.dest === '1' && !r.querySelector('.row__panel') : r.dataset.area === f);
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
  const mouse = { x: -999, y: -999 }; let visivel = true; let pedido = 0;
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
    pedido = !calmo && visivel ? requestAnimationFrame(quadro) : 0;
  }
  addEventListener('resize', medir);
  cv.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  medir(); quadro();
  // Fora da tela, a rede para: não disputa o processador com o resto da página.
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel && !pedido && !calmo) pedido = requestAnimationFrame(quadro); }).observe(cv);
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
// A rolagem vira o progresso da animação. Quem prefere não rolar avança pelo
// botão, pelas barras do topo ou tocando no próprio celular; na missão dá
// para responder de verdade. O cenário parado da floresta é imagem pronta
// (assets/floresta-*.webp): só o que se mexe é desenhado a cada quadro.
(function tour() {
  const tour = $('#tour'); const pino = $('.tour__pin', tour); const palco = $('.palco', tour);
  const passos = $$('.passo', tour); const N = passos.length;
  const phone = $('.phone', palco); const sagui = $('#sagui'); const trilha = $('#trilha');
  const barras = $$('#tourBarras button'); const enche = barras.map((b) => $('i', b));
  const avancar = $('#tourAvancar'); const voltar = $('#tourVoltar');
  const el = Object.fromEntries(['lgEmail', 'lgSenha', 'lgCursorE', 'lgCursorS', 'lgBtn', 'lgSagui', 'lgBalao', 'telaLogin', 'telaFloresta', 'telaToca',
    'flMundo', 'flZoom', 'flRaios', 'flPuf', 'flFala', 'flCansaco', 'missao', 'brilhoToca', 'arvoreDaVez', 'poeira',
    'tcTitulo', 'tcV', 'tcF', 'tcOk', 'tcOkTit', 'tcOkTxt', 'tcOkXp', 'tcOkImg'].map((id) => [id, document.getElementById(id)]));
  const arte = (p) => `assets/sagui-${p}.webp`;
  const POSE = { acena: arte('acena'), corre: arte('corre'), pisa: arte('pisa'), sobe: arte('sobe'), festa: arte('comemora') };
  const PE = { x: 174, y: 329 }; const TOCA = { x: 174, y: 281 }; const TAM = 40;
  const EMAIL = 'aluno@mentornoturno.app';
  const lim = (v) => Math.min(1, Math.max(0, v));
  const fase = (t, a, b) => lim((t - a) / (b - a));

  // Quanto de rolagem cada passo ocupa: o primeiro é uma tela parada, então é curto.
  const PESO = [0.45, 1.1, 1.15, 1.3, 1]; const SOMA = PESO.reduce((a, b) => a + b, 0);
  const INICIO = PESO.map((_, i) => PESO.slice(0, i).reduce((a, b) => a + b, 0) / SOMA);
  const global = (passo, t) => INICIO[passo] + (t * PESO[passo]) / SOMA;
  // Onde o botão para: conta aberta, missão na floresta, porta da toca, pergunta e resposta.
  const PARADAS = [global(0, 0), global(1, 0.94), global(2, 0.97), global(3, 0.5), global(4, 0.3), global(4, 0.98)];

  // Só toca no DOM quando o valor muda de fato.
  const antes = new Map();
  const muda = (chave, valor, aplica) => { if (antes.get(chave) !== valor) { antes.set(chave, valor); aplica(valor); } };
  const mostra = (nome, sim) => muda(`${nome}.on`, Boolean(sim), (v) => el[nome].classList.toggle('on', v));
  const texto = (nome, v) => muda(`${nome}.txt`, v, () => { el[nome].textContent = v; });
  const estilo = (nome, prop, v) => muda(`${nome}.${prop}`, v, () => el[nome].style.setProperty(prop, v));
  const opaco = (nome, v) => muda(`${nome}.op`, v, () => el[nome].setAttribute('opacity', v));
  const imagem = (nome, src) => muda(`${nome}.src`, src, () => { el[nome].src = src; });

  // Pontos da trilha calculados uma vez, do pé da árvore feita ao pé da árvore da vez.
  const MEIO = trilha.getTotalLength() * 0.5;
  const PONTOS = Array.from({ length: 241 }, (_, i) => { const p = trilha.getPointAtLength((MEIO * i) / 240); return { x: p.x, y: p.y }; });
  const ponto = (l) => {
    const k = lim(l / MEIO) * 240; const i = Math.min(239, Math.floor(k)); const a = PONTOS[i], b = PONTOS[i + 1];
    return { x: a.x + (b.x - a.x) * (k - i), y: a.y + (b.y - a.y) * (k - i) };
  };

  sagui.setAttribute('x', -TAM / 2); sagui.setAttribute('y', -TAM);
  const pose = (p) => muda('pose', p, () => sagui.setAttribute('href', POSE[p]));
  const por = (x, y, espelho, escala = 1, giro = 0) => {
    const v = `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(espelho ? -escala : escala).toFixed(3)} ${escala.toFixed(3)}) rotate(${giro})`;
    muda('sagui', v, () => sagui.setAttribute('transform', v));
  };

  function login(passo, t) {
    // Passo 1: a tela parada. Passo 2: digita e-mail, senha e toca em Entrar.
    const k = passo === 0 ? 0 : passo === 1 ? t : 1;
    texto('lgEmail', EMAIL.slice(0, Math.round(EMAIL.length * fase(k, 0.03, 0.42))));
    texto('lgSenha', '•'.repeat(Math.round(8 * fase(k, 0.47, 0.7))));
    mostra('lgCursorE', k > 0.01 && k < 0.44);
    mostra('lgCursorS', k >= 0.44 && k < 0.72);
    mostra('lgBtn', k >= 0.77);
    const entrou = k >= 0.84;
    imagem('lgSagui', entrou ? arte('comemora') : arte('oi'));
    texto('lgBalao', entrou ? 'Boa! Vamos para a floresta.' : 'Oi! Eu sou o sagui. Bora estudar pro ENEM?');
  }

  function floresta(passo, t) {
    let zoom = 1; let po = 0;
    if (passo <= 1) { pose('acena'); por(PONTOS[0].x, PONTOS[0].y, false); }
    if (passo === 2) {
      // Chega na Central e corre da árvore feita até a da vez.
      const correr = fase(t, 0.22, 0.9);
      if (correr === 0 || correr === 1) { pose('acena'); const p = ponto(correr * MEIO); por(p.x, p.y, false); }
      else {
        // Galope de sagui, nas quatro patas: um salto esticado e uma
        // pisada encolhida a cada PASSO, corpo deitado para a frente e
        // poeira saindo de cada pisada (as duas poses de corrida da arte).
        const l = correr * MEIO; const p = ponto(l); const esquerda = ponto(l + 2).x < p.x;
        const PASSO = 10; const k = l % (2 * PASSO); const noAr = k < PASSO;
        pose(noAr ? 'corre' : 'pisa');
        por(p.x, p.y - (noAr ? Math.sin((k / PASSO) * Math.PI) * 7 : 0), esquerda, 1, noAr ? 16 : 6);
        if (!noAr) {
          const pe = ponto(l - k + PASSO); po = 1 - (k - PASSO) / PASSO;
          el.poeira.setAttribute('transform', `translate(${pe.x.toFixed(1)} ${pe.y.toFixed(1)}) scale(${esquerda ? -1 : 1} 1)`);
        }
      }
    } else if (passo === 3) {
      // Sobe o tronco (um braço de cada vez), acena na porta e mergulha.
      const subir = fase(t, 0, 0.36); const mergulho = fase(t, 0.55, 0.68); const y = TOCA.y + TAM / 2;
      if (t < 0.36) { pose('sobe'); por(PE.x - 14, PE.y + (y - PE.y) * subir, Math.floor(subir * 6) % 2 === 1); }
      else if (t < 0.55) { pose('acena'); por(TOCA.x - 14, y, false); }
      else { pose('festa'); por(TOCA.x - 14 + 14 * mergulho, y - 6 * mergulho, false, 1 - mergulho); }
      zoom = 1 + 4.5 * Math.pow(fase(t, 0.64, 1), 2);
    }
    opaco('poeira', po.toFixed(2));
    muda('mergulho', zoom > 1, (v) => tour.classList.toggle('mergulho', v));
    estilo('flMundo', 'transform', `scale(${zoom.toFixed(4)})`);
    // Cutscene: a tela escurece nas bordas, linhas de velocidade puxam o
    // olho para o buraco e um "puf" de estrelas marca a entrada do sagui.
    const z = passo === 3 ? fase(t, 0.6, 0.9) : 0;
    estilo('flZoom', 'opacity', z.toFixed(3));
    estilo('flRaios', 'transform', `rotate(${(z * 40).toFixed(1)}deg)`);
    const puf = passo === 3 ? fase(t, 0.62, 0.78) : 0;
    estilo('flPuf', 'opacity', puf > 0 && puf < 1 ? (1 - puf).toFixed(2) : '0');
    estilo('flPuf', '--r', `${(6 + puf * 26).toFixed(1)}px`);
    mostra('flFala', passo === 3 && t >= 0.38 && t < 0.56);
    opaco('brilhoToca', passo === 3 ? (0.4 + 0.6 * Math.abs(Math.sin(t * 12))).toFixed(2) : '0');
    mostra('flCansaco', passo === 2 && t > 0.04 && t < 0.86);
    mostra('missao', (passo === 2 && t > 0.89) || (passo === 3 && t < 0.03));
    texto('arvoreDaVez', passo < 2 || (passo === 2 && t < 0.9) ? '1 de 3 feita' : 'Árvore 2 de 3');
  }

  // Resposta da missão: a de quem tocou vale mais que a da rolagem.
  let resposta = null; let total = 0;
  function toca(passo, t) {
    // O círculo cresce do buraco da toca (72% x 60% da tela) até cobrir tudo.
    const abre = passo === 3 ? fase(t, 0.8, 0.99) : passo > 3 ? 1 : 0;
    estilo('telaToca', 'clip-path', abre === 1 ? 'none' : `circle(${(abre * 120).toFixed(1)}% at 72.5% 60%)`);
    muda('dentro', abre > 0.55, (v) => el.telaToca.classList.toggle('dentro', v));
    if (passo !== 4) resposta = null;
    const r = resposta || (passo === 4 && t > 0.6 ? 'V' : null);
    mostra('tcTitulo', passo === 4 || abre > 0.6);
    mostra('tcV', r === 'V');
    muda('tcF.erro', r === 'F', (v) => el.tcF.classList.toggle('erro', v));
    muda('tcOk.erro', r === 'F', (v) => el.tcOk.classList.toggle('erro', v));
    mostra('tcOk', r !== null);
    if (r === null) return;
    texto('tcOkTit', r === 'V' ? 'Mandou bem!' : 'Quase!');
    texto('tcOkTxt', r === 'V' ? 'O coeficiente 2 é positivo.' : 'O 2 é positivo: ela cresce.');
    texto('tcOkXp', r === 'V' ? '+20 XP' : 'De novo');
    imagem('tcOkImg', r === 'V' ? arte('comemora') : arte('oi'));
  }

  let escala = 1; let curso = 1; let topo = 0;
  function medirTela() {
    // O celular é desenhado em 270 x 540 e ampliado até ocupar o palco:
    // tudo dentro dele cresce junto, sem refazer cada tamanho de fonte.
    escala = Math.min(1.6, (palco.clientHeight - 20) / 556, (palco.clientWidth - 8) / 290);
    curso = Math.max(1, tour.offsetHeight - pino.offsetHeight);
    topo = tour.getBoundingClientRect().top + scrollY;
  }

  function quadro(novo) {
    total = novo;
    let passo = N - 1; while (passo > 0 && total < INICIO[passo]) passo -= 1;
    const t = Math.min(0.9999, ((total - INICIO[passo]) * SOMA) / PESO[passo]);
    muda('passo', passo, () => {
      passos.forEach((p, k) => { p.classList.toggle('on', k === passo); p.setAttribute('aria-hidden', String(k !== passo)); });
      barras.forEach((b, k) => { if (k === passo) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    });
    enche.forEach((i, k) => { const v = `scaleX(${(k < passo ? 1 : k > passo ? 0 : t).toFixed(3)})`; muda(`barra${k}`, v, () => { i.style.transform = v; }); });
    const naFloresta = passo >= 2 || (passo === 1 && t > 0.97);
    mostra('telaLogin', !naFloresta);
    mostra('telaFloresta', naFloresta && passo < 4);
    mostra('telaToca', passo === 4 || (passo === 3 && t > 0.79));
    if (passo <= 2) login(passo, t);
    floresta(passo, t); toca(passo, t);
    const fim = total >= PARADAS[PARADAS.length - 1] - 0.002;
    muda('fim', fim, () => { avancar.firstElementChild.textContent = fim ? 'Ver de novo' : 'Avançar'; avancar.lastElementChild.textContent = fim ? '↺' : '→'; });
    muda('inicio', total < 0.004, (v) => { voltar.disabled = v; });
    const giro = calmo ? '' : `rotateY(${(-9 + 18 * total).toFixed(2)}deg) rotate(${(-2 + 4 * total).toFixed(2)}deg)`;
    const v = `perspective(1400px) scale(${escala.toFixed(4)}) ${giro}`;
    muda('phone', v, () => { phone.style.transform = v; });
  }

  // Rolagem suave: a roda do mouse anda aos saltos, então a animação persegue
  // o ponto da rolagem. A conta usa o tempo, não o número de quadros: o ritmo
  // é o mesmo em telas de 60 ou 120 Hz e em aparelhos mais lentos.
  let alvo = 0; let atual = 0; let rodando = false; let ultimo = 0;
  const medir = () => lim((scrollY - topo) / curso);
  function seguir(agora) {
    const dt = Math.min(100, agora - ultimo); ultimo = agora;
    atual += (alvo - atual) * (calmo || viagem ? 1 : 1 - Math.exp(-dt / 90));
    if (Math.abs(alvo - atual) < 0.0004) atual = alvo;
    quadro(atual);
    if (atual !== alvo) requestAnimationFrame(seguir); else rodando = false;
  }
  const pedir = () => { alvo = medir(); if (!rodando && alvo !== atual) { rodando = true; ultimo = performance.now(); requestAnimationFrame(seguir); } };

  // Botão, barras e toque no celular: a página rola sozinha até a parada,
  // passando pela animação. Qualquer gesto da pessoa retoma o controle.
  let viagem = 0;
  const parar = () => { cancelAnimationFrame(viagem); viagem = 0; };
  const rolar = (p) => scrollTo({ top: topo + p * curso, behavior: 'instant' });
  function viajar(destino) {
    parar(); medirTela(); resposta = null;
    const de = medir(); const dist = Math.abs(destino - de);
    if (calmo || dist < 0.001) { rolar(destino); return; }
    const dur = Math.min(4200, 500 + dist * 11000); const t0 = performance.now();
    const anda = (agora) => {
      const k = lim((agora - t0) / dur); const s = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      viagem = k < 1 ? requestAnimationFrame(anda) : 0;
      rolar(de + (destino - de) * s);
    };
    viagem = requestAnimationFrame(anda);
  }
  const seguinte = () => { medirTela(); const p = medir(); viajar(PARADAS.find((x) => x > p + 0.004) ?? 0); };
  const anterior = () => { medirTela(); const p = medir(); viajar([...PARADAS].reverse().find((x) => x < p - 0.004) ?? 0); };
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, () => { if (viagem) parar(); }, { passive: true }));

  avancar.addEventListener('click', () => { if (avancar.firstElementChild.textContent === 'Ver de novo') { rolar(0); atual = 0; } else seguinte(); });
  voltar.addEventListener('click', anterior);
  barras.forEach((b, k) => b.addEventListener('click', () => {
    // Vai direto ao começo do passo e mostra a animação dele.
    medirTela(); if (Math.abs(medir() - INICIO[k]) > 0.02) { rolar(INICIO[k] + 0.001); atual = INICIO[k]; }
    viajar(PARADAS[k]);
  }));
  const responder = (r) => (e) => { e.stopPropagation(); resposta = r; quadro(total); };
  el.tcV.addEventListener('click', responder('V')); el.tcF.addEventListener('click', responder('F'));
  phone.addEventListener('click', () => { if (total < PARADAS[4] - 0.004) seguinte(); });

  // Fora da tela a animação para de gastar bateria; as poses já ficam na memória.
  let artes = null;
  new IntersectionObserver(([e]) => {
    tour.classList.toggle('longe', !e.isIntersecting); if (e.isIntersecting) pedir();
    if (e.isIntersecting && !artes) artes = [...Object.values(POSE), ...$$('img', phone).map((i) => i.src)].map((src) => { const i = new Image(); i.src = src; i.decode?.().catch(() => {}); return i; });
  }, { rootMargin: '100% 0px' }).observe(tour);
  addEventListener('scroll', () => { if (!tour.classList.contains('longe')) pedir(); }, { passive: true });
  const refazer = () => { medirTela(); alvo = atual = medir(); quadro(atual); };
  addEventListener('resize', refazer);
  // Imagem ou fonte que carrega acima muda a posição da seção.
  const olho = new ResizeObserver(() => { medirTela(); quadro(atual); if (!viagem) pedir(); });
  olho.observe(document.body); olho.observe(palco);
  refazer();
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
