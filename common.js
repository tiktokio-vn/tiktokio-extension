// Shared helpers (loaded by popup.html and background.js).
const TIKTOKIO = {
  base: 'https://tiktokio.vn',
  // Tool pages on tiktokio.vn (Vietnamese site).
  tools: {
    video: '/',
    mp3: '/tiktok-mp3-downloader/',
    photo: '/download-photo/',
    story: '/download-story/',
    douyin: '/douyin-downloader/'
  },
  isSupported(url) {
    try {
      const h = new URL(url).hostname;
      return /(^|\.)tiktok\.com$/.test(h) || /(^|\.)douyin\.com$/.test(h) || /(^|\.)iesdouyin\.com$/.test(h);
    } catch (e) {
      return false;
    }
  },
  guessTool(url) {
    try {
      const u = new URL(url);
      if (/douyin\.com$/.test(u.hostname)) return 'douyin';
      if (/\/photo\//.test(u.pathname)) return 'photo';
      if (/\/story\//.test(u.pathname)) return 'story';
    } catch (e) { /* ignore */ }
    return 'video';
  },
  // The link travels in the URL hash, so it is never sent to the server in the request line.
  buildUrl(link, tool) {
    const path = this.tools[tool] || '/';
    const params = new URLSearchParams({ link: link, src: 'ext' });
    return this.base + path + '#tiktokio-' + params.toString();
  }
};
if (typeof self !== 'undefined') self.TIKTOKIO = TIKTOKIO;
