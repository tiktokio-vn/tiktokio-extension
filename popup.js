const t = (k) => chrome.i18n.getMessage(k);
document.querySelectorAll('[data-i18n]').forEach((el) => {
  el.textContent = t(el.dataset.i18n);
});

const input = document.getElementById('link');
const hint = document.getElementById('hint');
const form = document.getElementById('f');
input.placeholder = t('linkPlaceholder');

function selectTool(tool) {
  const r = document.querySelector('input[name="tool"][value="' + tool + '"]');
  if (r) r.checked = true;
}

// Pre-fill with the current tab if it is a TikTok / Douyin page.
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const url = tabs && tabs[0] && tabs[0].url;
  if (url && TIKTOKIO.isSupported(url)) {
    input.value = url.split('?')[0];
    selectTool(TIKTOKIO.guessTool(url));
    hint.textContent = t('hintDetected');
  } else {
    hint.textContent = t('hintPaste');
    input.focus();
  }
});

input.addEventListener('input', () => {
  const v = input.value.trim();
  if (TIKTOKIO.isSupported(v)) selectTool(TIKTOKIO.guessTool(v));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const link = input.value.trim();
  if (!TIKTOKIO.isSupported(link)) {
    hint.textContent = t('hintInvalid');
    hint.classList.add('err');
    input.focus();
    return;
  }
  const tool = (document.querySelector('input[name="tool"]:checked') || {}).value || 'video';
  chrome.tabs.create({ url: TIKTOKIO.buildUrl(link, tool) });
  window.close();
});
