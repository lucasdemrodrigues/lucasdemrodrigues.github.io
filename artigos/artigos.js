(async () => {
  const url = new URL('publicados.json', document.currentScript.src);
  let posts;
  const main = document.getElementById('articles');
  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error();
    posts = await response.json();
    if (!Array.isArray(posts)) throw new Error();
  } catch {
    if(main?.querySelector("article")) return;
    const showError = () => {
      if(main) main.textContent = ({en:'Unable to load articles. Refresh the page to try again.',es:'No se pudieron cargar los artículos. Actualiza la página para volver a intentarlo.'})[document.documentElement.lang.split('-')[0]] || 'Não foi possível carregar os artigos. Atualize a página para tentar de novo.';
    };
    showError();
    document.addEventListener('portfolio:languagechange', showError);
    return;
  }
  const labels = {
    pt: ['Artigos', 'Portfólio', 'min de leitura', 'Ler artigo', 'Artigo não encontrado'],
    en: ['Articles', 'Portfolio', 'min read', 'Read article', 'Article not found'],
    es: ['Artículos', 'Portafolio', 'min de lectura', 'Leer artículo', 'Artículo no encontrado']
  };
  const language = value => Object.hasOwn(labels, value) ? value : 'pt';
  if (!main) {
    if (!posts.length) return;
    const link = document.createElement('a');
    link.href = 'artigos/';
    const translate = () => {
      link.textContent = labels[language(document.documentElement.lang.split('-')[0])][0];
    };
    translate();
    document.addEventListener('portfolio:languagechange', translate);
    document.querySelector('#main-nav a[href="#contato"]').before(link);
    return;
  }
  const currentPosts = posts;
  const currentSlug = document.documentElement.dataset.post || new URLSearchParams(location.search).get('artigo');
  function refresh() {
    main.replaceChildren();
    render(currentPosts, currentSlug);
  }
  document.addEventListener('portfolio:languagechange', refresh);
  refresh();

  function render(posts, slug) {
    const lang = language(document.documentElement.lang.split('-')[0]);
    const [title, portfolio, minutes, read, missing] = labels[lang];
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  
    const back = document.getElementById('back');
    back.href = slug ? './' : '../';
    back.textContent = '← ' + (slug ? title : portfolio);
  
    function append(parent, tag, value) {
      const el = document.createElement(tag);
      if (value) el.textContent = value;
      parent.append(el);
      return el;
    }
    posts = posts.map(p => {
      const translation = p.traducoes?.[lang];
      if (!translation) return p;
      const capa = p.capa === 'exemplo.svg?v=4' ? 'exemplo-' + lang + '.svg?v=4' : p.capa;
      return {...p,...translation,idioma:lang,capa,alt:translation.alt || p.alt};
    });
    const address = p => new URL('p/'+encodeURIComponent(p.slug)+(p.traducoes?.[lang]?'.'+lang:'')+'.html',url).href;
    const selected = slug ? posts.filter(p => p.slug === slug)
      : [...posts].sort((a,b) => b.data.localeCompare(a.data));
    document.title = (slug ? selected[0]?.titulo || missing : title) + ' — Lucas Rodrigues';
    if (!slug || !selected.length) {
      const head = append(main, 'div');
      head.className = 'journal-title';
      append(head, 'h1', slug ? missing : title);
    }
    const container = append(main, 'div');
    container.className = slug ? 'reader' : 'feed';
    if (!slug && !selected.length) {
      append(container, 'p', {
        pt: 'Ainda não há artigos publicados.',
        en: 'No articles have been published yet.',
        es: 'Todavía no hay artículos publicados.'
      }[lang]);
    }
    for (const post of selected) {
      const article = append(container, 'article');
      article.lang = post.idioma || 'pt-BR';
      const box = slug ? article : append(article, 'a');
      if (!slug) box.className = 'project-feature' + (post.capa ? '' : ' no-cover');
      if (!slug) box.href = address(post);
      function cover() {
        const figure = append(box, 'div');
        figure.className = slug ? 'reading-cover' : 'project-visual';
        const img = append(figure, 'img');
        img.src = post.capa;
        img.alt = post.alt || '';
      }
      if (!slug && post.capa) cover();
      const info = append(box, 'div');
      info.className = slug ? 'reading-head' : 'project-info';
      const date = new Date(post.data + 'T12:00:00').toLocaleDateString(document.documentElement.lang, {dateStyle:'medium'});
      const time = Math.ceil(post.paragrafos.join(' ').trim().split(/\s+/).length / 200);
      const meta = append(info, 'div');
      meta.className = 'project-meta';
      append(meta, 'span', post.categoria);
      append(meta, 'span', date + ' · ' + time + ' ' + minutes);
      meta.lang = document.documentElement.lang;
      append(info, slug ? 'h1' : 'h2', post.titulo);
      append(info, 'p', post.resumo);
      if (slug) {
        if (post.capa) cover();
        for (const paragraph of post.paragrafos) append(box, 'p', paragraph);
        const permalink = address(post);
        if(location.pathname !== new URL(permalink).pathname) history.replaceState(null,'',permalink);
        const [role,visit,copy,done,share] = {
          pt:['Marketing · CRM · Inteligência Comercial · BI','Portfólio','Copiar link','Link copiado','Compartilhar no LinkedIn'],
          en:['Marketing · CRM · Commercial Intelligence · BI','Portfolio','Copy link','Link copied','Share on LinkedIn'],
          es:['Marketing · CRM · Inteligencia Comercial · BI','Portafolio','Copiar enlace','Enlace copiado','Compartir en LinkedIn']
        }[lang];
        const end=append(box,'div');
        end.className='article-end';
        end.lang=document.documentElement.lang;
        const track = name => window.trackEvent?.(name,{
          article_slug:post.slug, article_language:article.lang.split('-')[0],
          page_location:permalink,page_title:document.title
        });
        const author=append(end,'div');
        author.className='article-author';
        const photo=append(author,'img');
        photo.src='autor.webp';
        photo.alt='';
        const bio=append(author,'div');
        append(bio,'strong','Lucas Rodrigues');
        append(bio,'div',role);
        function link(parent,label,href){
          const a=append(parent,'a',label+' ↗');
          a.href=href;
          if(href.startsWith('https:')) {a.target='_blank';a.rel='noopener noreferrer'}
          return a;
        }
        link(bio,visit,'../').onclick=()=>track('article_portfolio_click');
        link(bio,'LinkedIn','https://www.linkedin.com/in/lucasdemrodrigues/').onclick=()=>track('article_linkedin_profile_click');
        const actions=append(end,'div');
        actions.className='article-actions';
        // Mesmo nome de campanha sugerido pelo gerador do Workspace.
        const campaign = post.slug === 'o-que-o-nps-nao-consegue-revelar-sozinho'
          ? 'artigo_nps'
          : 'artigo_' + post.slug.normalize('NFD').replace(/[\u0300-\u036f]/g,'')
              .toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
        const sharedUrl = new URL(permalink);
        sharedUrl.search = new URLSearchParams({
          utm_source: 'linkedin',
          utm_medium: 'social',
          utm_campaign: campaign,
          utm_content: 'compartilhamento_visitante'
        }).toString();
        const linkedin=link(actions,share,'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(sharedUrl.href));
        linkedin.textContent=share;
        linkedin.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" fill-rule="evenodd"/></svg>');
        linkedin.onclick=()=>track('article_linkedin_share_click');
        const button=append(actions,'button');
        button.type='button';
        button.title=copy;
        button.setAttribute('aria-label',copy);
        button.innerHTML='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
        const feedback=append(end,'div');
        feedback.className='copy-feedback';
        feedback.setAttribute('role','status');
        let timer;
        button.onclick=async()=>{
          try { await navigator.clipboard.writeText(permalink); }
          catch { window.prompt(copy,permalink); return; }
          feedback.textContent='✓ '+done;
          clearTimeout(timer);
          timer=setTimeout(()=>feedback.textContent='',2400);
          track('article_link_copy');
        };
      } else {
        const link = append(info, 'span', read);
        link.className = 'text-link button primary';
        link.lang = document.documentElement.lang;
        append(link, 'b', '↗');
      }
    }
  }
})();
