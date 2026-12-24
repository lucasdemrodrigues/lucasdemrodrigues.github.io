// Gorro no LR do cabeçalho, de 19 a 25 de dezembro no horário local.
;(() => {
  const brand = document.querySelector('.cert-brand > span');
  if (!brand) return;
  brand.style.position = "relative";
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
