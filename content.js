// The popup and the isolated content script use the same allowlist. Only a
// canonical public link can leave the tab, and only on an explicit click.
const Snipmemo = (() => {
  function video(raw) {
    if (
      typeof raw !== 'string' ||
      !/^https:\/\/www\.(tiktok|instagram|youtube)\.com\//i.test(raw) ||
      /[\x00-\x20\\]/.test(raw) ||
      /\/(?:\.|%2e){1,2}(?:[/?#]|$)/i.test(raw)
    )
      return;
    let u;
    try {
      u = new URL(raw);
    } catch {
      return;
    }
    const path = u.pathname;
    if (
      u.hostname === 'www.tiktok.com' &&
      /^\/@[a-zA-Z0-9_.]{1,32}\/video\/\d{19}\/?$/.test(path)
    )
      return {
        name: 'TikTok',
        transcript: '/',
        url: u.origin + path.replace(/\/$/, ''),
      };
    if (
      u.hostname === 'www.instagram.com' &&
      /^\/reel\/[\w-]{5,32}\/?$/.test(path)
    )
      return {
        name: 'Instagram Reel',
        transcript: '/instagram-transcript',
        url: u.origin + path.replace(/\/?$/, '/'),
      };
    if (u.hostname !== 'www.youtube.com') return;
    const id =
      /^\/watch\/?$/.test(path) && u.searchParams.getAll('v').length === 1
        ? u.searchParams.get('v')
        : /^\/shorts\/([\w-]{11})\/?$/.exec(path)?.[1];
    if (id && /^[\w-]{11}$/.test(id))
      return {
        name: 'YouTube',
        transcript: '/youtube-transcript',
        url: u.origin + '/watch?v=' + id,
      };
  }
  function actions(clip) {
    const shortcuts = clip
      ? [
          ['Get Transcript', clip.transcript],
          ['Summarize Video', '/tiktok-video-summarizer'],
          ['Analyze Hook & Pacing', '/tiktok-video-analyzer'],
          ['Remix Into 3 Scripts', '/tiktok-script-generator'],
        ]
      : [
          ['Open Snipmemo', '/'],
          ['Script Generator', '/tiktok-script-generator'],
          ['Hook Generator', '/tiktok-hook-generator'],
        ];
    return shortcuts.map(([label, path]) => {
      const url = new URL(path, 'https://snipmemo.com');
      if (clip) url.searchParams.set('url', clip.url);
      url.searchParams.set('utm_source', 'chrome_extension');
      url.searchParams.set('utm_medium', 'extension');
      return [label, url.href];
    });
  }
  return { video, actions };
})();

if (location.protocol === 'https:' && Snipmemo.video(location.href)) {
  const host = document.createElement('div');
  host.style.cssText =
    'all:initial;position:fixed;right:16px;bottom:76px;z-index:2147483646';
  const shadow = host.attachShadow({ mode: 'closed' });
  const style = document.createElement('style');
  style.textContent = [
    'section{display:flex;border-radius:24px;background:#103850;box-shadow:0 3px 15px #06193235}',
    'button{appearance:none;background:none;border:0;border-radius:22px;padding:10px 12px;color:white;cursor:pointer;font:650 13px/1.3 system-ui,sans-serif}',
    'button:first-child{color:#ffd273}',
    'button:hover,button:focus-visible{outline:2px solid #ffd273;outline-offset:-2px}',
    'button:last-child{padding:8px 13px;font-size:16px}',
  ].join('');
  const pill = document.createElement('section');
  const open = document.createElement('button');
  open.textContent = 'Snipmemo ↗';
  open.title = 'Get a text transcript in a new tab';
  open.addEventListener('click', (event) => {
    const clip = Snipmemo.video(location.href);
    if (clip && event.isTrusted)
      window.open(
        Snipmemo.actions(clip)[0][1],
        '_blank',
        'noopener,noreferrer'
      );
  });
  const close = document.createElement('button');
  close.setAttribute('aria-label', 'Hide Snipmemo');
  close.textContent = '×';
  const refresh = () => {
    host.style.display = Snipmemo.video(location.href) ? 'block' : 'none';
  };
  const events = new AbortController();
  for (const name of ['popstate', 'pageshow'])
    window.addEventListener(name, refresh, { signal: events.signal });
  window.navigation?.addEventListener('currententrychange', refresh, {
    signal: events.signal,
  });
  close.addEventListener('click', () => {
    events.abort();
    host.remove();
  });
  pill.append(open, close);
  shadow.append(style, pill);
  document.body.append(host);
}
