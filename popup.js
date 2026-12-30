// Read the active tab only when the user opens the popup.
async function showTools() {
  let video;
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    video = Snipmemo.video(tab?.url);
  } catch {
    // Chrome can withhold access on restricted pages. Show plain shortcuts.
  }
  if (video)
    document.getElementById('title').textContent =
      'Use this ' + video.name + ' link';
  for (const [label, url] of Snipmemo.actions(video)) {
    const a = document.createElement('a');
    a.textContent = label;
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.querySelector('nav').append(a);
  }
}
void showTools();
