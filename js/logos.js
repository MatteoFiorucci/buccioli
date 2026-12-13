/* ==========================================================================
   BUCCIOLI — Il logo
   Una B disegnata con un tratto sottile e continuo, come un filo che si
   avvolge su sé stesso, accompagnata dal nome BUCCIOLI.
   ========================================================================== */

const Logo = (() => {
  const B_PATH = 'M10 24C11 15 19 10 24 14C27 17 25.5 24 24.5 31C23 44 22.5 57 21.5 70C33 74 50 72 53 59C56 47 45 39.5 28 40C43 38 50 32 49 23C48 12.5 36 9 24 14M21.5 70C16 69 11 71 12.5 75C14 78 21 76 25 72';

  const SYMBOL = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
    <symbol id="mark-b" viewBox="0 0 64 84">
      <path d="${B_PATH}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>
  </svg>`;

  const HTML = `<svg class="logo__mark" aria-hidden="true"><use href="#mark-b"/></svg>
    <span class="logo__text"><span class="logo__name">BUCCIOLI</span><span class="logo__sub">UMBRIA</span></span>`;

  function mount() {
    document.body.insertAdjacentHTML('afterbegin', SYMBOL);
    ['brandHeader', 'brandFooter'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = `<span class="logo">${HTML}</span>`;
    });
  }

  return { mount, B_PATH };
})();
