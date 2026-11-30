// Shows a small "Tải bằng TikTokio" button on TikTok / Douyin video, photo and story pages.
(function () {
  const ID = 'tiktokio-ext-btn';

  function isContentPage(href) {
    try {
      const u = new URL(href);
      return /\/(video|photo|story)\//.test(u.pathname) || /\/(note|share\/video)\//.test(u.pathname);
    } catch (e) {
      return false;
    }
  }

  function render() {
    const existing = document.getElementById(ID);
    if (!isContentPage(location.href)) {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;
    const btn = document.createElement('button');
    btn.id = ID;
    btn.type = 'button';
    btn.title = chrome.i18n.getMessage('floatTitle');
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M11 3h2v10.17l3.59-3.58L18 11l-6 6-6-6 1.41-1.41L11 13.17z"/><path fill="currentColor" d="M5 19h14v2H5z"/></svg>' +
      '<span></span>';
    btn.querySelector('span').textContent = chrome.i18n.getMessage('floatLabel');
    btn.addEventListener('click', () => {
      chrome.runtime.sendMessage({ type: 'tiktokio-open', link: location.href.split('?')[0] });
    });
    document.documentElement.appendChild(btn);
  }

  render();
  // TikTok is a single-page app: watch for URL changes.
  let last = location.href;
  setInterval(() => {
    if (location.href !== last) {
      last = location.href;
      render();
    }
  }, 800);
})();
