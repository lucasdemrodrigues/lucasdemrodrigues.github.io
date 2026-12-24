const introPreloader = document.querySelector('.intro-preloader');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (introPreloader) {
  const introDelay = reducedMotion ? 150 : 1150;

  window.setTimeout(() => {
    introPreloader.classList.add('is-hiding');
    document.body.classList.remove('preloading');

    const removeDelay = reducedMotion ? 0 : 450;
    window.setTimeout(() => introPreloader.remove(), removeDelay);
  }, introDelay);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (e) => {
  if (!glow) return;
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

document.getElementById('year').textContent = new Date().getFullYear();

// Tema: dark é sempre o padrão na primeira visita. Se o visitante escolher
// manualmente outro tema, a preferência fica salva para as próximas visitas.
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') document.body.classList.add('light-mode');

const themeToggle = document.createElement('button');
themeToggle.className = 'theme-toggle';
themeToggle.type = 'button';
document.querySelector('.topbar')?.appendChild(themeToggle);

const syncThemeToggle = () => {
  const isLight = document.body.classList.contains('light-mode');
  themeToggle.textContent = isLight ? '☾' : '☀';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isLight ? '#f4f2ed' : '#000000');
  document.dispatchEvent(new CustomEvent('portfolio:theme-state', { detail: { isLight } }));
};

syncThemeToggle();
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  syncThemeToggle();
});

// Preferências de interação compartilhadas entre os módulos do site.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Impacto profissional: os números contam uma única vez quando entram na tela.
const metricNumbers = [...document.querySelectorAll('.metric-num')];
if (metricNumbers.length && !prefersReducedMotion) {
  const metricData = metricNumbers.map(el => {
    const original = el.textContent.trim();
    const sign = original.startsWith('+') ? '+' : original.startsWith('−') || original.startsWith('-') ? '−' : '';
    const suffix = original.includes('%') ? '%' : '';
    const numericText = original.replace(/[+−%]/g, '').replace(',', '.');
    const target = Number.parseFloat(numericText);
    const decimals = original.includes(',') ? 1 : 0;
    return { el, original, sign, suffix, target, decimals };
  });

  const formatMetric = ({ sign, suffix, decimals }, value) => {
    const formatted = decimals ? value.toFixed(decimals).replace('.', ',') : Math.round(value).toString();
    return `${sign}${formatted}${suffix}`;
  };

  metricData.forEach(item => { item.el.textContent = formatMetric(item, 0); });

  const animateMetric = item => {
    const duration = 1000;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      item.el.textContent = formatMetric(item, item.target * eased);
      if (progress < 1) requestAnimationFrame(tick);
      else item.el.textContent = item.original;
    };
    requestAnimationFrame(tick);
  };

  const metricObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const number = entry.target.querySelector('.metric-num');
      const item = metricData.find(data => data.el === number);
      if (item) animateMetric(item);
      metricObserver.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.metric').forEach(metric => metricObserver.observe(metric));
}

// Menu mobile: este arquivo controla apenas o estado. O texto acessível
// é atualizado pelo sistema de idiomas conforme o idioma ativo.
const topbar = document.querySelector('.topbar');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.getElementById('main-nav');

// O nome completo aparece no header somente depois que o Hero sai da área da barra.
const hero = document.querySelector('#inicio');
if (topbar && hero) {
  const syncBrandExpansion = () => {
    topbar.classList.toggle('brand-expanded', hero.getBoundingClientRect().bottom <= topbar.offsetHeight);
  };
  syncBrandExpansion();
  window.addEventListener('scroll', syncBrandExpansion, { passive:true });
  window.addEventListener('resize', syncBrandExpansion);
}

if (topbar && menuToggle && mainNav) {
  const setMenuState = open => {
    topbar.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    document.dispatchEvent(new CustomEvent('portfolio:menu-state', { detail: { open } }));
  };

  const closeMenu = () => setMenuState(false);

  menuToggle.addEventListener('click', () => {
    setMenuState(menuToggle.getAttribute('aria-expanded') !== 'true');
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => {
    if (topbar.classList.contains('menu-open') && !topbar.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && topbar.classList.contains('menu-open')) {
      closeMenu();
      menuToggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

// Scroll spy: sublinha discretamente a seção atualmente visível no menu e
// informa semanticamente qual localização está ativa.
if (mainNav) {
  const navLinks = [...mainNav.querySelectorAll('a[href^="#"]')];
  const trackedSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);

  const setActiveNav = id => {
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const clearActiveNav = () => navLinks.forEach(link => {
    link.classList.remove('is-active');
    link.removeAttribute('aria-current');
  });

  const updateActiveNav = () => {
    const marker = 120;
    let active = null;
    trackedSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) active = section.id;
    });
    if (active) setActiveNav(active);
    else clearActiveNav();
  };

  updateActiveNav();
  window.addEventListener('scroll', updateActiveNav, { passive:true });
  window.addEventListener('resize', updateActiveNav);
}

// O card inteiro de e-mail copia o endereço. Este arquivo controla o estado
// visual; o texto de feedback é definido pelo sistema de idiomas.
const emailCard = document.querySelector('.email-card');
const copyEmailButton = document.querySelector('.copy-email');
if (emailCard && copyEmailButton) {
  const email = copyEmailButton.dataset.email;
  const icon = copyEmailButton.querySelector('.copy-icon');
  let feedbackTimer;

  const setCopyState = copied => {
    if (icon) icon.textContent = copied ? '✓' : '⧉';
    copyEmailButton.classList.toggle('copied', copied);
    document.dispatchEvent(new CustomEvent('portfolio:copy-state', { detail: { copied } }));
  };

  const showCopied = () => {
    clearTimeout(feedbackTimer);
    setCopyState(true);
    feedbackTimer = setTimeout(() => setCopyState(false), 2000);
  };

  const copyEmail = async (event) => {
    if (event) event.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
      showCopied();
    } catch {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
      showCopied();
    }
  };

  emailCard.addEventListener('click', copyEmail);
  emailCard.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      copyEmail(event);
    }
  });
}


// Certificações em destaque: somente a imagem abre a visualização ampliada.
const homeCertModal = document.getElementById('home-cert-modal');
if (homeCertModal) {
  const homeCertModalImage = document.getElementById('home-cert-modal-image');
  const homeCertModalTitle = document.getElementById('home-cert-modal-title');
  const homeCertModalMeta = document.getElementById('home-cert-modal-meta');
  const homeCertModalOriginal = document.getElementById('home-cert-modal-original');
  const homeCertModalClose = homeCertModal.querySelector('.home-cert-modal-close');

  document.querySelectorAll('.featured-cert-visual').forEach(button => {
    button.addEventListener('click', () => {
      homeCertModalImage.src = button.dataset.certImage;
      homeCertModalImage.alt = `Certificado: ${button.dataset.certTitle}`;
      homeCertModalTitle.textContent = button.dataset.certTitle;
      homeCertModalMeta.textContent = button.dataset.certMeta;
      homeCertModalOriginal.href = button.dataset.certUrl;
      homeCertModalOriginal.setAttribute('aria-label', `Abrir certificado original ${button.dataset.certTitle}, abre em nova aba`);
      homeCertModal.showModal();
    });
  });

  homeCertModalClose?.addEventListener('click', () => homeCertModal.close());
  homeCertModal.addEventListener('click', event => {
    if (event.target === homeCertModal) homeCertModal.close();
  });
}


// Respiro editorial: as duas linhas convergem de lados opostos conforme o scroll.
// O cálculo é vinculado à posição da seção, então o movimento se reverte naturalmente ao subir.
const questionBreak = document.querySelector('.question-break');
if (questionBreak && !reducedMotion) {
  let questionFrame = 0;

  const updateQuestionBreak = () => {
    questionFrame = 0;
    const rect = questionBreak.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const travel = viewportHeight * 0.65;
    const progress = Math.max(0, Math.min(1, (viewportHeight - rect.top) / travel));
    const maxOffset = Math.min(160, window.innerWidth * 0.12);
    const offset = (1 - progress) * maxOffset;
    const opacity = 0.38 + (progress * 0.62);

    questionBreak.style.setProperty('--question-left', `${-offset}px`);
    questionBreak.style.setProperty('--question-right', `${offset}px`);
    questionBreak.style.setProperty('--question-opacity', opacity.toFixed(3));
  };

  const requestQuestionUpdate = () => {
    if (questionFrame) return;
    questionFrame = requestAnimationFrame(updateQuestionBreak);
  };

  updateQuestionBreak();
  window.addEventListener('scroll', requestQuestionUpdate, { passive:true });
  window.addEventListener('resize', requestQuestionUpdate);
}

// Gorro no LR do cabeçalho, de 19 a 25 de dezembro no horário local.
;(() => {
  const brand = document.querySelector('.topbar .brand');
  if (!brand) return;
  let timer;
  function syncChristmasHat() {
    clearTimeout(timer);
    const now = new Date();
    const visible = now.getMonth() === 11 && now.getDate() >= 19 && now.getDate() <= 25;
    const hat = brand.querySelector('.santa-hat');
    if (visible && !hat) {
      brand.insertAdjacentHTML('beforeend', `<svg class="santa-hat" aria-hidden="true" focusable="false" style="position:absolute;pointer-events:none;width:1.12em;height:auto;left:-.39em;bottom:calc(50% + .19em);transform:rotate(-18deg)" viewBox="0 0 31 26">
      <path fill="#cf1837" d="M7 20Q8 5 17 3Q24 1 28 12L21 9L25 20Z"/>
      <path fill="#f53747" d="M8 18Q10 5 18 4Q14 9 15 18Z"/>
      <g fill="#fffafa" stroke="#c2d3df" stroke-width=".8">
        <rect x="5" y="17" width="22" height="6" rx="3"/>
        <circle cx="27" cy="12" r="3.4"/>
      </g>
    </svg>`);
    } else if (!visible) {
      hat?.remove();
    }
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    timer = setTimeout(syncChristmasHat, Math.max(100, midnight - now));
  }
  syncChristmasHat();
  window.addEventListener('pageshow', syncChristmasHat);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncChristmasHat();
  });
})();
