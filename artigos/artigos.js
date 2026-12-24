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
  if (preview) {
    window.renderPreview = (post, full) => {
      main.replaceChildren();
      render([post], full ? post.slug : null);
    };
    return;
  }
  if (!posts.length) {
    location.replace('../');
    return;
  }

  render(posts, new URLSearchParams(location.search).get('artigo'));
  function render(posts, slug) {
  let lang = 'pt';
  try {
    lang = language(localStorage.getItem('portfolio-language'));
    document.body.classList.toggle('light', localStorage.getItem('portfolio-theme') === 'light');
  } catch { /* Use defaults when storage is unavailable. */ }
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
  if (!slug || !selected.length) append(main, 'h1', slug ? missing : title);
  const container = append(main, 'div');
  container.className = slug ? 'reader' : 'grid';
  for (const post of selected) {
    const article = append(container, 'article');
    article.lang = post.idioma || 'pt-BR';
    const box = slug ? article : append(article, 'a');
    if (!slug) box.href = '?artigo=' + encodeURIComponent(post.slug);
    if (preview && !slug) {
      box.href = 'previa.html';
      box.onclick = event => {
        event.preventDefault();
        window.renderPreview(post, true);
        window.scrollTo(0,0);
      };
    }
    if (post.capa) {
      const img = append(box, 'img');
      img.src = post.capa;
      img.alt = post.alt || '';
    }
    const date = new Date(post.data + 'T12:00:00').toLocaleDateString(document.documentElement.lang, {dateStyle:'medium'});
    const time = Math.ceil(post.paragrafos.join(' ').trim().split(/\s+/).length / 200);
    const meta = append(box, 'small', post.categoria + ' · ' + date + ' · ' + time + ' ' + minutes);
    meta.lang = document.documentElement.lang;
    append(box, slug ? 'h1' : 'h2', post.titulo);
    append(box, 'p', post.resumo);
    if (slug) {
      for (const paragraph of post.paragrafos) append(box, 'p', paragraph);
    } else {
      append(box, 'strong', read + ' ↗').lang = document.documentElement.lang;
    }
  }
  }
})();
