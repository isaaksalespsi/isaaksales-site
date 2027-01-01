/* Recebe o formulário do site e repassa para a planilha (Apps Script).
   Variáveis no Cloudflare Pages: PLANILHA_URL e PLANILHA_TOKEN.
   Só passam os campos listados aqui. Motivo, sono, remédio e texto da mensagem nunca são gravados. */
const TIPOS = {
  terapia: 'Terapia', outra: 'Terapia para outra pessoa', supervisao: 'Supervisão',
  tcci: 'Lista do grupo', empresa: 'Empresa', convite: 'Convite',
};
const ORIGENS = ['Instagram', 'LinkedIn', 'Doctoralia', 'Google', 'Página de links', 'Site'];
const PERIODOS = ['manhã', 'tarde', 'noite', 'flexível'];
const DIAS = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'qualquer dia'];
const DETALHES = {
  supervisao: ['individual', 'em grupo (lista de interesse)'],
  empresa: ['palestra', 'workshop para lideranças', 'programa de 6 semanas', 'ainda não sei'],
  convite: ['aula em instituição de ensino', 'evento ou congresso', 'entrevista, imprensa ou podcast'],
};
const json = (corpo, status = 200) => new Response(JSON.stringify(corpo), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});
const um = (v, lista) => (lista.includes(v) ? v : '');

export async function onRequestPost({ request, env }) {
  const origem = request.headers.get('origin');
  if (origem !== new URL(request.url).origin) return json({ ok: false, erro: 'origem' }, 403);
  const texto = await request.text();
  if (texto.length > 4000) return json({ ok: false, erro: 'tamanho' }, 413);
  let d;
  try { d = JSON.parse(texto); } catch { d = null; }
  if (!d || typeof d !== 'object') return json({ ok: false, erro: 'dados' }, 400);
  if (d.site) return json({ ok: true }); // campo isca: só robô preenche

  const nome = String(d.nome || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  const telefone = String(d.telefone || '').replace(/\D/g, '');
  if (!Object.hasOwn(TIPOS, d.tipo) || !nome || telefone.length < 10 || telefone.length > 15 || d.aceite !== true) {
    return json({ ok: false, erro: 'dados' }, 400);
  }
  if (!env.PLANILHA_URL || !env.PLANILHA_TOKEN) return json({ ok: false, erro: 'planilha' }, 503);

  const contato = {
    token: env.PLANILHA_TOKEN, tipo: TIPOS[d.tipo], nome, telefone,
    periodo: um(d.periodo, PERIODOS),
    dias: (Array.isArray(d.dias) ? d.dias : []).filter((x) => DIAS.includes(x)).slice(0, 6).join(', '),
    detalhe: um(d.detalhe, DETALHES[d.tipo] || []),
    origem: um(d.origem, ORIGENS) || 'Site',
  };
  try {
    const r = await fetch(env.PLANILHA_URL, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(contato),
      signal: AbortSignal.timeout(12000),
    });
    const resposta = await r.json();
    if (!resposta.ok) throw new Error('recusado');
    return json({ ok: true });
  } catch {
    return json({ ok: false, erro: 'planilha' }, 502);
  }
}
