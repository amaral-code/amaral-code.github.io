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
  $('#tools').innerHTML = FERRAMENTAS.flatMap(([cat, itens]) => itens.map(([g, nome, estilo], i) => {
    n += 1;
    return `<div class="tool">${i === 0 ? `<span class="tool__cat">${esc(cat)}</span>` : ''}<span class="tool__n">${dois(n)}</span><span class="tool__g ${estilo || ''}">${esc(g)}</span><span class="tool__name">${esc(nome)}</span></div>`;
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
  $('#tabela').insertAdjacentHTML('beforeend', lista.map(([nome, area, rotulo, oque, url, destaque, tags], i) => {
    const site = !url.includes('github.com');
    return `<a class="row" data-area="${area}" data-dest="${destaque}" href="${url}" target="_blank" rel="noopener"><span class="row__i mono">(${dois(i + 1)})</span><span class="row__name">${esc(nome)}${destaque ? '<span class="row__star" aria-label="destaque">★</span>' : ''}</span><span class="row__area mono">${esc(rotulo)}</span><span class="row__what">${esc(oque)}<span class="row__tags">${esc(tags)}</span></span><span class="row__go">${site ? 'Ver ao vivo' : 'Ver código'} ↗</span></a>`;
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
      `<div class="certs__group">${esc(grupo)} (${itens.length})</div>` + itens.map((c) => linha(c, k === 'esp' && gi === 0)).join('')).join('');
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
    // Os pontos ficam do meio para a direita, longe do título.
    pts = Array.from({ length: n }, () => ({
      x: w * (0.35 + Math.random() * 0.65), y: h * (0.08 + Math.random() * 0.8),
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() < 0.18 ? 2.6 : 1.4, hot: Math.random() < 0.22,
    }));
  }
  function quadro() {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      if (!calmo) { p.x += p.vx; p.y += p.vy; }
      if (p.x < w * 0.3 || p.x > w) p.vx *= -1;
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

// ---------- Mentor Noturno: o celular segue a rolagem ----------
// Cada passo tem um progresso de 0 a 1 enquanto cruza o meio da tela.
// O índice de sobrecarga sobe no passo 2 e cai no 3 (o plano encolhe);
// no 4, o sagui corre pela trilha e sobe até a toca da árvore da vez.
(function passos() {
  const passos = $$('.step'); const telas = $$('.view');
  const phone = $('.phone'); const num = $('#stageNum'); const barra = $('.meter i');
  const sagui = $('#sagui'); const trilha = $('#trilha');
  const POSE = { acena: 'assets/sagui-acena.png', corre: 'assets/sagui-corre.png', sobe: 'assets/sagui-sobe.png', festa: 'assets/sagui-comemora.png' };
  // Na trilha, o primeiro trecho vai do pé da árvore feita ao pé da árvore da vez.
  const FIM_DO_TRECHO = trilha.getTotalLength() * 0.5;
  const TOCA = { x: 174, y: 281 }; const PE = { x: 174, y: 329 };
  const TAM = 40;
  let ativo = -1; let poseAtual = '';

  const lim = (v) => Math.min(1, Math.max(0, v));
  const fase = (t, a, b) => lim((t - a) / (b - a));
  const pose = (p) => { if (p !== poseAtual) { sagui.setAttribute('href', POSE[p]); poseAtual = p; } };
  const posicionar = (x, y, espelho) => {
    sagui.setAttribute('transform', `translate(${x} ${y})${espelho ? ' scale(-1 1)' : ''}`);
  };

  function floresta(t) {
    const correr = fase(t, 0.12, 0.5); const subir = fase(t, 0.55, 0.85);
    if (t < 0.12) { pose('acena'); const p = trilha.getPointAtLength(0); posicionar(p.x, p.y, false); }
    else if (t < 0.55) {
      const l = correr * FIM_DO_TRECHO; const p = trilha.getPointAtLength(l);
      const adiante = trilha.getPointAtLength(Math.min(FIM_DO_TRECHO, l + 2));
      // Pulinho do galope: sobe e desce duas vezes por trecho de 20 px.
      const salto = Math.abs(Math.sin(l / 10)) * 5;
      pose('corre'); posicionar(p.x, p.y - salto, adiante.x < p.x);
    } else if (t < 0.85) {
      // A escalada alterna o espelho: um braço de cada vez, como no app.
      const y = PE.y + (TOCA.y + TAM / 2 - PE.y) * subir;
      pose('sobe'); posicionar(PE.x - 14, y, Math.floor(subir * 6) % 2 === 1);
    } else { pose('festa'); posicionar(TOCA.x - 14, TOCA.y + TAM / 2, false); }
    $('#arvoreDaVez').textContent = t < 0.55 ? 'Árvore 1 de 3 feita' : 'Árvore 2 de 3';
    $('#missao').classList.toggle('on', t >= 0.85);
  }
  // O sagui é desenhado com o pé no ponto: a imagem fica acima e centrada.
  sagui.setAttribute('x', -TAM / 2); sagui.setAttribute('y', -TAM);

  function ativar(i) {
    if (i === ativo) return; ativo = i;
    passos.forEach((p, k) => p.classList.toggle('on', k === i));
    telas.forEach((t, k) => t.classList.toggle('on', k === i));
    $('#stepNum').textContent = dois(i + 1);
  }

  function quadro() {
    // No celular o aparelho ocupa o topo: o passo é lido abaixo dele.
    const meio = innerHeight * (matchMedia('(max-width: 860px)').matches ? 0.8 : 0.5);
    // O último passo termina quando o celular deixa de ficar preso (o fim
    // da seção chega ao pé dele), senão a subida acabaria fora da tela.
    const pePalco = $('.stage').getBoundingClientRect().bottom;
    const prog = passos.map((p, k) => {
      const r = p.getBoundingClientRect();
      const fim = k === passos.length - 1 ? r.height - Math.max(0, pePalco - meio) : r.height;
      return lim((meio - r.top) / Math.max(1, fim));
    });
    let i = prog.findIndex((t) => t < 1); if (i < 0) i = passos.length - 1;
    ativar(i);
    // Sobrecarga: 0 no check-in, sobe até 72 e cai para 35 com o plano leve.
    const indice = i === 0 ? 0 : i === 1 ? 72 * fase(prog[1], 0.1, 0.8) : i === 2 ? 72 - 37 * fase(prog[2], 0.1, 0.7) : 35;
    num.textContent = `${Math.round(indice)}%`;
    barra.style.width = `${indice}%`;
    if (i === 1) $(".big").textContent = Math.round(indice);
    num.parentElement.classList.toggle('alto', indice > 60);
    floresta(calmo ? 1 : prog[3]);
    // O celular gira devagar de um lado para o outro ao longo da seção.
    if (!calmo && matchMedia('(min-width: 861px)').matches) {
      const total = (prog.reduce((s, t) => s + t, 0)) / passos.length;
      phone.style.transform = `perspective(1200px) rotateY(${-14 + 28 * total}deg) rotate(${-4 + 8 * total}deg)`;
    }
  }
  let pedido = false;
  addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(() => { pedido = false; quadro(); }); } }, { passive: true });
  addEventListener('resize', quadro);
  quadro();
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
