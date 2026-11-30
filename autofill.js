// Runs on tiktokio.vn: if the page was opened by the extension, fill in the link and start the download.
(function () {
  const PREFIX = '#tiktokio-';
  if (!location.hash.startsWith(PREFIX)) return;

  const params = new URLSearchParams(location.hash.slice(PREFIX.length));
  const link = params.get('link');
  // Remove the hash so a page reload does not start the download again.
  history.replaceState(null, '', location.pathname + location.search);
  if (!link || !/^https:\/\/([a-z0-9-]+\.)*(tiktok|douyin|iesdouyin)\.com\//i.test(link)) return;

  let tries = 0;
  const timer = setInterval(() => {
    tries++;
    const form = document.querySelector('form.mtdl-download-form');
    const input = form && form.querySelector('input[name="url"]');
    if (!input) {
      if (tries > 40) clearInterval(timer);
      return;
    }
    clearInterval(timer);
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, link);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    const btn = form.querySelector('button[type="submit"], .mtdl-submit-button');
    if (typeof form.requestSubmit === 'function') {
      form.requestSubmit(btn || undefined);
    } else if (btn) {
      btn.click();
    }
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 250);
})();
