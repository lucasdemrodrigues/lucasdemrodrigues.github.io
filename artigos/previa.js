(() => {
  const el = id => document.getElementById(id);
  const sample = {
    titulo:'O que o NPS não consegue revelar sozinho?',
    categoria:'Experiência do cliente',
    data:new Date().toLocaleDateString('sv-SE',{timeZone:'America/Sao_Paulo'}),
    resumo:'Duas equipes encerram o mês com NPS 40. Uma delas tem o triplo de detratores. Como isso é possível?',
    texto:'Imagine duas lojas com 100 respostas cada. Na primeira, 50 clientes são promotores, 40 são neutros e 10 são detratores. Na segunda, são 70 promotores, nenhum neutro e 30 detratores.\n\nO NPS subtrai o percentual de detratores do percentual de promotores. As duas contas chegam a 40, mas a segunda loja divide muito mais as opiniões.\n\nAntes de propor uma ação para as duas lojas, eu abriria os comentários dos detratores e separaria as respostas por etapa da compra. Será que a insatisfação se concentra na entrega, no atendimento ou na troca?'
  };
  for (const [id, value] of Object.entries(sample)) el(id).value = value;
  function read() {
    const value = id => el(id).value.trim();
    const titulo = value('titulo');
    return {
      slug:titulo.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),
      titulo, categoria:value('categoria'), data:value('data'), resumo:value('resumo'),
      paragrafos:value('texto').split(/\n\s*\n/).map(p => p.trim())
    };
  }
  function show(post, full) {
    if (post.titulo === sample.titulo) post.capa = 'exemplo.svg';
    window.renderPreview(post, full);
  }
  show(read(),false);
  const form = el('draft');
  form.oninput = () => {
    el('status').textContent = '';
    el('snippet').hidden = true;
  };
  form.onsubmit = event => {
    event.preventDefault();
    el('editor').open = false;
    show(read(),true);
    window.scrollTo(0,0);
  };
  el('copy').onclick = async () => {
    if (!form.reportValidity()) return;
    const post = read();
    const status = el('status');
    if (!post.slug || !post.categoria || !post.resumo || !post.paragrafos[0] ||
        Object.keys(sample).some(k => ['titulo','resumo','texto'].includes(k) && el(k).value.trim() === sample[k])) {
      status.textContent = 'Preencha os campos e substitua o título, o resumo e o texto de exemplo.';
      return;
    }
    if (window.artigosPublicados.some(p => p.slug === post.slug)) {
      status.textContent = 'Este endereço já existe. Escolha outro título.';
      return;
    }
    const snippet = 'window.artigosPublicados.push(' + JSON.stringify(post,null,2) + ');';
    try {
      await navigator.clipboard.writeText(snippet);
      status.textContent = 'Copiado. Falta confirmar a publicação no GitHub.';
    } catch {
      el('snippet').hidden = false;
      el('snippet').value = snippet;
      el('snippet').select();
      status.textContent = 'Copie o trecho selecionado abaixo.';
    }
  };
})();
