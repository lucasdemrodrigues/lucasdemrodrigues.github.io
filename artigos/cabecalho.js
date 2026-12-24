(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.cert-theme');
  const buttons = document.querySelectorAll('.cert-language-switch button');
  const labels = {
    pt: ['Ativar modo claro','Ativar modo escuro','Portfólio','São Paulo, Brasil'],
    en: ['Switch to light mode','Switch to dark mode','Portfolio','São Paulo, Brazil'],
    es: ['Activar modo claro','Activar modo oscuro','Portafolio','São Paulo, Brasil']
  };
  function get(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function save(key,value) { try { localStorage.setItem(key,value); } catch {} }
  let lang = root.dataset.language || get('portfolio-language');
  if (!Object.hasOwn(labels,lang)) lang = 'pt';
  let light = get('portfolio-theme') === 'light';
  function theme() {
    document.body.classList.toggle('light-mode',light);
    toggle.textContent = light ? '☾' : '☀';
    toggle.title = labels[lang][light ? 1 : 0];
    toggle.setAttribute('aria-label',toggle.title);
    document.querySelector('meta[name="theme-color"]').content = light ? '#f6f4ef' : '#050505';
  }
  function apply() {
    root.lang = lang === 'pt' ? 'pt-BR' : lang;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    document.querySelector('.cert-brand').setAttribute('aria-label',labels[lang][2]+' — Lucas Rodrigues');
    document.querySelector('footer > span:last-child').textContent = labels[lang][3];
    theme();
    document.dispatchEvent(new CustomEvent('portfolio:languagechange',{detail:{lang}}));
  }
  toggle.onclick = () => {
    light = !light;
    theme();
    save('portfolio-theme',light ? 'light' : 'dark');
  };
  for (const button of buttons) button.onclick = () => {
    lang = button.dataset.lang;
    save('portfolio-language',lang);
    apply();
  };
  document.getElementById('year').textContent = new Date().getFullYear();
  apply();
})();
