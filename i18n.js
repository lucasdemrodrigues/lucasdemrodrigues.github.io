(() => {
  const KEY = 'portfolio-language';
  const supported = ['pt', 'en', 'es'];
  let lang = supported.includes(localStorage.getItem(KEY))
    ? localStorage.getItem(KEY)
    : 'pt';
  const t={
  "pt": {
    "html": "pt-BR",
    "title": "Lucas Rodrigues — Marketing, CRM & Dados",
    "desc": "Portfólio de Lucas Rodrigues — Marketing, CRM, Inteligência Comercial e Dados.",
    "nav": [
      "Sobre",
      "Trajetória",
      "Projetos",
      "Certificações",
      "Contato",
      "Workspace"
    ],
    "certifications": [
      "CERTIFICAÇÕES EM DESTAQUE",
      "Ver todas as certificações",
      "Abrir original",
      "Fechar certificado"
    ],
    "eyebrow": "Inteligência Comercial · CRM · Marketing · Dados",
    "tagline": "Conectando clientes, dados e negócio para resolver problemas.",
    "actions": [
      "Ver projetos",
      "Entrar em contato"
    ],
    "about": [
      "SOBRE",
      "Minha experiência profissional foi construída próxima ao cliente e ao negócio, evoluindo de funções comerciais e de relacionamento para uma atuação cada vez mais ligada a indicadores, segmentação e análise.",
      "Hoje, uso dados para compreender cenários e resultados, identificar oportunidades, melhorar processos e apoiar decisões de negócio, com atuação em campanhas, segmentação, jornadas, indicadores e experiência do cliente."
    ],
    "focus": [
      "FOCO",
      [
        "CRM & Jornadas",
        "Business Intelligence",
        "Marketing & Mercado"
      ],
      [
        "Segmentação, comunicação e acompanhamento de resultados.",
        "Modelagem de dados, dashboards, indicadores e suporte à tomada de decisão.",
        "Comportamento do consumidor, pesquisa de mercado e performance de campanhas."
      ]
    ],
    "tools": "COMPETÊNCIAS & FERRAMENTAS",
    "toolsNote": "Mais repertório, mais caminhos até a solução.",
    "skill": {
      "Análise de Dados": "Análise de Dados",
      "Segmentação": "Segmentação"
    },
    "languages": [
      "IDIOMAS",
      "Português · Nativo",
      "Inglês · Intermediário",
      "Espanhol · Intermediário"
    ],
    "impact": [
      "IMPACTO PROFISSIONAL",
      "Conversão de ofertas com NBO",
      "Tempo de atualização de relatórios",
      "Adesão à solução CoPiloto em um ano",
      "Pontos no NPS PME",
      "54,5 → 63,7 em 6 meses"
    ],
    "career": [
      "TRAJETÓRIA",
      "EXPERIÊNCIA PROFISSIONAL",
      "FORMAÇÃO",
      [
        "Estágio Comercial / Marketing B2B / CRM",
        "Analista de Relacionamento com o Cliente",
        "Vendas / Pós-venda",
        "Bacharelado em Marketing",
        "Técnico em Administração"
      ]
    ],
    "questionBreak": ["Boas análises começam", "com boas perguntas."],
    "projects": "PROJETOS",
    "filters": {
      "Todos": "Todos",
      "Power BI": "Power BI",
      "SQL": "SQL",
      "Excel": "Excel",
      "IA": "IA"
    },
    "filterAria": "Filtrar projetos por categoria",
    "status": {
      "loading": "Sincronizando projetos com o GitHub...",
      "ok": "Projetos sincronizados com o GitHub via API",
      "cache": "Projetos exibidos em modo de segurança",
      "fallback": "Projetos exibidos em modo de segurança"
    },
    "projectLink": "Ver projeto no GitHub",
    "newTab": "abre em nova aba",
    "taggoLabel": "CARTÃO DIGITAL",
    "contact": [
      "CONTATO",
      "LINKEDIN",
      "E-MAIL",
      "Copiar",
      "Copiado!"
    ],
    "copyEmail": "Copiar e-mail",
    "copyAnnounce": "E-mail copiado para a área de transferência.",
    "openLinkedin": "Abrir perfil de Lucas Rodrigues no LinkedIn",
    "footer": "São Paulo, Brasil",
    "theme": [
      "Ativar modo escuro",
      "Ativar modo claro",
      "Modo escuro",
      "Modo claro"
    ],
    "menu": [
      "Abrir menu",
      "Fechar menu"
    ]
  },
  "en": {
    "html": "en",
    "title": "Lucas Rodrigues — Marketing, CRM & Data",
    "desc": "Lucas Rodrigues portfolio — Sales Intelligence, CRM, Marketing and Data.",
    "nav": [
      "About",
      "Career",
      "Projects",
      "Certifications",
      "Contact",
      "Workspace"
    ],
    "certifications": [
      "FEATURED CERTIFICATIONS",
      "View all certifications",
      "Open original",
      "Close certificate"
    ],
    "eyebrow": "Sales Intelligence · CRM · Marketing · Data",
    "tagline": "Connecting customers, data and business to solve problems.",
    "actions": [
      "View projects",
      "Get in touch"
    ],
    "about": [
      "ABOUT",
      "My professional experience was built close to customers and business operations, evolving from sales and customer relationship roles into work increasingly focused on performance indicators, segmentation and analysis.",
      "Today, I use data to understand business scenarios and results, identify opportunities, improve processes and support decision-making, with experience across campaigns, segmentation, customer journeys, performance indicators and customer experience."
    ],
    "focus": [
      "FOCUS",
      [
        "CRM & Customer Journeys",
        "Business Intelligence",
        "Marketing & Market Insights"
      ],
      [
        "Segmentation, communication and performance tracking.",
        "Data modeling, dashboards, indicators and decision-making support.",
        "Consumer behavior, market research and campaign performance."
      ]
    ],
    "tools": "SKILLS & TOOLS",
    "toolsNote": "More repertoire, more paths to the solution.",
    "skill": {
      "Análise de Dados": "Data Analysis",
      "Segmentação": "Segmentation"
    },
    "languages": [
      "LANGUAGES",
      "Portuguese · Native",
      "English · Intermediate",
      "Spanish · Intermediate"
    ],
    "impact": [
      "PROFESSIONAL IMPACT",
      "Offer conversion with NBO",
      "Report update time",
      "CoPiloto adoption in one year",
      "SME NPS increase",
      "54.5 → 63.7 in 6 months"
    ],
    "career": [
      "CAREER",
      "PROFESSIONAL EXPERIENCE",
      "EDUCATION",
      [
        "B2B Sales Planning, Marketing & CRM Intern",
        "Customer Relationship Analyst",
        "Sales / After-sales",
        "Bachelor's Degree in Marketing",
        "Technical Diploma in Business Administration"
      ]
    ],
    "questionBreak": ["Good analysis starts", "with good questions."],
    "projects": "PROJECTS",
    "filters": {
      "Todos": "All",
      "Power BI": "Power BI",
      "SQL": "SQL",
      "Excel": "Excel",
      "IA": "AI"
    },
    "filterAria": "Filter projects by category",
    "status": {
      "loading": "Syncing projects with GitHub...",
      "ok": "Projects synced with GitHub via API",
      "cache": "Projects displayed in safe mode",
      "fallback": "Projects displayed in safe mode"
    },
    "projectLink": "View project on GitHub",
    "newTab": "opens in a new tab",
    "taggoLabel": "DIGITAL CARD",
    "contact": [
      "CONTACT",
      "LINKEDIN",
      "EMAIL",
      "Copy",
      "Copied!"
    ],
    "copyEmail": "Copy email",
    "copyAnnounce": "Email copied to the clipboard.",
    "openLinkedin": "Open Lucas Rodrigues profile on LinkedIn",
    "footer": "São Paulo, Brazil",
    "theme": [
      "Switch to dark mode",
      "Switch to light mode",
      "Dark mode",
      "Light mode"
    ],
    "menu": [
      "Open menu",
      "Close menu"
    ]
  },
  "es": {
    "html": "es",
    "title": "Lucas Rodrigues — Marketing, CRM y Datos",
    "desc": "Portafolio de Lucas Rodrigues — Marketing, CRM, Inteligencia Comercial y Datos.",
    "nav": [
      "Sobre mí",
      "Trayectoria",
      "Proyectos",
      "Certificaciones",
      "Contacto",
      "Workspace"
    ],
    "certifications": [
      "CERTIFICACIONES DESTACADAS",
      "Ver todas las certificaciones",
      "Abrir original",
      "Cerrar certificado"
    ],
    "eyebrow": "Inteligencia Comercial · CRM · Marketing · Datos",
    "tagline": "Conectando clientes, datos y negocio para resolver problemas.",
    "actions": [
      "Ver proyectos",
      "Contactar"
    ],
    "about": [
      "SOBRE MÍ",
      "Mi experiencia profesional se ha desarrollado cerca del cliente y del negocio, evolucionando desde funciones comerciales y de relación con clientes hacia una actuación cada vez más vinculada a indicadores, segmentación y análisis.",
      "Hoy utilizo datos para comprender escenarios y resultados, identificar oportunidades, mejorar procesos y apoyar la toma de decisiones, con experiencia en campañas, segmentación, recorridos del cliente, indicadores y experiencia del cliente."
    ],
    "focus": [
      "ENFOQUE",
      [
        "CRM & Ciclo de Vida del Cliente",
        "Business Intelligence",
        "Marketing & Mercado"
      ],
      [
        "Segmentación, comunicación y seguimiento de resultados.",
        "Modelado de datos, dashboards, indicadores y apoyo a la toma de decisiones.",
        "Comportamiento del consumidor, investigación de mercado y rendimiento de campañas."
      ]
    ],
    "tools": "COMPETENCIAS & HERRAMIENTAS",
    "toolsNote": "Más repertorio, más caminos hacia la solución.",
    "skill": {
      "Análise de Dados": "Análisis de Datos",
      "Segmentação": "Segmentación"
    },
    "languages": [
      "IDIOMAS",
      "Portugués · Nativo",
      "Inglés · Intermedio",
      "Español · Intermedio"
    ],
    "impact": [
      "IMPACTO PROFESIONAL",
      "Conversión de ofertas con NBO",
      "Tiempo de actualización de informes",
      "Adopción de CoPiloto en un año",
      "Aumento del NPS de PyME",
      "54,5 → 63,7 en 6 meses"
    ],
    "career": [
      "TRAYECTORIA",
      "EXPERIENCIA PROFESIONAL",
      "FORMACIÓN",
      [
        "Prácticas en Planificación Comercial B2B / Marketing / CRM",
        "Analista de Relación con Clientes",
        "Ventas / Posventa",
        "Grado en Marketing",
        "Técnico en Administración"
      ]
    ],
    "questionBreak": ["Los buenos análisis empiezan", "con buenas preguntas."],
    "projects": "PROYECTOS",
    "filters": {
      "Todos": "Todos",
      "Power BI": "Power BI",
      "SQL": "SQL",
      "Excel": "Excel",
      "IA": "IA"
    },
    "filterAria": "Filtrar proyectos por categoría",
    "status": {
      "loading": "Sincronizando proyectos con GitHub...",
      "ok": "Proyectos sincronizados con GitHub mediante API",
      "cache": "Proyectos mostrados en modo seguro",
      "fallback": "Proyectos mostrados en modo seguro"
    },
    "projectLink": "Ver proyecto en GitHub",
    "newTab": "se abre en una pestaña nueva",
    "taggoLabel": "TARJETA DIGITAL",
    "contact": [
      "CONTACTO",
      "LINKEDIN",
      "E-MAIL",
      "Copiar",
      "¡Copiado!"
    ],
    "copyEmail": "Copiar correo electrónico",
    "copyAnnounce": "Correo electrónico copiado al portapapeles.",
    "openLinkedin": "Abrir el perfil de Lucas Rodrigues en LinkedIn",
    "footer": "São Paulo, Brasil",
    "theme": [
      "Activar modo oscuro",
      "Activar modo claro",
      "Modo oscuro",
      "Modo claro"
    ],
    "menu": [
      "Abrir menú",
      "Cerrar menú"
    ]
  }
};

  const fallbackProjects={
  "lucasdemrodrigues.github.io": {
    "title": "Portfólio profissional com IA, Analytics e Workspace privado",
    "title_en": "Professional portfolio with AI, Analytics and a private Workspace",
    "title_es": "Portafolio profesional con IA, Analytics y Workspace privado",
    "description": "Construção e evolução de um ecossistema profissional com portfólio público, integração com GitHub, mensuração em GA4 e Workspace privado autenticado, desenvolvido com apoio de IA generativa e serviços como Supabase e Cloudflare para organização, análise e tomada de decisão.",
    "description_en": "Development and evolution of a professional ecosystem with a public portfolio, GitHub integration, GA4 measurement and an authenticated private Workspace, built with generative AI support and services such as Supabase and Cloudflare for organization, analysis and decision-making.",
    "description_es": "Construcción y evolución de un ecosistema profesional con portafolio público, integración con GitHub, medición en GA4 y Workspace privado autenticado, desarrollado con apoyo de IA generativa y servicios como Supabase y Cloudflare para organización, análisis y toma de decisiones.",
    "eyebrow": "IA & ANALYTICS",
    "eyebrow_en": "AI & ANALYTICS",
    "eyebrow_es": "IA & ANALYTICS"
  },
  "relatorio-de-vendas-power-bi": {
    "title": "Relatório de Vendas no Power BI",
    "title_en": "Sales Report in Power BI",
    "title_es": "Informe de Ventas en Power BI",
    "description": "Análise de vendas e lucratividade para identificar os produtos, segmentos, países e períodos com melhor desempenho e apoiar decisões comerciais com maior clareza.",
    "description_en": "Sales and profitability analysis to identify top-performing products, segments, countries and periods, supporting clearer commercial decision-making.",
    "description_es": "Análisis de ventas y rentabilidad para identificar los productos, segmentos, países y períodos con mejor desempeño y apoyar decisiones comerciales con mayor claridad.",
    "eyebrow": "POWER BI",
    "eyebrow_en": "POWER BI",
    "eyebrow_es": "POWER BI"
  },
  "open-finance-com-notebooklm": {
    "title": "Open Finance no Gemini Notebook",
    "title_en": "Open Finance in Gemini Notebook",
    "title_es": "Open Finance en Gemini Notebook",
    "description": "Organização e síntese de informações sobre o Open Finance brasileiro a partir de curadoria de fontes e engenharia de prompts, com foco em facilitar a compreensão de seus principais atores, oportunidades e impactos no mercado financeiro.",
    "description_en": "Organization and synthesis of information on Brazilian Open Finance through source curation and prompt engineering, making its main players, opportunities and market impacts easier to understand.",
    "description_es": "Organización y síntesis de información sobre el Open Finance brasileño mediante curaduría de fuentes e ingeniería de prompts, con foco en facilitar la comprensión de sus principales actores, oportunidades e impactos en el mercado financiero.",
    "eyebrow": "IA & PESQUISA",
    "eyebrow_en": "AI & RESEARCH",
    "eyebrow_es": "IA & INVESTIGACIÓN"
  }
};

  const topbar = document.querySelector('.topbar');
  const theme = document.querySelector('.theme-toggle');
  const controls = document.createElement('div');
  controls.className = 'topbar-controls';
  if (topbar) topbar.appendChild(controls);
  const sw = document.createElement('div');
  sw.className = 'language-switch';
  sw.setAttribute('role', 'group');
  sw.setAttribute('aria-label', 'Language / Idioma');
  ['pt','en','es'].forEach((l,i)=>{const b=document.createElement('button');b.type='button';b.dataset.lang=l;b.textContent=l.toUpperCase();const name=l==='pt'?'Português':l==='en'?'English':'Español';b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed','false');sw.appendChild(b);if(i<2){const x=document.createElement('i');x.textContent='·';x.setAttribute('aria-hidden','true');sw.appendChild(x)}});
  controls.appendChild(sw);if(theme)controls.appendChild(theme);

  const q=(sel,root=document)=>root.querySelector(sel),qa=(sel,root=document)=>[...root.querySelectorAll(sel)],text=(sel,v,root=document)=>{const e=q(sel,root);if(e&&v!=null)e.textContent=v},lead=(el,v)=>{if(!el)return;const n=[...el.childNodes].find(x=>x.nodeType===Node.TEXT_NODE);if(n)n.nodeValue=`${v} `};
  const focusTitle=(el,v)=>{if(!el)return;const parts=v.split(' & ');el.textContent='';el.append(parts[0]);if(parts.length>1){const amp=document.createElement('span');amp.className='plain-amp';amp.textContent=' & ';el.append(amp,parts.slice(1).join(' & '))}};
  const projectRepo=card=>card.dataset.repo||((q('.text-link',card)?.href||'').match(/github\.com\/[^/]+\/([^/?#]+)/)?.[1]||'');
  const localProjectText=(m,l)=>{if(!m)return null;const suffix=l==='pt'?'':`_${l}`;return{title:(m[`title${suffix}`]||m.title||'').trim(),description:(m[`description${suffix}`]||m.description||'').trim(),eyebrow:(m[`eyebrow${suffix}`]||m.eyebrow||'').trim()}};
  const projectMetadata=()=>new Map((window.portfolioProjects?.projects||[]).map(item=>[item.repo.name,item.metadata]));

  const translateProjects=()=>{
    const c=t[lang],filters=q('.project-filters');
    if(filters)filters.setAttribute('aria-label',c.filterAria);
    qa('.project-filter').forEach(b=>b.textContent=c.filters[b.dataset.filter]||b.dataset.filter);
    const status=q('.projects-status'),sync=q('.projects-sync');
    if(status&&sync){const dot=q('.projects-sync-dot',sync),state=status.dataset.sync||'ok';[...sync.childNodes].filter(n=>n!==dot).forEach(n=>n.remove());sync.append(document.createTextNode(` ${c.status[state]||c.status.ok}`))}
    const metadata=projectMetadata(),fallbackMode=status?.dataset.sync==='fallback';
    qa('#projetos .project-feature').forEach(card=>{
      const repo=projectRepo(card),pc=localProjectText(metadata.get(repo)||(fallbackMode?fallbackProjects[repo]:null),lang);
      if(pc?.title)text('h3',pc.title,card);
      if(pc?.description)text('.project-info > p',pc.description,card);
      if(pc?.eyebrow){const metaFirst=q('.project-meta span:first-child',card);if(metaFirst)metaFirst.textContent=pc.eyebrow}
      const title=q('h3',card)?.textContent.trim()||'';
      const link=q('.text-link',card);if(link){lead(link,c.projectLink);link.setAttribute('aria-label',`${c.projectLink}: ${title}, ${c.newTab}`)}
      qa('.project-tags span',card).forEach(tag=>{if(!tag.dataset.baseTag)tag.dataset.baseTag=tag.textContent.trim();if(tag.dataset.baseTag==='Pesquisa')tag.textContent=lang==='en'?'Research':lang==='es'?'Investigación':'Pesquisa'});
    });
  };

  const syncTheme=()=>{const b=q('.theme-toggle');if(!b)return;const light=document.body.classList.contains('light-mode'),c=t[lang];b.setAttribute('aria-label',light?c.theme[0]:c.theme[1]);b.title=light?c.theme[2]:c.theme[3]};
  const syncCopyLabel=()=>{const box=q('.copy-email'),label=q('.copy-label'),status=q('.copy-status');if(!box||!label)return;const copied=box.classList.contains('copied');label.textContent=copied?t[lang].contact[4]:t[lang].contact[3];if(status)status.textContent=copied?t[lang].copyAnnounce:''};
  const syncMenuLabel=()=>{const b=q('.menu-toggle');if(!b)return;b.setAttribute('aria-label',b.getAttribute('aria-expanded')==='true'?t[lang].menu[1]:t[lang].menu[0])};

  const apply=l=>{
    lang=supported.includes(l)?l:'pt';localStorage.setItem(KEY,lang);const c=t[lang];document.documentElement.lang=c.html;document.title=c.title;q('meta[name="description"]')?.setAttribute('content',c.desc);
    ['#sobre','#trajetoria','#projetos','#certificacoes','#contato'].forEach((href,i)=>text(`#main-nav a[href$="${href}"]`,c.nav[i]));
    const workspaceText=q('.workspace-nav-link span:last-child');if(workspaceText)workspaceText.textContent=c.nav[5]||'Workspace';
    const eb=q('.eyebrow');if(eb){eb.textContent=c.eyebrow;const d=document.createElement('span');d.className='status-dot';eb.prepend(d)}
    text('.hero-tagline',c.tagline);lead(q('.hero-actions .button.primary'),c.actions[0]);lead(q('.hero-actions .button.ghost'),c.actions[1]);
    text('#sobre .section-kicker',c.about[0]);text('#sobre .about-copy .lead',c.about[1]);text('#sobre .about-copy p:not(.lead)',c.about[2]);
    text('.focus-strip-label',c.focus[0]);qa('.focus-grid .signal-card').forEach((card,i)=>{focusTitle(q('strong',card),c.focus[1][i]);text('p',c.focus[2][i],card)});
    text('.tool-label',c.tools);text('.tools-note',c.toolsNote);qa('.skills-group span').forEach(e=>{if(!e.dataset.baseSkill)e.dataset.baseSkill=e.textContent.trim();e.textContent=c.skill[e.dataset.baseSkill]||e.dataset.baseSkill});
    const li=qa('.languages-inline span');text('.languages-inline strong',c.languages[0]);li.forEach((e,i)=>e.textContent=c.languages[i+1]||e.textContent);
    const ik=qa('#impacto > .section-kicker')[0];if(ik)ik.textContent=c.impact[0];qa('.metrics-grid .metric').forEach((m,i)=>{const p=q('.metric-copy p',m)||q('p',m);if(p)p.textContent=c.impact[i+1]});text('.metric-context',c.impact[5]);
    text('#trajetoria .section-kicker',c.career[0]);const ct=qa('.career-column-title');if(ct[0])ct[0].textContent=c.career[1];if(ct[1])ct[1].textContent=c.career[2];qa('.career-role').forEach((e,i)=>e.textContent=c.career[3][i]||e.textContent);
    const qb=qa('.question-line');if(qb[0])qb[0].textContent=c.questionBreak[0];if(qb[1])qb[1].textContent=c.questionBreak[1];
    text('#projetos .section-kicker',c.projects);translateProjects();text('#certificacoes .section-kicker',c.certifications[0]);lead(q('#certificacoes .featured-certs-all'),c.certifications[1]);lead(q('#home-cert-modal-original'),c.certifications[2]);const certClose=q('.home-cert-modal-close');if(certClose)certClose.setAttribute('aria-label',c.certifications[3]);
    text('#contato .section-kicker',c.contact[0]);const linkedinLabel=q('#contato a[href*="linkedin.com"] .contact-card-label');if(linkedinLabel)linkedinLabel.textContent=c.contact[1];const taggoLabel=q('#contato a[href*="taggo.one"] .contact-card-label');if(taggoLabel)taggoLabel.textContent=c.taggoLabel;const emailLabel=q('#contato .email-card .contact-card-label');if(emailLabel)emailLabel.textContent=c.contact[2];
    const linkedin=q('#contato a.contact-card');if(linkedin)linkedin.setAttribute('aria-label',`${c.openLinkedin}, ${c.newTab}`);const email=q('.email-card');if(email)email.setAttribute('aria-label',`${c.copyEmail} lucasdemrodrigues@gmail.com`);
    syncCopyLabel();const fs=qa('footer > span');if(fs[1])fs[1].textContent=c.footer;syncTheme();syncMenuLabel();qa('.language-switch button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
    document.dispatchEvent(new CustomEvent('portfolio:languagechange',{detail:{lang}}));
  };

  sw.addEventListener('click',e=>{const b=e.target.closest('button[data-lang]');if(b)apply(b.dataset.lang)});
  document.addEventListener('portfolio:projects-data',translateProjects);
  document.addEventListener('portfolio:projects-status',translateProjects);
  document.addEventListener('portfolio:menu-state',syncMenuLabel);
  document.addEventListener('portfolio:copy-state',syncCopyLabel);
  document.addEventListener('portfolio:theme-state',syncTheme);
  apply(lang);
})();