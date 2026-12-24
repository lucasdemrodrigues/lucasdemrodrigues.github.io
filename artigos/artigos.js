(() => {
  const posts = window.artigosPublicados || [];
  const main = document.getElementById('articles');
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
  const preview = document.getElementById('draft');
  const nav = document.getElementById('articles-nav');
  let currentPosts = posts;
  let currentSlug = new URLSearchParams(location.search).get('artigo');
  function refresh() {
    main.replaceChildren();
    render(currentPosts, currentSlug);
  }
  document.addEventListener('portfolio:languagechange', refresh);
  if (preview) {
    window.renderPreview = (post, full) => {
      currentPosts = [post];
      currentSlug = full ? post.slug : null;
      refresh();
    };
    nav.onclick = event => {
      event.preventDefault();
      currentSlug = null;
      refresh();
      window.scrollTo(0,0);
    };
    return;
  }
  if (!posts.length) {
    location.replace('../');
    return;
  }
  refresh();

  function render(posts, slug) {
    const lang = language(document.documentElement.lang.split('-')[0]);
    nav.textContent = labels[lang][0];
    const [title, portfolio, minutes, read, missing] = labels[lang];
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  
    const back = document.getElementById('back');
    back.href = slug ? (preview ? 'previa.html' : './') : '../';
    back.onclick = preview && slug ? event => {
      event.preventDefault();
      window.renderPreview(posts[0], false);
      window.scrollTo(0,0);
    } : null;
    back.textContent = '← ' + (slug ? title : portfolio);
  
    function append(parent, tag, value) {
      const el = document.createElement(tag);
      if (value) el.textContent = value;
      parent.append(el);
      return el;
    }
    const selected = slug ? posts.filter(p => p.slug === slug)
      : [...posts].sort((a,b) => b.data.localeCompare(a.data));
    document.title = (slug ? selected[0]?.titulo || missing : title) + ' — Lucas Rodrigues';
    if (!slug || !selected.length) {
      const head = append(main, 'div');
      head.className = 'section-head';
      append(head, 'h1', slug ? missing : title.toUpperCase()).className = 'section-kicker';
    }
    const container = append(main, 'div');
    container.className = slug ? 'reader' : 'feed';
    for (const post of selected) {
      const article = append(container, 'article');
      article.lang = post.idioma || 'pt-BR';
      const box = slug ? article : append(article, 'a');
      if (!slug) box.className = 'project-feature' + (post.capa ? '' : ' no-cover');
      if (!slug) box.href = '?artigo=' + encodeURIComponent(post.slug);
      if (preview && !slug) {
        box.href = 'previa.html';
        box.onclick = event => {
          event.preventDefault();
          window.renderPreview(post, true);
          window.scrollTo(0,0);
        };
      }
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
      } else {
        const link = append(info, 'span', read);
        link.className = 'text-link';
        link.lang = document.documentElement.lang;
        append(link, 'b', '↗');
      }
    }
  }
})();
