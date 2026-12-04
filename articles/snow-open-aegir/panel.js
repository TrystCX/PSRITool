for (const article of document.querySelectorAll('.video-guide')) {
  const dialog = article.querySelector('.snow-article-viewer');
  if (!dialog) continue;
  const stage = dialog.querySelector('.viewer-stage');
  const zoomButton = dialog.querySelector('[data-zoom]');
  let returnFocus;

  TacticalMaps.mountReferenceViewer(article, button => {
    const frame = button.dataset.mapReference;
    return {
      title: button.closest('figure').querySelector('.figure-heading span:last-child').textContent,
      referenceImage: `articles/snow-open-aegir/references/${frame}.webp`,
      referenceLabel: '视频截图 · 反物质象姆',
      videoSource: 'https://www.bilibili.com/video/BV1jf1XzkE4q/',
      videoTime: Number(frame)
    };
  });

  article.addEventListener('click', event => {
    const link = event.target.closest('[data-view]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const figure = link.closest('figure');
    returnFocus = link;
    dialog.querySelector('h2').textContent = `${figure.dataset.plan} ${figure.querySelector('.figure-heading span:last-child').textContent}`;
    const image = dialog.querySelector('img');
    image.src = link.href;
    image.alt = figure.querySelector('img').alt;
    stage.classList.remove('is-zoomed');
    zoomButton.textContent = '放大图示';
    zoomButton.setAttribute('aria-pressed', 'false');
    dialog.showModal();
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  });
  zoomButton.addEventListener('click', () => {
    const zoomed = stage.classList.toggle('is-zoomed');
    zoomButton.textContent = zoomed ? '适应窗口' : '放大图示';
    zoomButton.setAttribute('aria-pressed', String(zoomed));
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => returnFocus?.focus({preventScroll: true}));
}
