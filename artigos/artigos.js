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
  if (!posts.length) {
    location.replace('../');
    return;
  }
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
          pt:['Marketing · CRM · Inteligência Comercial · BI','Conheça meu portfólio','Copiar link','Link copiado','Compartilhar no LinkedIn'],
          en:['Marketing · CRM · Commercial Intelligence · BI','View my portfolio','Copy link','Link copied','Share on LinkedIn'],
          es:['Marketing · CRM · Inteligencia Comercial · BI','Ver mi portafolio','Copiar enlace','Enlace copiado','Compartir en LinkedIn']
        }[lang];
        const end=append(box,'div');
        end.className='article-end';
        end.lang=document.documentElement.lang;
        const signature=append(end,'img');
        signature.src='../assets/lucas-rodrigues-signature.png';
        signature.alt='';
        signature.className='about-signature';
        const author=append(end,'div');
        author.className='article-author';
        const photo=append(author,'img');
        photo.src='../assets/lucas-rodrigues.webp';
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
        link(bio,visit,'../');
        link(bio,'LinkedIn','https://www.linkedin.com/in/lucasdemrodrigues/');
        const actions=append(end,'div');
        actions.className='article-actions';
        const button=append(actions,'button',copy);
        button.type='button';
        button.setAttribute('aria-live','polite');
        button.onclick=async()=>{
          try {
            await navigator.clipboard.writeText(permalink);
            button.textContent='✓ '+done;
            setTimeout(()=>button.textContent=copy,2400);
          } catch { window.prompt(copy,permalink); }
        };
        link(actions,share,'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(permalink));
      } else {
        const link = append(info, 'span', read);
        link.className = 'text-link button primary';
        link.lang = document.documentElement.lang;
        append(link, 'b', '↗');
      }
    }
  }
})();
