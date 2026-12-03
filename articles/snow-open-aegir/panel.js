const VideoGuideReaders = new Map();
for (const article of document.querySelectorAll('.video-guide')) {
  const body = document.getElementById('dp-body');
  const toc = article.querySelector('.snow-toc');
  const links = [...toc.querySelectorAll('a')];
  const sections = [...article.querySelectorAll('.article-section')];
  const currentLabel = toc.querySelector('.toc-current');
  const dialog = article.querySelector('.snow-article-viewer');
  const stage = dialog?.querySelector('.viewer-stage');
  const zoomButton = dialog?.querySelector('[data-zoom]');
  let selectedSection;
  let selectedScroll;
  let scheduled = false;
  let returnFocus;

  function setCurrent(section) {
    for (const link of links) {
      if (link.hash === '#' + section.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    currentLabel.textContent = section.querySelector('h3').textContent;
  }

  function updateCurrent() {
    scheduled = false;
    if (!article.getClientRects().length) return;
    if (selectedSection && Math.abs(body.scrollTop - selectedScroll) > 1) selectedSection = null;
    if (selectedSection) return setCurrent(selectedSection);
    let current = sections[0];
    const edge = body.getBoundingClientRect().top + parseFloat(getComputedStyle(body).paddingTop) + toc.offsetHeight + 20;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= edge) current = section;
    }
    if (body.scrollTop + body.clientHeight >= body.scrollHeight - 4) current = sections.at(-1);
    setCurrent(current);
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateCurrent);
  }

  for (const link of links) {
    link.addEventListener('click', event => {
      event.preventDefault();
      toc.open = false;
      selectedSection = article.querySelector(link.hash);
      const top = body.scrollTop + selectedSection.getBoundingClientRect().top
        - body.getBoundingClientRect().top - parseFloat(getComputedStyle(body).paddingTop) - toc.offsetHeight - 16;
      body.scrollTo({top, behavior: 'instant'});
      selectedScroll = body.scrollTop;
      selectedSection.focus({preventScroll: true});
      setCurrent(selectedSection);
    });
  }
  body.addEventListener('scroll', scheduleUpdate, {passive: true});
  toc.addEventListener('toggle', scheduleUpdate);
  window.addEventListener('resize', scheduleUpdate);
  VideoGuideReaders.set(article.id, {
    refresh() {
      selectedSection = null;
      toc.open = false;
      setCurrent(sections[0]);
      scheduleUpdate();
    }
  });
  if (!dialog) continue;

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
