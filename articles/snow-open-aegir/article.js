const toc = document.querySelector('.toc');
const tocLinks = [...toc.querySelectorAll('a')];
const sections = [...document.querySelectorAll('.article-section')];
const mobile = matchMedia('(max-width: 768px)');
const currentLabel = document.querySelector('.toc-current');
const dialog = document.querySelector('.viewer');
const stage = dialog.querySelector('.viewer-stage');
const viewerImage = dialog.querySelector('img');
const zoomButton = dialog.querySelector('[data-zoom]');
const viewerSource = dialog.querySelector('.viewer-source');
const videoLink = viewerSource.querySelector('a');
const videoUrl = new URL(document.querySelector('.source a').href);
let returnFocus;
let scheduled = false;
let selectedSection = sections.find(section => '#' + section.id === location.hash);
let selectedScroll = null;

function setCurrent(section) {
  for (const link of tocLinks) {
    if (link.hash === '#' + section.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  currentLabel.textContent = section.querySelector('h2').textContent;
}

function updateCurrent() {
  scheduled = false;
  if (selectedSection && selectedScroll !== null && Math.abs(window.scrollY - selectedScroll) > 1) selectedSection = null;
  if (selectedSection) {
    selectedScroll = window.scrollY;
    setCurrent(selectedSection);
    return;
  }
  const offset = mobile.matches ? 100 : 90;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) current = section;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections.at(-1);
  setCurrent(current);
}

function scheduleUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(updateCurrent);
}

function adaptToc() {
  toc.open = !mobile.matches;
  toc.querySelector('summary').tabIndex = mobile.matches ? 0 : -1;
  updateCurrent();
}

for (const link of tocLinks) {
  link.addEventListener('click', () => {
    selectedSection = document.querySelector(link.hash);
    selectedScroll = null;
    setCurrent(selectedSection);
    if (mobile.matches) toc.open = false;
    selectedSection.focus({preventScroll: true});
  });
}
function resumeScrollTracking() {
  selectedSection = null;
  scheduleUpdate();
}
for (const type of ['wheel', 'touchstart', 'pointerdown']) window.addEventListener(type, resumeScrollTracking, {passive:true});
window.addEventListener('keydown', event => {
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) resumeScrollTracking();
});
mobile.addEventListener('change', adaptToc);
window.addEventListener('scroll', scheduleUpdate, {passive: true});
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('hashchange', () => {
  selectedSection = sections.find(section => '#' + section.id === location.hash);
  selectedScroll = null;
  scheduleUpdate();
});
window.addEventListener('load', updateCurrent);
adaptToc();

for (const link of document.querySelectorAll('[data-view]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    const figure = link.closest('figure');
    const { videoTime, videoLabel } = link.dataset;
    returnFocus = link;
    dialog.querySelector('h2').textContent = `${figure.dataset.plan} ${figure.querySelector('.figure-heading span:last-child').textContent}`;
    viewerImage.src = link.href;
    viewerImage.alt = videoTime ? `${figure.dataset.plan} 视频原图` : figure.querySelector('img').alt;
    viewerSource.hidden = !videoTime;
    if (videoTime) {
      videoUrl.searchParams.set('t', videoTime);
      videoLink.href = videoUrl.href;
      videoLink.textContent = `视频定位 ${videoLabel} ↗`;
    }
    stage.classList.remove('is-zoomed');
    zoomButton.textContent = '放大图示';
    zoomButton.setAttribute('aria-pressed', 'false');
    dialog.showModal();
    document.body.classList.add('viewer-open');
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  });
}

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
dialog.addEventListener('close', () => {
  document.body.classList.remove('viewer-open');
  returnFocus?.focus({preventScroll: true});
});
