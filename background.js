if (typeof TIKTOKIO === 'undefined' && typeof importScripts === 'function') importScripts('common.js');

const MENU_LINK = 'tiktokio-link';
const MENU_PAGE = 'tiktokio-page';
const PATTERNS = [
  'https://*.tiktok.com/*',
  'https://*.douyin.com/*',
  'https://*.iesdouyin.com/*'
];

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_LINK,
      title: chrome.i18n.getMessage('menuLink'),
      contexts: ['link'],
      targetUrlPatterns: PATTERNS
    });
    chrome.contextMenus.create({
      id: MENU_PAGE,
      title: chrome.i18n.getMessage('menuPage'),
      contexts: ['page', 'video'],
      documentUrlPatterns: PATTERNS
    });
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  const link = info.menuItemId === MENU_LINK ? info.linkUrl : (tab && tab.url);
  if (!link || !TIKTOKIO.isSupported(link)) return;
  chrome.tabs.create({ url: TIKTOKIO.buildUrl(link, TIKTOKIO.guessTool(link)) });
});

// Messages from the floating button on TikTok / Douyin pages.
chrome.runtime.onMessage.addListener((msg) => {
  if (msg && msg.type === 'tiktokio-open' && TIKTOKIO.isSupported(msg.link)) {
    chrome.tabs.create({ url: TIKTOKIO.buildUrl(msg.link, TIKTOKIO.guessTool(msg.link)) });
  }
});
