/* Triagem antes do WhatsApp: formulário curto que registra o contato (com aceite) e depois abre o WhatsApp.
   Vão para /api/contato: nome, telefone, tipo, período, dias, formato e origem. Motivo, sono, remédio e mensagem não são enviados.
   Uso: qualquer elemento com data-triagem="terapia|outra|supervisao|supervisao:individual|supervisao:grupo|tcci|convite|empresa|"
   (vazio abre na primeira etapa) e, opcionalmente, data-tema="..." para já marcar um motivo.
   Links wa.me continuam no href como reserva para quem estiver sem JavaScript.
   <body data-origem="site|links"> define o "Vim pelo/pela..." quando não há utm_source. */
(function () {
  var WA = '5584996453106';
  var body = document.body;
  var qs = new URLSearchParams(location.search);
  var src = (qs.get('utm_source') || qs.get('origem') || '').toLowerCase();
  var porOrigem = { ig: 'pelo Instagram', instagram: 'pelo Instagram', linkedin: 'pelo LinkedIn', doctoralia: 'pela Doctoralia', google: 'pelo Google' };
  var padrao = body.dataset.origem === 'links' ? 'pela sua página de links' : 'pelo site';
  try { if (porOrigem[src]) sessionStorage.setItem('tg-origem', src); else src = sessionStorage.getItem('tg-origem') || ''; } catch (e) {}
  var origem = porOrigem[src] || padrao;
  var nomeOrigem = { ig: 'Instagram', instagram: 'Instagram', linkedin: 'LinkedIn', doctoralia: 'Doctoralia', google: 'Google' }[src] || (body.dataset.origem === 'links' ? 'Página de links' : 'Site');
  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }

  var MOTIVOS = ['Autocobrança e perfeccionismo', 'Esgotamento', 'Ansiedade', 'Emoções difíceis de regular', 'Insônia ou sono ruim', 'TDAH no adulto', 'Estudos, rotina e procrastinação', 'Diagnóstico ou indicação psiquiátrica', 'Outro motivo', 'Prefiro contar na conversa'];
  function op(tipo, nome, valor, rotulo) {
    return '<label class="tg-op"><input type="' + tipo + '" name="' + nome + '" value="' + valor + '"><span class="tg-bx"></span>' + (rotulo || valor) + '</label>';
  }
  function ops(tipo, nome, lista) { return lista.map(function (x) { return Array.isArray(x) ? op(tipo, nome, x[0], x[1]) : op(tipo, nome, x); }).join(''); }
  var RISCO = '<p class="tg-risco">Se você está em crise ou em risco agora, ligue <a href="tel:188">188</a> (CVV) ou <a href="tel:192">192</a> (SAMU). O WhatsApp não é canal de urgência.</p>';

  var css = '' +
    '.tg-fab{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:60;display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 20px 0 8px;border:0;border-radius:999px;background:#0b2f3a;color:#f4f8f7;font:600 15.5px/1 Figtree,system-ui,sans-serif;box-shadow:0 12px 32px rgba(11,47,58,.32);cursor:pointer;opacity:0;transform:translateY(16px);pointer-events:none;transition:opacity .25s ease,transform .25s ease,color .15s ease}' +
    '.tg-fab.on{opacity:1;transform:none;pointer-events:auto}.tg-fab:hover{color:#f6c944}' +
    '.tg-fab i{width:38px;height:38px;border-radius:50%;background:#f6c944;color:#0b2f3a;display:grid;place-items:center}.tg-fab i svg{width:20px;height:20px}' +
    '.tg-fab:focus-visible{outline:3px solid #85ced1;outline-offset:3px}' +
    '.tg-dlg{width:min(560px,calc(100% - 24px));max-height:calc(100dvh - 24px);border:0;border-radius:26px;padding:0;background:#f8fbfa;color:#0b2f3a;box-shadow:0 30px 80px rgba(11,47,58,.35);font-family:Figtree,system-ui,sans-serif}' +
    '.tg-dlg::backdrop{background:rgba(11,47,58,.5)}' +
    '.tg-dlg *{box-sizing:border-box}' +
    '.tg-fw{display:flex;flex-direction:column;max-height:calc(100dvh - 24px);margin:0}' +
    '.tg-fh{padding:20px 22px 0}.tg-ft{display:flex;align-items:center;justify-content:space-between;gap:10px}' +
    '.tg-k{font:500 11px/14px "IBM Plex Mono",monospace;color:#4a5c61;text-transform:uppercase;letter-spacing:.08em}' +
    '.tg-x{width:38px;height:38px;border-radius:50%;border:0;background:#e6f3f3;color:#0b2f3a;font-size:20px;line-height:1;cursor:pointer}' +
    '.tg-pr{display:flex;gap:6px;margin:14px 0 0}.tg-pr i{flex:1;height:4px;border-radius:4px;background:#d7e5e6;transition:background .2s ease}.tg-pr i.on{background:#0b2f3a}' +
    '.tg-fb{padding:18px 22px 6px;overflow:auto;overscroll-behavior:contain}' +
    '.tg-st h3{margin:0;font:700 24px/29px Figtree,sans-serif;letter-spacing:-.02em;color:#0b2f3a}' +
    '.tg-sub{margin:6px 0 16px;font-size:14px;line-height:20px;color:#4a5c61}.tg-sub a{color:#1c6e7d}' +
    '.tg-gr{margin:18px 0 8px;font:500 12px/16px "IBM Plex Mono",monospace;color:#4a5c61;text-transform:uppercase;letter-spacing:.06em}' +
    '.tg-ops{display:grid;gap:8px;grid-template-columns:1fr}.tg-ops.c2{grid-template-columns:1fr 1fr}.tg-ops.c3{grid-template-columns:repeat(3,1fr)}' +
    '.tg-op{position:relative;display:flex;align-items:center;gap:10px;min-height:52px;padding:10px 14px;border-radius:14px;border:1.5px solid #d7e5e6;background:#fff;cursor:pointer;font-size:15px;line-height:20px;color:#0b2f3a;transition:background .15s ease,border-color .15s ease}' +
    '.tg-ops.c3 .tg-op{min-height:46px;padding:8px 12px}' +
    '.tg-op input{position:absolute;opacity:0;pointer-events:none}' +
    '.tg-bx{flex:0 0 20px;height:20px;border:1.5px solid #9dbbc0;border-radius:6px;background:#fff;display:grid;place-items:center}' +
    '.tg-op input[type=radio]+.tg-bx{border-radius:50%}' +
    '.tg-op input:checked+.tg-bx{background:#0b2f3a;border-color:#0b2f3a}' +
    '.tg-op input:checked+.tg-bx:after{content:"";width:6px;height:10px;border:solid #f6c944;border-width:0 2.5px 2.5px 0;transform:rotate(45deg) translate(-1px,-1px)}' +
    '.tg-op input[type=radio]:checked+.tg-bx:after{width:8px;height:8px;border:0;border-radius:50%;background:#f6c944;transform:none}' +
    '.tg-op:has(input:checked){background:#fdf3d4;border-color:#f6c944}.tg-op:focus-within{outline:3px solid #1c6e7d;outline-offset:2px}' +
    '.tg-fl{display:block;margin:4px 0 12px}.tg-fl span{display:block;font-size:13.5px;font-weight:600;margin:0 0 6px;color:#0b2f3a}.tg-fl span em{font-style:normal;font-weight:400;color:#4a5c61}' +
    '.tg-fl input,.tg-fl textarea{width:100%;border:1.5px solid #d7e5e6;border-radius:14px;background:#fff;padding:12px 14px;font:15px/22px Figtree,sans-serif;color:#0b2f3a}' +
    '.tg-fl input:focus,.tg-fl textarea:focus{outline:none;border-color:#1c6e7d;box-shadow:0 0 0 3px rgba(28,110,125,.18)}.tg-fl textarea{min-height:150px;resize:vertical;background:#f2f9f9}' +
    '.tg-pv{margin:0;font-size:12.5px;line-height:18px;color:#4a5c61}' +
    '.tg-aval{margin:0 0 12px;padding:10px 12px;border-radius:12px;background:#fdf3d4;font-size:14px;line-height:20px;color:#0b2f3a}' +
    '.tg-ok{display:flex;gap:10px;align-items:flex-start;margin:4px 0 12px;font-size:14px;line-height:20px;cursor:pointer}.tg-ok input{flex:0 0 22px;width:22px;height:22px;margin:0;accent-color:#0b2f3a}.tg-ok a{color:#1c6e7d}' +
    '.tg-erro{margin:0 0 12px;font-size:14px;line-height:20px;font-weight:600;color:#a3291c}' +
    '.tg-dir{border:0;background:none;padding:6px 0;font:500 14px/20px Figtree,sans-serif;color:#1c6e7d;text-decoration:underline;cursor:pointer;text-align:left}' +
    '.tg-isca{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}.tg-bt:disabled{opacity:.6;cursor:default}' +
    '.tg-risco{margin:14px 0 0;padding:10px 12px;border-radius:12px;background:#e6f3f3;font-size:12.5px;line-height:18px;color:#0b2f3a}.tg-risco a{font-weight:700;color:#0b2f3a}' +
    '.tg-ff{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 22px 20px}' +
    '.tg-bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;border:0;background:#0b2f3a;color:#f4f8f7;font:600 15.5px/1 Figtree,sans-serif;cursor:pointer;text-decoration:none}' +
    '.tg-bt{white-space:nowrap}.tg-bt svg{width:20px;height:20px;flex:0 0 20px}.tg-bt:hover{color:#f6c944}.tg-bt.gh{background:transparent;color:#0b2f3a;padding:0 8px}.tg-bt.gh:hover{color:#1c6e7d}.tg-bt[hidden]{display:none}' +
    '@media (max-width:380px){.tg-ops.c2{grid-template-columns:1fr}.tg-ops.c3{grid-template-columns:repeat(2,1fr)}}' +
    '@media (prefers-reduced-motion:reduce){.tg-fab,.tg-op,.tg-pr i{transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4 19.5l1.4-4.6A7.5 7.5 0 1 1 20 11.5Z"/></svg>';

  var html = '' +
    '<form class="tg-fw" method="dialog" novalidate>' +
    '<div class="tg-fh"><div class="tg-ft"><span class="tg-k" id="tg-tit">Agende sua primeira sessão</span><button type="button" class="tg-x" data-tg-fechar aria-label="Fechar">×</button></div><div class="tg-pr" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>' +
    '<div class="tg-fb" data-lenis-prevent>' +
    '<div class="tg-st" data-p="tipo"><h3>Como posso ajudar?</h3><p class="tg-sub">Escolha uma opção.</p><div class="tg-ops">' +
      ops('radio', 'tipo', [['terapia', 'Terapia para mim'], ['outra', 'Terapia para outra pessoa (adulta)'], ['supervisao', 'Supervisão clínica'], ['tcci', 'Grupo de TCC-I para insônia (lista)'], ['empresa', 'Palestra ou programa para empresa'], ['convite', 'Aula, evento ou entrevista']]) +
    '</div></div>' +
    '<div class="tg-st" data-p="motivo" hidden><h3>O que te trouxe até aqui?</h3><p class="tg-sub">Opcional. Marque quantos quiser, ou conte só na conversa.</p><div class="tg-ops c2">' + ops('checkbox', 'motivo', MOTIVOS) + '</div>' + RISCO + '</div>' +
    '<div class="tg-st" data-p="sup" hidden><h3>Sobre a supervisão</h3><p class="tg-sub">Para eu chegar na conversa já sabendo o seu momento.</p>' +
      '<p class="tg-gr">formato</p><div class="tg-ops c2">' + ops('radio', 'formato', [['individual', 'Individual'], ['em grupo (lista de interesse)', 'Em grupo (lista)']]) + '</div>' +
      '<p class="tg-gr">seu momento</p><div class="tg-ops">' + ops('radio', 'momento', [['estudante de psicologia', 'Estudante de psicologia'], ['psicólogo(a) com até 2 anos de formado(a)', 'Psicólogo(a), até 2 anos de formado(a)'], ['psicólogo(a) com 3 anos ou mais de formado(a)', 'Psicólogo(a), 3 anos ou mais'], ['psiquiatra ou residente de psiquiatria', 'Psiquiatra ou residente']]) + '</div></div>' +
    '<div class="tg-st" data-p="tcci" hidden><h3>Sobre o seu sono</h3><p class="tg-sub">O grupo é online, com 6 a 8 encontros, a partir de março. Aviso quando abrir.</p>' +
      '<p class="tg-gr">há quanto tempo dorme mal</p><div class="tg-ops">' + ops('radio', 'tempo', [['menos de 3 meses', 'Menos de 3 meses'], ['de 3 meses a 1 ano', 'De 3 meses a 1 ano'], ['mais de 1 ano', 'Mais de 1 ano']]) + '</div>' +
      '<p class="tg-gr">usa remédio para dormir</p><div class="tg-ops c2">' + ops('radio', 'remedio', [['sim', 'Sim'], ['não', 'Não']]) + '</div></div>' +
    '<div class="tg-st" data-p="convite" hidden><h3>Que tipo de convite?</h3><p class="tg-sub">Se preferir, mande os detalhes por e-mail: <a href="mailto:contato@isaaksales.com.br">contato@isaaksales.com.br</a>.</p><div class="tg-ops c2">' +
      ops('radio', 'convite', [['aula em instituição de ensino', 'Aula ou curso'], ['evento ou congresso', 'Evento ou congresso'], ['entrevista, imprensa ou podcast', 'Entrevista ou podcast']]) + '</div></div>' +
    '<div class="tg-st" data-p="empresa" hidden><h3>O que faria sentido para a equipe?</h3><p class="tg-sub">Se preferir, mande os detalhes por e-mail: <a href="mailto:contato@isaaksales.com.br">contato@isaaksales.com.br</a>.</p><div class="tg-ops">' +
      ops('radio', 'empresa', [['palestra', 'Palestra para a equipe'], ['workshop para lideranças', 'Workshop para lideranças'], ['programa de 6 semanas', 'Programa de 6 semanas'], ['ainda não sei', 'Ainda não sei']]) + '</div></div>' +
    '<div class="tg-st" data-p="periodo" hidden><h3>Quando fica melhor para você?</h3><p class="tg-sub">Todos os atendimentos são online, por vídeo.</p>' +
      '<p class="tg-gr">período</p><div class="tg-ops c2">' + ops('radio', 'periodo', [['manhã', 'Manhã'], ['tarde', 'Tarde'], ['noite', 'Noite'], ['flexível', 'Tanto faz']]) + '</div>' +
      '<p class="tg-gr">dias da semana</p><div class="tg-ops c3">' + ops('checkbox', 'dia', [['segunda', 'Seg'], ['terça', 'Ter'], ['quarta', 'Qua'], ['quinta', 'Qui'], ['sexta', 'Sex'], ['qualquer dia', 'Qualquer']]) + '</div></div>' +
    '<div class="tg-st" data-p="fim" hidden><h3>Quase lá.</h3><p class="tg-sub">Deixe seu contato. Na próxima tela você pode continuar no WhatsApp.</p>' +
      '<label class="tg-fl"><span>Seu nome</span><input type="text" id="tg-nome" autocomplete="name" maxlength="80" placeholder="Ex.: Ana"></label>' +
      '<label class="tg-fl"><span>Seu WhatsApp, com DDD</span><input type="tel" id="tg-tel" autocomplete="tel" inputmode="tel" maxlength="24" placeholder="Ex.: 84 99999-9999"></label>' +
      '<div class="tg-isca" aria-hidden="true"><label>Site<input type="text" id="tg-site" tabindex="-1" autocomplete="off"></label></div>' +
      '<p class="tg-aval" hidden>A primeira sessão é uma avaliação de 50 minutos, com o mesmo valor das demais. Te passo valor e horários no WhatsApp.</p>' +
      '<label class="tg-ok"><input type="checkbox" id="tg-aceite"><span>Autorizo Isaak Sales a guardar meu nome, telefone e as opções deste pedido, inclusive se procuro terapia, para responder ao meu contato. Os dados ficam no Google, que pode armazená-los fora do Brasil, e são apagados em até 6 meses se eu não começar atendimento. Posso pedir a exclusão antes em contato@isaaksales.com.br. Li a <a href="/privacidade/" target="_blank" rel="noopener">política de privacidade</a>.</span></label>' +
      '<p class="tg-erro" role="alert" hidden></p>' +
      '<p class="tg-pv" id="tg-nsalva"></p>' +
      '<button type="button" class="tg-dir" id="tg-direto">Prefiro ir direto ao WhatsApp, sem salvar meus dados</button></div>' +
    '<div class="tg-st" data-p="zap" hidden><h3 id="tg-zt" tabindex="-1"></h3><p class="tg-sub" id="tg-zs"></p>' +
      '<label class="tg-fl"><span>Mensagem <em>(dá para editar)</em></span><textarea id="tg-msg" rows="7"></textarea></label>' +
      '<p class="tg-pv">O texto da mensagem não fica salvo no site. Ele só sai quando você enviar no WhatsApp.</p></div>' +
    '</div>' +
    '<div class="tg-ff"><button type="button" class="tg-bt gh" id="tg-voltar">Voltar</button><button type="button" class="tg-bt" id="tg-seguir">Continuar →</button>' +
    '<a class="tg-bt" id="tg-enviar" href="#" target="_blank" rel="noopener" hidden>' + CHAT + 'Continuar no WhatsApp</a></div>' +
    '</form>';

  var dlg = document.createElement('dialog');
  dlg.className = 'tg-dlg'; dlg.setAttribute('aria-labelledby', 'tg-tit'); dlg.setAttribute('data-lenis-prevent', '');
  dlg.innerHTML = html; body.appendChild(dlg);

  var fab = document.createElement('button');
  fab.type = 'button'; fab.className = 'tg-fab'; fab.setAttribute('data-triagem', body.dataset.triagemPadrao || '');
  fab.innerHTML = '<i>' + CHAT + '</i>Vamos conversar';
  body.appendChild(fab);

  var form = dlg.querySelector('form');
  var P = {}; dlg.querySelectorAll('.tg-st').forEach(function (s) { P[s.dataset.p] = s; });
  var bars = dlg.querySelectorAll('.tg-pr i');
  var bV = dlg.querySelector('#tg-voltar'), bS = dlg.querySelector('#tg-seguir'), bE = dlg.querySelector('#tg-enviar');
  var nome = dlg.querySelector('#tg-nome'), msg = dlg.querySelector('#tg-msg'), tit = dlg.querySelector('#tg-tit');
  var tel = dlg.querySelector('#tg-tel'), aceite = dlg.querySelector('#tg-aceite'), isca = dlg.querySelector('#tg-site'), erro = dlg.querySelector('.tg-erro');
  var hist = [], editado = false, vez = 0;

  function val(n) { var e = form.querySelector('input[name="' + n + '"]:checked'); return e ? e.value : ''; }
  function vals(n) { return Array.prototype.map.call(form.querySelectorAll('input[name="' + n + '"]:checked'), function (e) { return e.value; }); }
  function dias() { var d = vals('dia'); return d.indexOf('qualquer dia') > -1 ? 'qualquer dia' : d.join(', '); }
  function rota() {
    var t = val('tipo');
    if (t === 'supervisao') return ['tipo', 'sup', 'periodo', 'fim'];
    if (t === 'tcci') return ['tipo', 'tcci', 'fim'];
    if (t === 'convite') return ['tipo', 'convite', 'fim'];
    if (t === 'empresa') return ['tipo', 'empresa', 'fim'];
    return ['tipo', 'motivo', 'periodo', 'fim'];
  }
  function montar() {
    var t = val('tipo'), n = nome.value.trim(), L = [];
    var ola = 'Olá, Isaak!' + (n ? ' Aqui é ' + n + '.' : '') + ' Vim ' + origem;
    function quando() { if (val('periodo')) L.push('• Melhor período: ' + val('periodo')); if (dias()) L.push('• Dias: ' + dias()); }
    if (t === 'supervisao') {
      L.push(ola + ' e tenho interesse em supervisão clínica.', '');
      if (val('formato')) L.push('• Formato: ' + val('formato'));
      if (val('momento')) L.push('• Meu momento: ' + val('momento'));
      quando();
    } else if (t === 'tcci') {
      L.push(ola + ' e quero entrar na lista da TCC-I em grupo.', '');
      if (val('tempo')) L.push('• Durmo mal há: ' + val('tempo'));
      if (val('remedio')) L.push('• Uso remédio para dormir: ' + val('remedio'));
    } else if (t === 'convite') {
      L.push(ola + ' e gostaria de fazer um convite.', '');
      if (val('convite')) L.push('• Tipo: ' + val('convite'));
      L.push('• Tema e data: ');
    } else if (t === 'empresa') {
      L.push(ola + ' e quero uma proposta para a minha empresa.', '');
      if (val('empresa')) L.push('• Formato: ' + val('empresa'));
      L.push('• Quem é a equipe e quantas pessoas: ', '• O que está preocupando: ', '• Para quando: ');
    } else {
      L.push(ola + ' e gostaria de agendar uma primeira sessão.', '');
      L.push('• Atendimento: ' + (t === 'outra' ? 'terapia para outra pessoa (adulta)' : 'terapia para mim'));
      var m = vals('motivo'); if (m.length) L.push('• O que me trouxe: ' + m.join('; '));
      quando();
    }
    return L.join('\n');
  }
  function titulo() {
    var t = val('tipo');
    tit.textContent = t === 'supervisao' ? 'supervisão clínica' : t === 'tcci' ? 'lista da tcc-i em grupo' : t === 'empresa' ? 'proposta para empresa' : t === 'convite' ? 'convite para aula ou evento' : 'Agende sua primeira sessão';
  }
  function atual() { for (var k in P) { if (!P[k].hidden) return k; } }
  function atualizar() { bE.href = wa(msg.value); }
  function mostrar(id) {
    Object.keys(P).forEach(function (k) { P[k].hidden = (k !== id); });
    titulo();
    var r = rota(), i = r.indexOf(id);
    bars.forEach(function (b, j) { b.classList.toggle('on', i >= 0 && j <= Math.round(i * (bars.length - 1) / (r.length - 1))); });
    bV.style.visibility = hist.length ? 'visible' : 'hidden';
    var zap = id === 'zap'; bS.hidden = zap; bE.hidden = !zap; if (zap) bars.forEach(function (b) { b.classList.add('on'); });
    bS.textContent = id === 'fim' ? 'Enviar contato' : 'Continuar →'; erro.hidden = true;
    if (id === 'fim') dlg.querySelector('#tg-nsalva').textContent = { terapia: 'O motivo que você marcou não fica salvo. Ele vai só na mensagem do WhatsApp.', outra: 'Deixe o seu nome e telefone, não os da outra pessoa. O motivo que você marcou não fica salvo.', tcci: 'As respostas sobre sono e remédio não ficam salvas. Elas vão só na mensagem do WhatsApp.' }[val('tipo')] || '';
    var ter = ['supervisao', 'tcci', 'convite', 'empresa'].indexOf(val('tipo')) < 0; dlg.querySelector('.tg-aval').hidden = !ter; // só nos caminhos de terapia
    if (zap) { if (!editado) msg.value = montar(); atualizar(); }
    dlg.querySelector('.tg-fb').scrollTop = 0;
  }
  function falha(texto, campo) { erro.textContent = texto; erro.hidden = false; if (campo) campo.focus(); }
  function irZap(titulo, texto, volta) {
    dlg.querySelector('#tg-zt').textContent = titulo; dlg.querySelector('#tg-zs').textContent = texto;
    if (volta) hist.push('fim'); else hist = [];
    mostrar('zap'); dlg.querySelector('#tg-zt').focus();
  }
  function registrar() {
    var t = val('tipo'), n = nome.value.trim(), f = tel.value.replace(/\D/g, '');
    if (!n) return falha('Escreva seu nome.', nome);
    if (f.length < 10 || f.length > 15) return falha('Confira o número, com DDD.', tel);
    if (!aceite.checked) return falha('Marque a autorização para eu guardar seu contato, ou vá direto ao WhatsApp.', aceite);
    erro.hidden = true; bS.disabled = true; bS.textContent = 'Enviando…';
    var minha = vez;
    var dados = { tipo: t, nome: n, telefone: f, origem: nomeOrigem, aceite: true, site: isca.value };
    if (rota().indexOf('periodo') > -1) { dados.periodo = val('periodo'); dados.dias = vals('dia'); }
    if (t === 'supervisao') dados.detalhe = val('formato');
    if (t === 'empresa' || t === 'convite') dados.detalhe = val(t);
    fetch('/api/contato', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
      .then(function (r) { return r.json(); }).then(function (r) { return r.ok === true; }).catch(function () { return false; })
      .then(function (ok) {
        bS.disabled = false;
        if (minha !== vez) return;
        if (ok) irZap('Recebi seu contato.', 'Vou te responder pelo WhatsApp. Se quiser adiantar a conversa, envie esta mensagem.');
        else irZap('Não consegui registrar seu contato.', 'Para eu receber, envie esta mensagem pelo WhatsApp.', true);
      });
  }
  dlg.querySelector('#tg-direto').addEventListener('click', function () { if (!bS.disabled) irZap('Vamos ao WhatsApp.', 'Nenhum dado foi salvo. A mensagem fica assim:', true); });
  form.addEventListener('submit', function (e) { e.preventDefault(); if (!bS.hidden && !bS.disabled) bS.click(); });
  bS.addEventListener('click', function () {
    var id = atual();
    if (id === 'fim') return registrar();
    if (id === 'tipo' && !val('tipo')) { P.tipo.querySelector('input').focus(); return; }
    var r = rota(); hist.push(id); mostrar(r[r.indexOf(id) + 1]);
  });
  bV.addEventListener('click', function () { if (hist.length) mostrar(hist.pop()); });
  nome.addEventListener('input', function () { if (!editado) msg.value = montar(); atualizar(); });
  msg.addEventListener('input', function () { editado = true; atualizar(); });
  form.addEventListener('change', function (e) {
    if ([nome, msg, tel, aceite, isca].indexOf(e.target) > -1) { if (e.target !== msg) erro.hidden = true; return; }
    editado = false;
    if (e.target.name === 'tipo') { titulo(); bars.forEach(function (b, j) { b.classList.toggle('on', j === 0); }); }
    if (e.target.name === 'dia' && e.target.checked) {
      var q = e.target.value === 'qualquer dia';
      form.querySelectorAll('input[name="dia"]').forEach(function (o) { if (o !== e.target && (o.value === 'qualquer dia') !== q) o.checked = false; });
    }
  });

  function lenis(on) { var l = window.__lenis; if (l) { try { on ? l.start() : l.stop(); } catch (e) {} } }
  function abrir(chave, tema) {
    vez++; bS.disabled = false; form.reset(); editado = false; hist = [];
    var p = (chave || '').split(':'), tipo = p[0], sub = p[1];
    if (tipo) { var r = form.querySelector('input[name="tipo"][value="' + tipo + '"]'); if (r) r.checked = true; else tipo = ''; }
    if (sub === 'individual') form.querySelector('input[name="formato"][value="individual"]').checked = true;
    if (sub === 'grupo') form.querySelector('input[name="formato"][value^="em grupo"]').checked = true;
    if (tema) { var c = form.querySelector('input[name="motivo"][value="' + tema + '"]'); if (c) c.checked = true; }
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    lenis(false);
    if (tipo) { hist = ['tipo']; mostrar(rota()[1]); } else mostrar('tipo');
  }
  dlg.addEventListener('close', function () { vez++; lenis(true); });
  dlg.querySelector('[data-tg-fechar]').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  bE.addEventListener('click', function () { setTimeout(function () { dlg.close(); }, 400); });

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-triagem]');
    if (!el || dlg.contains(el)) return;
    e.preventDefault();
    abrir(el.getAttribute('data-triagem'), el.getAttribute('data-tema'));
  });

  // Botão fixo: aparece depois que o topo (com os botões principais) sai da tela e some no rodapé.
  var limite = function () { return Math.min(window.innerHeight * 0.9, 640); };
  function fabVis() {
    var fim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 140; // não cobre o rodapé
    fab.classList.toggle('on', window.scrollY > limite() && !fim && !dlg.open);
  }
  window.addEventListener('scroll', fabVis, { passive: true });
  dlg.addEventListener('close', fabVis);
  new MutationObserver(fabVis).observe(dlg, { attributes: true, attributeFilter: ['open'] });
  fabVis();
})();
