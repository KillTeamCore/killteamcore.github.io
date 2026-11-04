(()=>{const key='kill-team-core-theme';let theme='dark';try{if(localStorage.getItem(key)==='light')theme='light'}catch{}const apply=t=>{document.documentElement.dataset.theme=t;const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=t==='light'?'#f5f6f8':'#111315';const btn=document.getElementById('theme-toggle');if(btn){btn.innerHTML=t==='light'?'<span aria-hidden="true">☾</span><span class="btn-label">다크 모드</span>':'<span aria-hidden="true">☀</span><span class="btn-label">화이트 모드</span>';btn.setAttribute('aria-label',t==='light'?'다크 모드로 전환':'화이트 모드로 전환');btn.setAttribute('aria-pressed',String(t==='light'))}};apply(theme);document.addEventListener('DOMContentLoaded',()=>{apply(document.documentElement.dataset.theme);document.getElementById('theme-toggle').addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='light'?'dark':'light';apply(t);try{localStorage.setItem(key,t)}catch{}})});window.addEventListener('storage',e=>{if(e.key===key)apply(e.newValue==='light'?'light':'dark')})})();
// Resolve shared assets from this script so the support dialog also works on faction pages.
(() => {
  const assetBase = new URL('.', document.currentScript.src);
  document.addEventListener('DOMContentLoaded', () => {
    const themeButton = document.getElementById('theme-toggle');
    if (!themeButton || document.getElementById('support-dialog')) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'support-button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'support-dialog');
    button.innerHTML = '<span aria-hidden="true">♡</span><span>후원</span>';
    themeButton.after(button);

    const dialog = document.createElement('dialog');
    dialog.id = 'support-dialog';
    dialog.className = 'support-dialog';
    dialog.setAttribute('aria-labelledby', 'support-title');
    dialog.setAttribute('aria-describedby', 'support-message');
    dialog.innerHTML = `
      <div class="support-panel">
        <img class="support-mark" src="${new URL('kill-team-core-logo.png', assetBase).href}" alt="" width="64" height="64">
        <h2 id="support-title">후원하기</h2>
        <img class="support-qr" src="${new URL('support-qr.png', assetBase).href}" alt="Buy me some paint — 후원용 QR 코드" width="721" height="721">
        <p id="support-message">코어가 망가지지 않게 노력하겠습니다. 감사합니다.</p>
        <button class="support-close" type="button" autofocus>확인</button>
      </div>`;
    document.body.append(dialog);

    let previousOverflow = '';
    button.addEventListener('click', () => {
      if (dialog.open) return;
      previousOverflow = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    });
    dialog.querySelector('.support-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = previousOverflow;
      button.focus({ preventScroll: true });
    });
  });
})();
